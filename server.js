const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sendPDF = require("./mailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/pay", async (req, res) => {
  const { email } = req.body;

  // simulate successful payment
  await sendPDF(email);

  res.json({
    success: true,
    message: "Payment successful! PDF sent to your email."
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
