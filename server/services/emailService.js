import { Resend } from "resend";

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildAdminNotificationHtml({ email, subscribedAt }) {
  const formattedDate = new Date(subscribedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F8F6EF;font-family:Georgia,'Times New Roman',serif;color:#26352B;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFDF8;border:1px solid #E2DFD3;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background:#244B36;padding:24px 28px;color:#FFFDF8;">
          <p style="margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#9BAE8A;font-family:Arial,sans-serif;font-weight:700;">Thendral Organics</p>
          <h1 style="margin:6px 0 0;font-size:22px;font-weight:700;">New Newsletter Subscriber</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px 28px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;">
          <p style="margin:0 0 16px;">A new customer has subscribed to <strong>Get Seasonal Harvest Updates</strong> on the <strong>Thendral Organics</strong> website.</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="10" style="background:#F8F6EF;border:1px solid #E2DFD3;border-radius:10px;">
            <tr>
              <td style="font-weight:700;color:#244B36;width:160px;">Website</td>
              <td>Thendral Organics</td>
            </tr>
            <tr>
              <td style="font-weight:700;color:#244B36;">Subscriber Email</td>
              <td>${escapeHtml(email)}</td>
            </tr>
            <tr>
              <td style="font-weight:700;color:#244B36;">Subscribed On</td>
              <td>${escapeHtml(formattedDate)} IST</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#F8F6EF;border-top:1px solid #E2DFD3;font-family:Arial,sans-serif;font-size:12px;color:#55665B;">
          Automated notification from Thendral Organics · Coimbatore
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildCustomerWelcomeHtml() {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F8F6EF;font-family:Georgia,'Times New Roman',serif;color:#26352B;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFDF8;border:1px solid #E2DFD3;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background:#244B36;padding:28px;color:#FFFDF8;">
          <p style="margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#9BAE8A;font-family:Arial,sans-serif;font-weight:700;">Harvest Notes</p>
          <h1 style="margin:6px 0 0;font-size:24px;font-weight:700;">Welcome to Thendral Organics!</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;font-family:Arial,sans-serif;font-size:15px;line-height:1.65;">
          <p style="margin:0 0 16px;">Thank you for subscribing to <strong>Thendral Organics</strong>.</p>
          <p style="margin:0 0 12px;">You will receive monthly updates about:</p>
          <ul style="margin:0 0 18px;padding-left:20px;color:#244B36;">
            <li style="margin-bottom:6px;">Fresh millet harvests</li>
            <li style="margin-bottom:6px;">Wood-pressed oil batches</li>
            <li style="margin-bottom:6px;">Traditional South Indian recipes</li>
            <li>Organic products and seasonal updates</li>
          </ul>
          <p style="margin:0;font-weight:600;color:#C47A55;">We are happy to have you with us!</p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#F8F6EF;border-top:1px solid #E2DFD3;font-family:Arial,sans-serif;font-size:12px;color:#55665B;">
          Thendral Organics · 12, Gandhipuram, Coimbatore – 641012
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendNewsletterEmails({ email, subscribedAt }) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  const fromEmail = process.env.EMAIL_FROM;

  if (!apiKey || !adminEmail || !fromEmail) {
    throw new Error(
      "Email service is not configured. Please set RESEND_API_KEY, ADMIN_EMAIL, and EMAIL_FROM in server/.env."
    );
  }

  const resend = new Resend(apiKey);

  const [adminRes, welcomeRes] = await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: [adminEmail],
      replyTo: email,
      subject: "New Newsletter Subscriber – Thendral Organics",
      html: buildAdminNotificationHtml({ email, subscribedAt }),
      text: `New Newsletter Subscriber – Thendral Organics\n\nWebsite: Thendral Organics\nSubscriber Email: ${email}\nSubscribed On: ${new Date(subscribedAt).toISOString()}`,
    }),
    resend.emails.send({
      from: fromEmail,
      to: [email],
      subject: "Welcome to Thendral Organics – Harvest Notes!",
      html: buildCustomerWelcomeHtml(),
      text: [
        "Thank you for subscribing to Thendral Organics.",
        "",
        "You will receive monthly updates about:",
        "- Fresh millet harvests",
        "- Wood-pressed oil batches",
        "- Traditional South Indian recipes",
        "- Organic products and seasonal updates",
        "",
        "We are happy to have you with us!",
      ].join("\n"),
    }),
  ]);

  if (adminRes.error) {
    throw new Error(`Admin notification failed: ${adminRes.error.message}`);
  }
  if (welcomeRes.error) {
    throw new Error(`Welcome email failed: ${welcomeRes.error.message}`);
  }

  return {
    adminMessageId: adminRes.data?.id || null,
    welcomeMessageId: welcomeRes.data?.id || null,
  };
}
