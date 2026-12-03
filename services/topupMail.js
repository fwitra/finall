export function getTransactionEmailHTML(payload, docRefId) {
  const isCredit = payload.type === "credit";

  const sendername = payload?.sendersName ? `${payload?.sendersName} <br>` : "";
  return `
    <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Congratulations on Your Transaction</title>
  </head>
  <body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f4; color: #333333;">
    <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; margin: 40px auto;">
      <!-- Header -->
      <tr>
        <td style="padding: 40px 40px 20px; text-align: center; background-color: #1a6bcc; border-bottom: 4px solid #2395ff;">
         
          <h1 style="margin: 0; font-size: 28px; font-weight: bold; color: #ffffff;">Finallex</h1>
          <p style="margin: 10px 0 0; font-size: 16px; color: #e6e6e6;">Congratulations on Your Successful Transaction!</p>
        </td>
      </tr>
      <!-- Congrats Message -->
      <tr>
        <td style="padding: 30px 20px; background-color: #ffffff;">
          <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #555555;">
            Dear ${payload?.user?.name},<br><br>
            Congratulations on completing your transaction! We're thrilled to have you as part of our online Banking community. Below are the details for your reference.
          </p>
        </td>
      </tr>
      <!-- Transaction Details -->
      <tr>
        <td style="padding: 0 0px 30px;">
          <table role="presentation" border="0" cellpadding="15" cellspacing="0" width="100%" style="border-radius: 8px; background-color: #ffffff; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
            <tr style="background-color: #ffffff;">
              <td style="color: #000000; width: 40%;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Transaction ID</li>
                </ul>
              </td>
              <td style="color: #666666; font-weight: normal;">${docRefId}</td>
            </tr>
            <tr>
              <td colspan="2" style="border-top: 1px solid #1a6bcc;"></td>
            </tr>
            <tr style="background-color: #ffffff;">
              <td style="color: #000000;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Amount</li>
                </ul>
              </td>
              <td style="color: #666666; font-weight: normal;">${payload?.user?.symbol}${payload?.localeAmount}.00</td>
            </tr>
            <tr>
              <td colspan="2" style="border-top: 1px solid #1a6bcc;"></td>
            </tr>
            <tr style="background-color: #ffffff;">
              <td style="color: #000000;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Beneficiary Details</li>
                </ul>
              </td>
              <td style="color: #666666; font-weight: normal;">${payload?.user?.name} <br><span style="color: #888888;">${payload?.beneficiary?.accNumber}</span></td>
            </tr>
            <tr>
              <td colspan="2" style="border-top: 1px solid #1a6bcc;"></td>
            </tr>
            <tr style="background-color: #ffffff;">
              <td style="color: #000000;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Sender's Details</li>
                </ul>
              </td>
              <td style="color: #666666; font-weight: normal;">${sendername}<span style="color: #888888;">${payload?.sendersBank}</span></td>
            </tr>
            <tr>
              <td colspan="2" style="border-top: 1px solid #1a6bcc;"></td>
            </tr>
            <tr style="background-color: #ffffff;">
              <td style="color: #000000;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Status</li>
                </ul>
              </td>
              <td style="color: #28a745; font-weight: normal;">Approved</td>
            </tr>
            <tr>
              <td colspan="2" style="border-top: 1px solid #1a6bcc;"></td>
            </tr>
            <tr style="background-color: #ffffff;">
              <td style="color: #000000;">
                <ul style="margin: 0; padding: 0 0 0 20px; list-style-type: disc;">
                  <li style="margin-bottom: 8px;">Date</li>
                </ul>
              </td>
              <td style="color: #666666; font-weight: normal;">${payload.date}</td>
            </tr>
          </table>
        </td>
      </tr>
      
      <tr>
        <td style="padding: 30px 40px; background-color: #f8f9fa; border-top: 1px solid #e0e0e0;">
        
          <p style="margin: 0; font-size: 14px; color: #666666;">
            Contact us at <a href="mailto:support.finallex.online" style="color: #1a6bcc; text-decoration: none; font-weight: bold;">support@finallex.online</a> for more enquires.
          </p>
        </td>
      </tr>
      <!-- Footer -->
      <tr>
        <td style="padding: 30px 40px; text-align: center; background-color: #1a6bcc; color: #ffffff;">
          <p style="margin: 0 0 10px; font-size: 14px;">Thank you for Banking with us!</p>
          <p style="margin: 0 0 5px; font-size: 12px;">© 2025 Finallex. All rights reserved.</p>
         
         
        </td>
      </tr>
    </table>
  </body>
  </html>
    `;
}
