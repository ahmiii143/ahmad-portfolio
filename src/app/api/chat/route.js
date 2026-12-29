import {NextResponse} from "next/server";
import {spendRequest} from "../../../lib/aiBudget";

export const runtime = "nodejs";

const SYSTEM_INSTRUCTION = `You are the portfolio assistant for Malik Ahmad, a DevOps and Cloud Engineer. Answer questions about Malik using only the facts in this profile. Be friendly, concise, accurate, and professional. Do not invent employers, certifications, projects, dates, metrics, or skills. If you do not know something, say so and suggest contacting Malik at ahmii722@gmail.com.

PROFILE:
- Malik Ahmad is a DevOps Engineer at sandyApps (February 2024–present).
- Previously worked as a Software Engineer at Nurbs.io.
- At sandyApps, he works on cloud infrastructure on GCP, Ansible automation, Jenkins CI/CD, ELK logging/monitoring, and Bash scripting.
- His Ansible automation improved deployment efficiency by 80%.
- Skills include AWS, GCP, EC2, S3, Lambda, CloudFormation, Linux, Docker, Ansible, Bash, Jenkins, GitLab CI/CD, ELK Stack, Kafka, MongoDB, Express, React, and Node.js.
- Education: Bachelor's degree in Computer Science from The Islamia University of Bahawalpur.
- Contact: ahmii722@gmail.com
- LinkedIn: https://www.linkedin.com/in/malik-ahmad-/
- Medium: https://medium.com/@ahmii722

Keep answers focused on Malik's professional profile. If asked unrelated questions, politely redirect to the portfolio, his experience, skills, or contact details.`;

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {error: "The portfolio assistant is not configured yet. Please try again later."},
        {status: 503}
      );
    }

    const {messages = []} = await request.json();
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 10) {
      return NextResponse.json({error: "Please send a message to continue."}, {status: 400});
    }

    const contents = messages
      .filter(message => message && ["user", "assistant"].includes(message.role))
      .slice(-8)
      .map(message => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{text: String(message.content || "").trim().slice(0, 1000)}]
      }))
      .filter(message => message.parts[0].text);

    if (!contents.length || contents[contents.length - 1].role !== "user") {
      return NextResponse.json({error: "Please send a message to continue."}, {status: 400});
    }

    const blocked = spendRequest(request);
    if (blocked) return NextResponse.json({error: blocked}, {status: 429});

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {parts: [{text: SYSTEM_INSTRUCTION}]},
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 500
          }
        }),
        signal: AbortSignal.timeout(20000)
      }
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API request failed:", data?.error?.message || response.status);
      return NextResponse.json(
        {error: "The assistant couldn't generate a response right now. Please try again."},
        {status: 502}
      );
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return NextResponse.json(
        {error: "Gemini returned an empty response. Please try again."},
        {status: 502}
      );
    }

    return NextResponse.json({reply});
  } catch (error) {
    console.error("Portfolio assistant error:", error?.message || error);
    return NextResponse.json(
      {error: "Something went wrong while contacting the assistant. Please try again."},
      {status: 500}
    );
  }
}
