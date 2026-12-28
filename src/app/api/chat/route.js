import {NextResponse} from "next/server";

export const runtime = "nodejs";

const answers = [
  {match:/\b(hello|hi|hey|good morning|good afternoon)\b/i, reply:"Hey! Thanks for stopping by. I can tell you about Malik's DevOps experience, cloud and automation skills, projects, or how to contact him."},
  {match:/\b(skill|stack|technology|tech stack|tools)\b/i, reply:"Malik works with AWS and GCP, Linux, Docker, Ansible, Bash, Jenkins, GitLab CI/CD, ELK Stack, Kafka, and the MERN stack (MongoDB, Express, React and Node.js)."},
  {match:/\b(experience|work|career|job|company|sandyapps|nurbs)\b/i, reply:"Malik is a DevOps Engineer at sandyApps (February 2024–present). He previously worked as a Software Engineer at Nurbs.io. His work includes cloud infrastructure, CI/CD, deployment automation and observability."},
  {match:/\b(ansible|automation|deployment)\b/i, reply:"Malik has built Ansible-based deployment automation and infrastructure workflows. At sandyApps, this work improved deployment efficiency by 80%."},
  {match:/\b(aws|gcp|cloud|infrastructure|server|kubernetes|docker)\b/i, reply:"Malik's cloud and infrastructure experience includes AWS, GCP, EC2, S3, Lambda, CloudFormation, Linux and Docker, along with infrastructure automation and deployment workflows."},
  {match:/\b(jenkins|pipeline|ci.?cd|gitlab)\b/i, reply:"Malik works with Jenkins and GitLab CI/CD to build automated delivery pipelines, supported by Bash scripting, Ansible and Docker."},
  {match:/\b(education|degree|university|study)\b/i, reply:"Malik has a Bachelor's degree in Computer Science from The Islamia University of Bahawalpur."},
  {match:/\b(contact|email|hire|work together|linkedin|reach)\b/i, reply:"You can reach Malik at ahmii722@gmail.com, connect on LinkedIn at linkedin.com/in/malik-ahmad-/, or read his writing at medium.com/@ahmii722."},
  {match:/\b(blog|article|writing|medium)\b/i, reply:"Malik writes about DevOps, cloud infrastructure and production engineering. You can find his articles at medium.com/@ahmii722 or browse the blog on this portfolio."}
];

export async function POST(request) {
  try {
    const {messages = []} = await request.json();
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 10) {
      return NextResponse.json({error:"Please send a message to continue."},{status:400});
    }
    const last = messages[messages.length - 1];
    const question = String(last?.content || "").trim().slice(0,1000);
    if (!question) return NextResponse.json({error:"Your message is empty."},{status:400});
    const match = answers.find(item => item.match.test(question));
    const reply = match?.reply || "I can help with questions about Malik's experience, skills, cloud platforms, CI/CD, Ansible automation, education or contact details. For anything more specific, email Malik at ahmii722@gmail.com.";
    return NextResponse.json({reply});
  } catch {
    return NextResponse.json({error:"Something went wrong. Please try again."},{status:500});
  }
}
