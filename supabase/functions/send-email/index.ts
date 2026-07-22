import { Resend } from "npm:resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

Deno.serve(async (req) => {
  try {
    // Receive data sent by the database webhook
    const body = await req.json();

    // Get the newly inserted row
    const user = body.record;

    // Send email
    const response = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: user.email,
      subject: "Welcome to Our Website",
      html: `
        <h2>Hello ${user.name}</h2>

        <p>Your account has been created successfully.</p>

        <p>Thank you for joining us.</p>
      `,
    });

    return new Response(
      JSON.stringify({
        success: true,
        response,
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
        status: 500,
      }
    );
  }
});