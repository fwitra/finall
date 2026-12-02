export function getTransferMail(payload, user, id) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Transfer Request Acknowledgment</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f4; color: #333333;">
  <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 6px 15px rgba(0,0,0,0.1); margin: 40px auto;">
    <tr>
      <td style="padding: 40px 40px 20px; text-align: center; background-color: #1a6bcc; border-bottom: 4px solid #2395ff;">
        
        <h1 style="margin: 0; font-size: 28px; font-weight: bold; color: #ffffff;">Aureavan</h1>
        <p style="margin: 10px 0 0; font-size: 16px; color: #e6e6e6;">Transfer Request Acknowledged</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px 40px; background-color: #ffffff;">
        <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #555555;">
          Dear ${user?.name},<br><br>
          We are pleased to inform you that your recent transfer of ${
            user?.symbol
          }${payload?.amount.toLocaleString()}.00 from your account with Aureavan Bank to the account of ${
    payload?.beneficiary.accName
  } at ${
    payload?.beneficiary.bank
  } is being processed thoroughly. Thank you for your trust in us.
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding: 0 40px 30px;">
        <table role="presentation" border="0" cellpadding="20" cellspacing="0" width="100%" style="background-color: #ffffff; border-radius: 8px;">
          <tr style="background-color: #ffffff;">
            <td style="color: #000000; width: 40%;"><span style="margin-right: 10px;">📅</span>Date</td>
            <td style="color: #666666;">${payload?.date}</td>
          </tr>
          <tr>
            <td colspan="2" style="border-top: 2px solid #1a6bcc;"></td>
          </tr>
          <tr style="background-color: #ffffff;">
            <td style="color: #000000;"><span style="margin-right: 10px;">💸</span>Amount</td>
            <td style="color: #666666;">${payload?.amount.toLocaleString()}.00</td>
          </tr>
          <tr>
            <td colspan="2" style="border-top: 2px solid #1a6bcc;"></td>
          </tr>
          <tr style="background-color: #ffffff;">
            <td style="color: #000000;"><span style="margin-right: 10px;">👥</span>Beneficiary</td>
            <td style="color: #666666;">${payload?.beneficiary.accName} <br>${
    payload?.beneficiary.bank
  }</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px 40px; background-color: #f8f9fa; border-top: 1px solid #e0e0e0;">
   
        <p style="margin: 0; font-size: 14px; color: #666666;">
          Email: <a href="mailto:support@aureavan.com" style="color: #1a6bcc; text-decoration: none; font-weight: bold;">support@aureavan.com</a> contact support for more enquires
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px 40px; text-align: center; background-color: #1a6bcc; color: #ffffff;">
        <p style="margin: 0 0 10px; font-size: 14px;">Thank you for Banking with Aureavan!</p>
        <p style="margin: 0 0 5px; font-size: 12px;">© ${new Date().getFullYear()} Aureavan Bank. All rights reserved.</p>
       
      </td>
    </tr>
  </table>
</body>
</html>`;
}
