// Public details of each bot. Prompts stay on the server, in app/api/crew/route.js.
export const CREW = [
  {
    id: "build", name: "Automation", job: "Builds automations", color: "#FFA63D", speed: 18, hop: 0.28,
    intro: "State the task. I will forge the automation and place the files in your hands.",
    placeholder: "What should I automate?",
    working: "Forging",
    examples: ["Back up a Postgres database to S3 every night", "Deploy my Node app with GitHub Actions on every push", "n8n workflow: send new form entries to Slack"],
    lines: ["Toil ends here.", "What is repeated shall be automated.", "Name the task."]
  },
  {
    id: "debug", name: "Tashkhis", job: "Diagnoses errors", color: "#45D4FF", speed: 24, hop: 0.3,
    intro: "Show me the error or the log. I will find the cause beneath the symptom.",
    placeholder: "Paste an error or log…",
    working: "Examining",
    examples: ["nginx: bind() to 0.0.0.0:80 failed (98: Address already in use)", "Pod is stuck in CrashLoopBackOff, exit code 137", "Jenkins: permission denied on /var/run/docker.sock"],
    lines: ["Every fault has a cause.", "The log does not lie.", "Show me the wound."]
  },
  {
    id: "secure", name: "Himayat", job: "Reviews config security", color: "#3FDD93", speed: 14, hop: 0.22,
    intro: "Bring your config before me. I will name every weakness and show you how to seal it.",
    placeholder: "Paste a Dockerfile, YAML, nginx config…",
    working: "Inspecting the walls",
    examples: ["FROM node:latest\nCOPY . .\nENV DB_PASSWORD=example\nCMD [\"node\",\"app.js\"]", "Is it OK to open port 22 to 0.0.0.0/0?", "Review: chmod -R 777 /var/www"],
    lines: ["None shall pass unencrypted.", "Port 22 stands open. Close it.", "The gate is guarded."]
  },
  {
    id: "guide", name: "Al-Ghayb", job: "Guides you around the site", color: "#B58CFF", speed: 32, hop: 0.3,
    intro: "What you seek is on this site. Ask, and I will lead you to it or draft your message to Malik.",
    placeholder: "What are you looking for?",
    working: "Seeking",
    examples: ["I'm new to Linux. What should I read first?", "Show me Malik's experience", "Draft an email to Malik about a DevOps project"],
    lines: ["The path is this way.", "There is more here than you see.", "Ask, and be guided."]
  }
];
export const SECTIONS = {
  "/#experience": "Experience", "/#skills": "Skills", "/#pipeline": "Pipeline demo", "/#monitoring": "Cloud monitoring demo",
  "/#writing": "Latest posts", "/#contact": "Contact", "/blog": "Blog"
};
