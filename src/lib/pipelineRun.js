// A scripted CI/CD run. buildRun() returns every log event in order; the UI plays them back.
export const STAGES = [
  {id: "checkout", name: "Checkout", tool: "Git", note: "A merge to main triggers the job through a webhook. The commit hash becomes the image tag, so anything in production can be traced back to its code.",
    code: `stage('Checkout') {\n  steps {\n    checkout scm\n    script { env.TAG = env.GIT_COMMIT.take(7) }\n  }\n}`},
  {id: "build", name: "Build", tool: "Node.js", note: "Installs the exact versions in the lockfile and compiles once. Every later stage uses this same output.",
    code: `stage('Build') {\n  steps {\n    sh 'npm ci'\n    sh 'npm run build'\n  }\n}`},
  {id: "test", name: "Test", tool: "Parallel checks", note: "Unit tests, linting and a dependency audit run side by side. If one fails, nothing after it runs.",
    code: `stage('Test') {\n  failFast true\n  parallel {\n    stage('unit')  { steps { sh 'npm test -- --ci' } }\n    stage('lint')  { steps { sh 'npm run lint' } }\n    stage('audit') { steps { sh 'npm audit --audit-level=high' } }\n  }\n}`},
  {id: "image", name: "Image", tool: "Docker", note: "Packages the build as an image tagged with the commit and pushes it to the registry. Tags are never reused, which is what makes rollback quick.",
    code: `stage('Image') {\n  steps {\n    sh 'docker build -t $REGISTRY/web:$TAG .'\n    sh 'docker push $REGISTRY/web:$TAG'\n  }\n}`},
  {id: "staging", name: "Staging", tool: "Ansible", note: "The same playbook used for production runs against staging first, followed by smoke tests.",
    code: `stage('Staging') {\n  steps {\n    sh 'ansible-playbook deploy.yml -i staging -e tag=$TAG'\n    sh './smoke-test.sh https://staging.example.com'\n  }\n}`},
  {id: "approve", name: "Approve", tool: "Manual gate", note: "The pipeline stops until a person signs off. In this demo, that person is you.",
    code: `stage('Approve') {\n  options { timeout(time: 30, unit: 'MINUTES') }\n  steps {\n    input message: 'Deploy to production?', ok: 'Approve'\n  }\n}`},
  {id: "production", name: "Production", tool: "Ansible to GCP", note: "A rolling update, one VM at a time. Each leaves the load balancer, updates, passes its health check and rejoins, so visitors see no downtime.",
    code: `# deploy.yml\n- hosts: web\n  serial: 1\n  max_fail_percentage: 0\n  roles:\n    - drain_from_lb\n    - run_container\n    - wait_until_healthy\n    - add_to_lb`},
  {id: "verify", name: "Verify", tool: "ELK Stack", note: "Watches the error rate in the logs after release. Past the limit, the previous image goes back out without waiting for anyone.",
    code: `stage('Verify') {\n  steps {\n    sh './check-error-rate.sh --window 5m --max 1.0'\n  }\n  post {\n    failure {\n      sh 'ansible-playbook deploy.yml -i production -e tag=$PREVIOUS_TAG'\n    }\n  }\n}`}
];

export const SCENARIOS = {
  healthy: {label: "Healthy release", number: 248, commit: "a3f9c21", message: "Add order history page"},
  test: {label: "Failing test", number: 249, commit: "7be04d8", message: "Refactor cart totals"},
  rollback: {label: "Bad release", number: 250, commit: "e51c9aa", message: "Switch to new session store"}
};
const PREVIOUS = "c40d17e";

