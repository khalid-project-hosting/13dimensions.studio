import { Resend } from "resend";

const allowedDisciplines = [
  "3D & Visualization",
  "Software Development",
  "Multidisciplinary",
] as const;

const allowedReferenceDomains = [
  "google.com",
  "figma.com",
  "dropbox.com",
  "dropboxusercontent.com",
];

type Discipline = (typeof allowedDisciplines)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function trimmedString(value: unknown): string | null {
  return typeof value === "string" ? value.trim() : null;
}

function optionalTrimmedString(value: unknown): string | null {
  return value === undefined ? "" : trimmedString(value);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function formatHtmlText(value: string): string {
  return escapeHtml(value).replace(/\r\n?|\n/g, "<br />");
}

function isAllowedReferenceUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const isAllowedDomain = allowedReferenceDomains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    );

    return url.protocol === "https:" && isAllowedDomain;
  } catch {
    return false;
  }
}

function badRequest(message: string) {
  return Response.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return badRequest("Please submit a valid inquiry.");
  }

  if (!isRecord(body)) {
    return badRequest("Please submit a valid inquiry.");
  }

  // Silently accept bot submissions without sending email.
  const honeypot = trimmedString(body.website);
  if (honeypot) {
    return Response.json({ ok: true });
  }

  const name = trimmedString(body.name)?.replace(/\s+/g, " ") ?? null;
  const email = trimmedString(body.email);
  const message = trimmedString(body.message);
  const company = optionalTrimmedString(body.company);
  const disciplineInput = optionalTrimmedString(body.discipline);
  const referenceUrl = optionalTrimmedString(body.referenceUrl);

  if (name === null || email === null || message === null) {
    return badRequest("Name, email, and project details are required.");
  }

  if (!name || !email || !message) {
    return badRequest("Name, email, and project details are required.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return badRequest("Enter a valid email address.");
  }

  if (name.length > 120 || email.length > 254 || message.length > 10_000) {
    return badRequest("Please shorten your inquiry and try again.");
  }

  if (company === null || (company && company.length > 160)) {
    return badRequest("Please check the company field.");
  }

  if (disciplineInput === null) {
    return badRequest("Please choose a valid discipline.");
  }

  if (
    disciplineInput &&
    !allowedDisciplines.includes(disciplineInput as Discipline)
  ) {
    return badRequest("Please choose a valid discipline.");
  }

  if (referenceUrl === null || referenceUrl.length > 2048) {
    return badRequest("Please check the brief link.");
  }

  if (referenceUrl && !isAllowedReferenceUrl(referenceUrl)) {
    return badRequest(
      "Use a secure Google Drive, Figma, or Dropbox link for your brief.",
    );
  }

  const discipline = disciplineInput as Discipline | "";
  const safeName = formatHtmlText(name);
  const safeEmail = formatHtmlText(email);
  const safeCompany = company ? formatHtmlText(company) : "Not provided";
  const safeDiscipline = discipline ? formatHtmlText(discipline) : "Not provided";
  const safeMessage = formatHtmlText(message);
  const briefLink = referenceUrl
    ? `<a href="${escapeHtml(referenceUrl)}">${escapeHtml(referenceUrl)}</a>`
    : "Not provided";

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      // Switch to '13 Dimensions Studio <noreply@13dimensions.studio>' once the custom domain DNS is verified.
      from: "13 Dimensions Studio <onboarding@resend.dev>",
      to: ["13dimensions.studio@gmail.com"],
      replyTo: email,
      subject: `New Inquiry: ${name}${discipline ? ` (${discipline})` : ""}`,
      html: `
        <html>
          <body style="margin:0;padding:0;background-color:#f0f0f2;color:#17171a;font-family:Arial,Helvetica,sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f0f2;padding:36px 14px;">
              <tr>
                <td align="center">
                  <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background-color:#ffffff;border:1px solid #e5e5e8;">
                    <tr>
                      <td style="height:4px;background-color:#db263f;font-size:0;line-height:0;">&nbsp;</td>
                    </tr>
                    <tr>
                      <td style="padding:26px 32px;background-color:#101012;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td style="color:#ffffff;font-size:12px;font-weight:700;letter-spacing:2px;">13 DIMENSIONS STUDIO</td>
                            <td align="right" style="color:#b7b7bf;font-size:9px;letter-spacing:1.5px;">PROJECT DESK</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:38px 32px 28px;">
                        <p style="margin:0 0 12px;color:#b51d34;font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;">New website inquiry</p>
                        <h1 style="margin:0;color:#17171a;font-size:30px;line-height:1.2;font-weight:600;letter-spacing:-0.5px;">A new project is taking shape.</h1>
                        <p style="margin:14px 0 0;color:#66666e;font-size:14px;line-height:1.7;">Someone has shared a project with the Studio. Their details are below.</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:0 32px 28px;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e8e8eb;border-left:1px solid #e8e8eb;">
                          <tr>
                            <td width="50%" valign="top" style="padding:17px 18px;border-right:1px solid #e8e8eb;border-bottom:1px solid #e8e8eb;">
                              <p style="margin:0 0 7px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">NAME</p>
                              <p style="margin:0;color:#17171a;font-size:14px;line-height:1.5;font-weight:600;">${safeName}</p>
                            </td>
                            <td width="50%" valign="top" style="padding:17px 18px;border-right:1px solid #e8e8eb;border-bottom:1px solid #e8e8eb;">
                              <p style="margin:0 0 7px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">EMAIL</p>
                              <p style="margin:0;color:#17171a;font-size:14px;line-height:1.5;word-break:break-word;">${safeEmail}</p>
                            </td>
                          </tr>
                          <tr>
                            <td width="50%" valign="top" style="padding:17px 18px;border-right:1px solid #e8e8eb;border-bottom:1px solid #e8e8eb;">
                              <p style="margin:0 0 7px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">COMPANY</p>
                              <p style="margin:0;color:#17171a;font-size:14px;line-height:1.5;">${safeCompany}</p>
                            </td>
                            <td width="50%" valign="top" style="padding:17px 18px;border-right:1px solid #e8e8eb;border-bottom:1px solid #e8e8eb;">
                              <p style="margin:0 0 7px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">DISCIPLINE</p>
                              <p style="margin:0;color:#17171a;font-size:14px;line-height:1.5;">${safeDiscipline}</p>
                            </td>
                          </tr>
                          <tr>
                            <td colspan="2" valign="top" style="padding:17px 18px;border-right:1px solid #e8e8eb;border-bottom:1px solid #e8e8eb;">
                              <p style="margin:0 0 7px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">BRIEF LINK</p>
                              <p style="margin:0;font-size:13px;line-height:1.6;word-break:break-all;">${briefLink}</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:0 32px 34px;">
                        <p style="margin:0 0 10px;color:#85858e;font-size:9px;font-weight:700;letter-spacing:1.4px;">PROJECT DETAILS</p>
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f6f6f7;border-left:3px solid #db263f;">
                          <tr>
                            <td style="padding:18px 20px;color:#303036;font-size:13px;line-height:1.8;">${safeMessage}</td>
                          </tr>
                        </table>
                        <p style="margin:22px 0 0;color:#66666e;font-size:12px;line-height:1.7;">Reply to this email to continue the conversation with ${safeName}.</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:18px 32px;background-color:#101012;color:#888891;font-size:9px;letter-spacing:1px;">
                        13 DIMENSIONS STUDIO <span style="color:#db263f;">&nbsp;·&nbsp;</span> WEBSITE INQUIRY
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
      text: [
        "A new project is taking shape.",
        "Someone has shared a project with the Studio.",
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Discipline: ${discipline || "Not provided"}`,
        `Brief link: ${referenceUrl || "Not provided"}`,
        "Project details:",
        message,
      ].join("\n"),
    });

    if (result.error) {
      console.error("Resend failed to send a contact inquiry.", result.error);
      return Response.json(
        { ok: false, error: "We could not send your inquiry." },
        { status: 500 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact inquiry request failed.", error);
    return Response.json(
      { ok: false, error: "We could not send your inquiry." },
      { status: 500 },
    );
  }
}
