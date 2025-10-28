import { Resend } from "resend";
import { VerifyEmail } from "./templates/verify-email";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendVerificationEmail({
  user,
  url,
}: {
  user: { email: string; name: string };
  url: string;
}) {
  try {
    console.log("Enviando e-mail para:", user.email);

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "rhyanlucaseliasmartins@gmail.com", // change to user.email
      subject: "Verifique seu e-mail",
      react: VerifyEmail({ user, url }),
    });

    if (error) {
      console.error("Erro ao enviar email:", error);
      return { error };
    }

    console.log("Email enviado com sucesso:", data);
    return data;
  } catch (error) {
    console.error("Erro inesperado:", error);
    return { error };
  }
}