// decision: null while the approval gate is open, then "approve" or "abort".
export function buildRun(scenario, decision) {
  const {commit, message} = SCENARIOS[scenario];
  const events = [];
  let t = 0;
  const log = (stage, seconds, text, extra) => { t += seconds; events.push({t, stage, text, ...extra}); };
  const start = (stage, text) => log(stage, 1, text, {status: "running"});
  const pass = (stage, seconds, text) => log(stage, seconds, text, {status: "passed", level: "good"});
  const fail = (stage, seconds, text) => log(stage, seconds, text, {status: "failed", level: "bad"});
  const finish = (stage, text, result) => log(stage, 1, text, {result, level: {success: "good", rolledback: "warn"}[result] || "bad"});

  start("checkout", "Started by webhook: push to main");
  log("checkout", 2, `Checking out ${commit} "${message}"`);
  pass("checkout", 1, `Image tag set to ${commit}`);
  start("build", "$ npm ci");
  log("build", 19, "added 612 packages in 19s");
  log("build", 1, "$ npm run build");
  pass("build", 34, "Compiled successfully");
  start("test", "Running 3 branches in parallel: unit, lint, audit");
  log("test", 8, "[lint]  0 errors, 2 warnings", {level: "warn"});
  log("test", 3, "[audit] 0 high or critical vulnerabilities");
  if (scenario === "test") {
    log("test", 14, "[unit]  FAIL  cart/totals.test.js", {level: "bad"});
    log("test", 0, "[unit]    applies discount before tax", {level: "bad"});
    log("test", 0, "[unit]    Expected: 107.10   Received: 109.00", {level: "bad"});
    fail("test", 1, "[unit]  1 failed, 183 passed");
    finish("test", "Build stopped before an image was made. Production is untouched.", "failure");
    return events;
  }
  pass("test", 17, "[unit]  184 passed");
  start("image", `$ docker build -t registry/web:${commit} .`);
  log("image", 4, "Using cached layers 1 to 6 of 9");
  log("image", 21, "Image built, 142 MB");
  pass("image", 12, `Pushed registry/web:${commit}`);
  start("staging", "$ ansible-playbook deploy.yml -i staging");
  log("staging", 16, "staging-1 : ok=9 changed=3 unreachable=0 failed=0");
  pass("staging", 6, "Smoke tests: 12 of 12 passed");
  log("approve", 1, "Waiting for approval: deploy to production?", {status: "waiting", level: "warn", gate: true});
  if (!decision) return events;
  if (decision === "abort") {
    fail("approve", 9, "Rejected by you");
    finish("approve", "Release cancelled. Production still runs " + PREVIOUS + ".", "aborted");
    return events;
  }
  pass("approve", 9, "Approved by you");
  start("production", "$ ansible-playbook deploy.yml -i production");
  for (const vm of ["web-1", "web-2"]) {
    log("production", 4, `${vm} : draining connections`);
    log("production", 11, `${vm} : running ${commit}, health check 200 OK`);
  }
  pass("production", 2, "web-1, web-2 : failed=0, back in the load balancer");
  start("verify", "Watching error rate for 5 minutes, limit 1.0%");
  log("verify", 60, "error rate 0.09%   p95 latency 118 ms");
  if (scenario === "rollback") {
    log("verify", 60, "error rate 2.70%   p95 latency 640 ms", {level: "warn"});
    log("verify", 30, "error rate 6.40%   ECONNREFUSED session-store:6379", {level: "bad"});
    fail("verify", 1, "Error rate is over the limit");
    log("verify", 1, `Rolling back to ${PREVIOUS}`, {level: "warn"});
    log("verify", 28, `web-1, web-2 : running ${PREVIOUS}, health check 200 OK`);
    finish("verify", "Rolled back automatically. Error rate is back to 0.09%.", "rolledback");
    return events;
  }
  log("verify", 120, "error rate 0.08%   p95 latency 121 ms");
  pass("verify", 120, "Error rate stayed under the limit");
  finish("verify", `${commit} is live.`, "success");
  return events;
}

// Works out where each stage stands from the events played so far.
export function stageStates(played) {
  const states = {};
  for (const e of played) {
    const s = states[e.stage] ||= {status: "running", from: e.t, to: e.t};
    s.to = e.t;
    if (e.status) s.status = e.status;
  }
  return states;
}
export const clock = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
