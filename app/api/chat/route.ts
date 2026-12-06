import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
 try {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({error:"Gemini is not configured. Add GEMINI_API_KEY to your deployment environment variables."},{status:503});
  const body = await req.json();
  if (!Array.isArray(body.messages) || !body.messages.length) return NextResponse.json({error:"A message is required."},{status:400});
  const contents = body.messages.slice(-20).map((m:{role:string;text?:string;parts?:{text:string}[]})=>({role:m.role==="model"?"model":"user",parts:[{text:String(m.text ?? m.parts?.[0]?.text ?? "").slice(0,12000)}]}));
  const system = "You are "+String(body.botName||"Buki").slice(0,60)+", an AI assistant in BukiBots by Biscuit Production. "+String(body.instructions||"Be helpful, clear, friendly and truthful.").slice(0,5000)+" Never claim an app action happened unless the app confirms it.";
  const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents,generationConfig:{temperature:0.8,maxOutputTokens:2048}}),signal:AbortSignal.timeout(45000)});
  const data = await upstream.json();
  if (!upstream.ok) return NextResponse.json({error:data?.error?.message||"Gemini request failed."},{status:upstream.status});
  const reply = data?.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text||"").join("").trim();
  if (!reply) return NextResponse.json({error:"Gemini returned an empty response."},{status:502});
  return NextResponse.json({reply});
 } catch(e) { return NextResponse.json({error:e instanceof Error?e.message:"Unexpected server error."},{status:500}); }
}