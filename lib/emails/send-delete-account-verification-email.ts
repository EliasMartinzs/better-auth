import { Resend } from "resend";
import { DeleteAccount } from "./templates/delete-account";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendDeleteAccountVerificationEmail({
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
      subject: "Delete Account",
      react: DeleteAccount({ user, url }),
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
