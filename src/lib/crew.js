// Public details of each bot. Prompts stay on the server, in app/api/crew/route.js.
export const CREW = [
  {
    id: "build", name: "Dusty", job: "Builds automations", color: "#F2C14E", speed: 34, hop: 0.25,
    intro: "Got a messy chore? I'll squash it into a tidy automation and hand you the files.",
    placeholder: "What should I automate?",
    working: "Compacting your chore",
    examples: ["Back up a Postgres database to S3 every night", "Deploy my Node app with GitHub Actions on every push", "n8n workflow: send new form entries to Slack"],
    lines: ["Ooh. A chore!", "Messy task in, tidy script out.", "I kept this cron job. It's shiny."]
  },
  {
    id: "debug", name: "Orbit", job: "Diagnoses errors", color: "#7BDCF0", speed: 22, hop: 0.12,
    intro: "Paste the error or log. Every failure is data, and I love data!",
    placeholder: "Paste an error or log…",
    working: "Running the numbers",
    examples: ["nginx: bind() to 0.0.0.0:80 failed (98: Address already in use)", "Pod is stuck in CrashLoopBackOff, exit code 137", "Jenkins: permission denied on /var/run/docker.sock"],
    lines: ["Hypothesis: it's DNS.", "Exit code 1? Fascinating!", "Have you read the logs? I have."]
  },
  {
    id: "secure", name: "Krom", job: "Reviews config security", color: "#FF6B70", speed: 27, hop: 0.2,
    intro: "Show me your config. I will find its weakness before someone worse does.",
    placeholder: "Paste a Dockerfile, YAML, nginx config…",
    working: "Judging your config",
    examples: ["FROM node:latest\nCOPY . .\nENV DB_PASSWORD=example\nCMD [\"node\",\"app.js\"]", "Is it OK to open port 22 to 0.0.0.0/0?", "Review: chmod -R 777 /var/www"],
    lines: ["Port 22. Open to all. How human.", "I saw that chmod 777.", "Your firewall amuses me."]
  },
  {
    id: "guide", name: "Tilly Tock", job: "Guides you around the site", color: "#FF9A57", speed: 58, hop: 0.45,
    intro: "Well, hello there! Tell me what you're after. I'll take you to it, or draft a note to Malik.",
    placeholder: "What are you looking for?",
    working: "Just a tick",
    examples: ["I'm new to Linux. What should I read first?", "Show me Malik's experience", "Draft an email to Malik about a DevOps project"],
    lines: ["Got a minute, friend?", "It's always blog o'clock!", "Tick tock, let's explore!"]
  }
];
export const SECTIONS = {
  "/#experience": "Experience", "/#skills": "Skills", "/#pipeline": "Pipeline demo",
  "/#writing": "Latest posts", "/#contact": "Contact", "/blog": "Blog"
};
