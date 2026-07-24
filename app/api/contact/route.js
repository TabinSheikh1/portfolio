import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    console.log("API called");

    const body = await req.json();
    console.log(body);

    const { name, email, subject, message } = body;

    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "sheikhtabin@gmail.com",
      subject,
      replyTo: email,
      html: `
        <h2>New Portfolio Contact</h2>

        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p>${message}</p>
      `,
    });

    console.log(data);
    console.log(error);

    if (error) {
      return Response.json(
        { error },
        { status: 500 }
      );
    }

    return Response.json({ success: true });

  } catch (err) {
    console.error(err);

    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}