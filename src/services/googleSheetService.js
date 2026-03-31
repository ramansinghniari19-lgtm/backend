const { google } = require("googleapis");
const path = require("path");

const auth = new google.auth.GoogleAuth({
  keyFile: path.join(__dirname, "../../credentials.json"),
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const spreadsheetId = "1u4ITm56_oRczf3KT01UG0QKHAt1Rttq603Bd3dAyXKI";

exports.saveToGoogleSheet = async (data) => {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

 try {
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Sheet1",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [[
        data.name,
        data.company,
        data.email,
        data.phone,
        data.message,
        data.serviceRequired,
        data.domain,
        new Date().toLocaleString()
      ]],
    },
  });

  console.log("Sheet saved ");

} catch (err) {
  console.error("Sheet error :", err.message);
}
};