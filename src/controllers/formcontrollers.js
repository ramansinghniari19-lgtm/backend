const pool = require("../config/db");
const { sendEmail } = require("../services/emailServices");
const { saveToGoogleSheet } = require("../services/googleSheetService");

exports.submitForm = async (req, res) => {
  const data = req.body;

  const origin = req.headers.origin;
  const domain = origin ? new URL(origin).hostname : "unknown";

  try {
    const name = data.name || "";
    const email = data.email || "";
    const company = data.company || "";
    const phone = data.phone || "";
    const serviceRequired = data.serviceRequired || "";
    const message = data.message || "";

    // ✅ MySQL query
    try {
      await pool.execute(
        `INSERT INTO leads (name, company, email, phone, message, service_required, domain)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, company, email, phone, message, serviceRequired, domain]
      );
    } catch (err) {
      console.error("DB ERROR:", err.message);
    }

    try {
      await sendEmail({
        name,
        email,
        company,
        phone,
        message,
        serviceRequired,
        domain,
        date: new Date().toLocaleString()
      });
    } catch (err) {
      console.error("EMAIL ERROR:", err.message);
    }

    try {
      await saveToGoogleSheet({
        name,
        email,
        company,
        phone,
        message,
        serviceRequired,
        domain
      });
    } catch (err) {
      console.error("SHEET ERROR:", err.message);
    }

    res.json({ 
      status: true ,
      message: "Form submitted successfully" 
    });

  } catch (error) {
    console.error("MAIN ERROR:", error.message);
    res.json({ 
      status : true,
      message: "Form submitted successfully" ,
      error : error.message
    });
  }
};