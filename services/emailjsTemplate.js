import emailjs from "emailjs-com";

/**
 * Email Templates for EmailJS
 * Clean, professional & aesthetically structured templates using brand colors:
 * Primary: #062455 | Secondary: #2395FF | Accent: #1698D4 | Dark: #020D1F
 */

function getWelcomeEmailTemplate({ name, email, password, accType }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Finallex</title>
</head>
<body style="margin:0; padding:0; background-color:#f8fafc; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td bgcolor="#062455" style="padding:50px 30px; text-align:center; background: linear-gradient(135deg, #062455, #0B101F);">
              <h1 style="color:#ffffff; margin:0; font-size:32px; font-weight:700;">🎉 Welcome to Finallex!</h1>
              <p style="color:#2395FF; margin:12px 0 0 0; font-size:18px;">Your journey into excellence begins here.</p>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding:45px 35px; color:#0B101F; line-height:1.7;">
              <p style="font-size:18px; margin:0 0 24px 0;">Hi ${
                name || "there"
              }, 👋</p>
              
              <p style="font-size:16px;">Thank you for registering with <strong>Finallex</strong>. Your account has been successfully created, and we’re thrilled to have you as part of our community.</p>
              
              <p style="font-size:16px; margin-top:20px;">Here are your account details:</p>
              
              <table role="presentation" width="100%" style="background-color:#f8fafc; border-radius:10px; padding:24px; margin:28px 0; border:1px solid #e5e7eb;">
                <tr>
                  <td style="padding:10px 0; font-size:15px; color:#646A78;"><strong>Name:</strong></td>
                  <td style="padding:10px 0; font-size:15px; text-align:right; color:#0B101F;">${
                    name || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; font-size:15px; color:#646A78;"><strong>Email:</strong></td>
                  <td style="padding:10px 0; font-size:15px; text-align:right; color:#0B101F;">${
                    email || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; font-size:15px; color:#646A78;"><strong>Password:</strong></td>
                  <td style="padding:10px 0; font-size:15px; text-align:right; color:#062455; font-weight:600;">${
                    password || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:10px 0; font-size:15px; color:#646A78;"><strong>Account Type:</strong></td>
                  <td style="padding:10px 0; font-size:15px; text-align:right; color:#062455; ;">${
                    accType || "N/A"
                  }</td>
                </tr>
              </table>
              
              <p style="font-size:16px;">You can now explore powerful tools, connect with opportunities, and grow with us.</p>
              
              <!-- CTA -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:35px 0;">
                <tr>
                  <td align="center">
                    <a href="https://finallex.online/login" target="_blank" 
                       style="background-color:#2395FF; color:#ffffff; padding:16px 36px; text-decoration:none; border-radius:8px; font-size:17px; font-weight:600; display:inline-block; box-shadow:0 4px 14px rgba(35, 149, 255, 0.3);">
                      Login to Your Account →
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="font-size:15px; color:#646A78;">Need assistance? Feel free to reply to this email anytime.</p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#020D1F" style="padding:35px; text-align:center; color:#94A3B8; font-size:13px;">
              &copy; 2026 finallex. All rights reserved.<br>
              <a href="https://finallex.online" style="color:#2395FF; text-decoration:underline;">Visit Website</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getAdminNewRegistrationTemplate({ name, email, password, country }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New User Registration</title>
</head>
<body style="margin:0; padding:0; background-color:#f8fafc; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td bgcolor="#062455" style="padding:45px 30px; text-align:center; background: linear-gradient(135deg, #062455, #0B101F);">
              <h1 style="color:#ffffff; margin:0; font-size:28px; font-weight:700;">🆕 New User Registration</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding:45px 35px; color:#0B101F; line-height:1.7;">
              <p style="font-size:16px; margin-bottom:20px;">A new user has successfully joined finallex. 🎉</p>
              
              <table role="presentation" width="100%" style="background-color:#f8fafc; border:1px solid #e5e7eb; border-radius:10px; padding:28px;">
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78; border-bottom:1px solid #e5e7eb;"><strong>Name:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#0B101F; border-bottom:1px solid #e5e7eb;">${
                    name || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78; border-bottom:1px solid #e5e7eb;"><strong>Email:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#0B101F; border-bottom:1px solid #e5e7eb;">${
                    email || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78; border-bottom:1px solid"><strong>Password:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#062455; font-weight:600; border-bottom:1px solid">${
                    password || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78;"><strong>Country:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#062455; ;">${
                    country || "N/A"
                  }</td>
                </tr>
              </table>
              
              <p style="margin-top:30px; font-size:15px; color:#646A78;">Please monitor their initial activity and ensure a smooth onboarding.</p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#020D1F" style="padding:35px; text-align:center; color:#94A3B8; font-size:13px;">
              Admin Notification • Finallex
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getAdminActivityTemplate({ title, message, link, linkName, email }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Activity Alert</title>
</head>
<body style="margin:0; padding:0; background-color:#f8fafc; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td bgcolor="#062455" style="padding:45px 30px; text-align:center; background: linear-gradient(135deg, #062455, #0B101F);">
              <h1 style="color:#ffffff; margin:0; font-size:28px; font-weight:700;">${title}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding:45px 35px; color:#0B101F; line-height:1.7;">
              <p style="font-size:16px; margin-bottom:8px;">👤 User: <strong>${email}</strong></p>
              
              <div style="background-color:#f8fafc; border-radius:10px; padding:28px; margin:24px 0; font-size:15.5px; border-left:5px solid #1698D4;">
                ${message}
              </div>
              
              ${
                link
                  ? `
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:32px 0;">
                <tr>
                  <td align="center">
                    <a href="${link}" target="_blank" 
                       style="background-color:#2395FF; color:#ffffff; padding:16px 38px; text-decoration:none; border-radius:8px; font-size:17px; font-weight:600; display:inline-block; box-shadow:0 4px 14px rgba(35, 149, 255, 0.3);">
                      ${linkName || "View Details"} →
                    </a>
                  </td>
                </tr>
              </table>`
                  : ""
              }
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#020D1F" style="padding:35px; text-align:center; color:#94A3B8; font-size:13px;">
              Admin Activity Alert • Finallex
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getAdminVerificationRequestTemplate(data) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verification Request</title>
</head>
<body style="margin:0; padding:0; background-color:#f8fafc; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc; padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td bgcolor="#062455" style="padding:45px 30px; text-align:center; background: linear-gradient(135deg, #062455, #0B101F);">
              <h1 style="color:#ffffff; margin:0; font-size:28px; font-weight:700;">🔍 New Verification Request</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding:45px 35px; color:#0B101F; line-height:1.7;">
              <p style="font-size:16px; margin-bottom:25px;">A user has submitted a document for verification. Please review it promptly.</p>
              
              <table role="presentation" width="100%" style="background-color:#f8fafc; border:1px solid #e5e7eb; border-radius:10px; padding:28px;">
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78; border-bottom:1px solid #e5e7eb;"><strong>👤 User Name:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#0B101F; border-bottom:1px solid #e5e7eb;">${
                    data.name || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78; border-bottom:1px solid #e5e7eb;"><strong>✉️ Email:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#0B101F; border-bottom:1px solid #e5e7eb;">${
                    data.email || "N/A"
                  }</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; font-size:15px; color:#646A78;"><strong>📑 Document Type:</strong></td>
                  <td style="padding:12px 0; font-size:15px; text-align:right; color:#062455; font-weight:600;">${
                    data.type
                  }</td>
                </tr>
              </table>
              
              <p style="margin-top:28px; font-size:15px; color:#646A78;">Kindly review and take necessary action in the admin dashboard.</p>
              
              <!-- CTA -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:35px 0;">
                <tr>
                  <td align="center">
                    <a href="https://finallex.online/" target="_blank" 
                       style="background-color:#2395FF; color:#ffffff; padding:16px 36px; text-decoration:none; border-radius:8px; font-size:17px; font-weight:600; display:inline-block; box-shadow:0 4px 14px rgba(35, 149, 255, 0.3);">
                      Review Verification Request
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#020D1F" style="padding:35px; text-align:center; color:#94A3B8; font-size:13px;">
              Admin Notification • Finallex
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// for support@paigrqam
const mailOne = {
  serviceID: "service_fayyeat",
  templateID: "template_kkccvuf",
  publicKeyID: "iP3TDXiLzWXVcNLW7",
};

// for notification@paigram
// const mailTwo = {
//   serviceID: "service_1n2hdwa",
//   templateID: "template_eo08x36",
//   publicKeyID: "mZeS8GZaZEp_ptQ29",
// };

export const notifyAdminReg = async (user) => {
  if (typeof user != "object") {
    console.log("False param");
    return;
  }

  try {
    await emailjs.send(
      mailOne.serviceID,
      mailOne.templateID,
      {
        title: `New User Registration - ${user.name}`,
        email: "support@finallex.online",
        template: getAdminNewRegistrationTemplate(user),
      },
      mailOne.publicKeyID
    );
  } catch (error) {
    throw new Error(error.message);
  }
};

export const welcomeUserReg = async (user) => {
  if (typeof user != "object") {
    console.log("False param");
    return;
  }
  try {
    await emailjs.send(
      mailOne.serviceID,
      mailOne.templateID,
      {
        title: "Welcome To Finallex",
        email: user.email,
        template: getWelcomeEmailTemplate(user),
      },
      mailOne.publicKeyID
    );
  } catch (error) {
    throw new Error(error.message);
  }
};

export const notifyAdminActivity = async (activity) => {
  if (typeof activity != "object") {
    console.log("False param");
    return;
  }
  try {
    await emailjs.send(
      mailOne.serviceID,
      mailOne.templateID,
      {
        title: "Admin Notification",
        email: "support@finallex.online",
        template: getAdminActivityTemplate(activity),
      },
      mailOne.publicKeyID
    );
  } catch (error) {
    throw new Error(error.message);
  }
};

export const notifyAdminVerification = async (ver) => {
  try {
    await emailjs.send(
      mailOne.serviceID,
      mailOne.templateID,
      {
        title: `Verification Request - ${ver.name}`,
        email: "support@finallex.online",
        template: getAdminVerificationRequestTemplate(ver),
      },
      mailOne.publicKeyID
    );
  } catch (error) {
    throw new Error(error.message);
  }
};
