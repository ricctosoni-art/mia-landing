import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();

  if (!email) {
    return NextResponse.json({ error: "Email mancante" }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY!;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID!;
  const server = apiKey.split("-")[1]; // es. "us5"

  const response = await fetch(
    `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        status: "subscribed",
      }),
    }
  );

  if (!response.ok) {
    const data = await response.json();
    if (data.title === "Member Exists") {
      return NextResponse.json({ error: "Sei già iscritto!" }, { status: 400 });
    }
    return NextResponse.json({ error: "Errore durante l'iscrizione" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
