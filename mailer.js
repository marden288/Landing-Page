const nodemailer = require("nodemailer");
const path = require("path");

module.exports = async function(email) {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "YOUR_EMAIL@gmail.com",
      pass: "APP_PASSWORD"
    }
  });

  await transporter.sendMail({
    from: "Criminology Reviewer",
    to: email,
    subject: "Your Criminology Premium Reviewer PDF",
    text: "Thank you for your purchase!",
    attachments: [
      {
        filename: "Criminology-Premium-Reviewer.pdf",
        path: path.join(__dirname, "../pdf/full.pdf")
      }
    ]
  });
};
