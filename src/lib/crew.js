// Public details of each bot. Prompts stay on the server, in app/api/crew/route.js.
export const CREW = [
  {
    id: "build", name: "Rivet", job: "Builds automations", color: "#FF7F8B", speed: 34, hop: 0.25,
    intro: "Got a chore you keep repeating? I've got a tool for that. I'll build the automation and hand you the files.",
    placeholder: "What should I automate?",
    working: "Picking the right tool",
    examples: ["Back up a Postgres database to S3 every night", "Deploy my Node app with GitHub Actions on every push", "n8n workflow: send new form entries to Slack"],
    lines: ["There's a tool for that.", "Doing it by hand? Twice?", "Measure once, automate forever."]
  },
  {
    id: "debug", name: "Nova", job: "Diagnoses errors", color: "#A99BFF", speed: 22, hop: 0.12,
    intro: "Every bug leaves a trail. Paste the error or log and I'll follow it home.",
    placeholder: "Paste an error or log…",
    working: "Following the trail",
    examples: ["nginx: bind() to 0.0.0.0:80 failed (98: Address already in use)", "Pod is stuck in CrashLoopBackOff, exit code 137", "Jenkins: permission denied on /var/run/docker.sock"],
    lines: ["It's DNS. The stars say so.", "Exit code 1? Bright and early.", "Logs are just constellations."]
  },
  {
    id: "secure", name: "Mallow", job: "Reviews config security", color: "#8FD6A5", speed: 27, hop: 0.2,
    intro: "Come in, get cosy. Show me your config and we'll make sure everything's locked up tight.",
    placeholder: "Paste a Dockerfile, YAML, nginx config…",
    working: "Trying all the doors",
    examples: ["FROM node:latest\nCOPY . .\nENV DB_PASSWORD=example\nCMD [\"node\",\"app.js\"]", "Is it OK to open port 22 to 0.0.0.0/0?", "Review: chmod -R 777 /var/www"],
    lines: ["Did you lock port 22?", "chmod 777? Oh, sweetheart, no.", "Sleep well. Rotate your keys."]
  },
  {
    id: "guide", name: "Tilly Tock", job: "Guides you around the site", color: "#6FC3F5", speed: 58, hop: 0.45,
    intro: "Well, hello there! Tell me what you're after. I'll take you to it, or draft a note to Malik.",
    placeholder: "What are you looking for?",
    working: "Just a tick",
    examples: ["I'm new to Linux. What should I read first?", "Show me Malik's experience", "Draft an email to Malik about a DevOps project"],
    lines: ["Got a minute, friend?", "It's always blog o'clock!", "Tick tock, let's explore!"]
  }
];
export const SECTIONS = {
  "/#experience": "Experience", "/#skills": "Skills", "/#pipeline": "Pipeline demo", "/#monitoring": "Cloud monitoring demo",
  "/#writing": "Latest posts", "/#contact": "Contact", "/blog": "Blog"
};
