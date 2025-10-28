import { Resend } from "resend";
import { WelcomeEmail } from "./templates/welcome-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail({
  user,
}: {
  user: { email: string; name: string };
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "rhyanlucaseliasmartins@gmail.com",
      subject: "Wlcome to better auth",
      react: WelcomeEmail({ user }),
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
