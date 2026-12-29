// Public details of each bot. Prompts stay on the server, in app/api/crew/route.js.
export const CREW = [
  {
    id: "forge", name: "Forge", job: "Builds automations", color: "#FFB454", speed: 34, hop: 0.25,
    intro: "Tell me the chore you're sick of. I'll write the automation and hand you the files.",
    placeholder: "What should I automate?",
    working: "Hammering it together",
    examples: ["Back up a Postgres database to S3 every night", "Deploy my Node app with GitHub Actions on every push", "n8n workflow: send new form entries to Slack"],
    lines: ["Doing it by hand? Twice?", "Give me a chore.", "Measure once, automate forever."]
  },
  {
    id: "patch", name: "Patch", job: "Diagnoses errors", color: "#7BE0A3", speed: 22, hop: 0.12,
    intro: "Paste the error or log. Deep breath. We'll find what's wrong and fix it.",
    placeholder: "Paste an error or log…",
    working: "Checking the vitals",
    examples: ["nginx: bind() to 0.0.0.0:80 failed (98: Address already in use)", "Pod is stuck in CrashLoopBackOff, exit code 137", "Jenkins: permission denied on /var/run/docker.sock"],
    lines: ["Where does it hurt?", "Exit code 1. Classic.", "Did the logs say anything?"]
  },
  {
    id: "vex", name: "Vex", job: "Reviews config security", color: "#FF7D9C", speed: 27, hop: 0.2,
    intro: "Show me a config. I trust nothing in it, and I'll tell you why.",
    placeholder: "Paste a Dockerfile, YAML, nginx config…",
    working: "Looking for holes",
    examples: ["FROM node:latest\nCOPY . .\nENV DB_PASSWORD=example\nCMD [\"node\",\"app.js\"]", "Is it OK to open port 22 to 0.0.0.0/0?", "Review: chmod -R 777 /var/www"],
    lines: ["Who opened port 22?", "I saw that chmod 777.", "Trust issues? No. Policy."]
  },
  {
    id: "scout", name: "Scout", job: "Guides you around the site", color: "#7CC4FF", speed: 58, hop: 0.45,
    intro: "I know every corner of this site! Ask, and I'll take you there or draft a note to Malik.",
    placeholder: "What are you looking for?",
    working: "Running to check",
    examples: ["I'm new to Linux. What should I read first?", "Show me Malik's experience", "Draft an email to Malik about a DevOps project"],
    lines: ["This way!", "Ooh, have you seen the blog?", "Lost? I'm never lost."]
  }
];
export const SECTIONS = {
  "/#experience": "Experience", "/#skills": "Skills", "/#pipeline": "Pipeline demo",
  "/#writing": "Latest posts", "/#contact": "Contact", "/blog": "Blog"
};
