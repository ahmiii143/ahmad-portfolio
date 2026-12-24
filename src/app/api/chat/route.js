import {NextResponse} from "next/server";

export const runtime = "nodejs";

const PROFILE_CONTEXT = `You are the website assistant for Malik Ahmad, a DevOps and Cloud Engineer based in Lahore, Pakistan.
Answer clearly, warmly, and concisely. You can explain DevOps concepts generally, but do not invent Malik's employers, projects, certifications, dates, achievements, or personal details.
Known profile:
- Current role: DevOps Engineer at sandyApps, February 2024–present.
- Previous experience: Software Engineer at Nurbs.io.
- Cloud and infrastructure: AWS, GCP, EC2, S3, Lambda, CloudFormation, Linux, high-availability architecture.
- Automation and delivery: Ansible, Bash, Jenkins, GitLab CI/CD, Docker, deployment automation.
- Observability and data tooling: ELK Stack and Kafka.
- Full-stack: Node.js, Express, React, MongoDB, REST APIs.
- Ansible automation improved deployment efficiency by 80% at sandyApps.
- Education: Bachelor's in Computer Science from The Islamia University of Bahawalpur.
- Contact: ahmii722@gmail.com; LinkedIn: https://www.linkedin.com/in/malik-ahmad-/; Medium: https://medium.com/@ahmii722.
If asked for something not present in this profile, say you don't have that detail and suggest contacting Malik. Never claim to be Malik himself.`;

export async function POST(request) {
  try {
    const {messages = []} = await request.json();
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 10) {
      return NextResponse.json({error:"Please send a message to continue."},{status:400});
    }
    const safeMessages = messages.slice(-8).map((message) => ({
      role: message?.role === "assistant" ? "assistant" : "user",
      content: String(message?.content || "").slice(0,1000)
    })).filter((message) => message.content.trim());
    if (!safeMessages.length) return NextResponse.json({error:"Your message is empty."},{status:400});
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({error:"The AI assistant is not connected yet. Add OPENAI_API_KEY to the Vercel project environment variables to enable it."},{status:503});
    const upstream = await fetch("https://api.openai.com/v1/chat/completions",{
      method:"POST",
      headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:"gpt-4o-mini",temperature:0.4,max_tokens:450,messages:[{role:"system",content:PROFILE_CONTEXT},...safeMessages]})
    });
    const data = await upstream.json();
    if (!upstream.ok) return NextResponse.json({error:"The AI service could not answer right now. Please try again shortly."},{status:502});
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) return NextResponse.json({error:"The assistant returned an empty response. Please try again."},{status:502});
    return NextResponse.json({reply});
  } catch {
    return NextResponse.json({error:"Something went wrong. Please try again."},{status:500});
  }
}
