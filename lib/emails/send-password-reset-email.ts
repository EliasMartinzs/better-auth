import { Resend } from "resend";
import { ResetPassword } from "./templates/reset-password";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail({
  user,
  url,
}: {
  user: { email: string; name: string };
  url: string;
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "rhyanlucaseliasmartins@gmail.com",
      subject: "Reset Password",
      react: ResetPassword({ user, url }),
    });

    if (error) {
      return {
        error,
      };
    }

    return data;
  } catch (error) {
    return { error };
  }
}
