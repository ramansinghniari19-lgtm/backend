const transport = require("../config/mailConfig");

exports.sendEmail = async (data) => {

  const fields = [];

  if (data.name) fields.push(`<p><strong> Name:</strong> ${data.name}</p>`);
  if (data.company) fields.push(`<p><strong> Company:</strong> ${data.company}</p>`);
  if (data.email) fields.push(`<p><strong> Work Email:</strong> ${data.email}</p>`);
  if (data.phone) fields.push(`<p><strong> Phone:</strong> ${data.phone}</p>`);
  if (data.serviceRequired) fields.push(`<p><strong> Service Required:</strong> ${data.serviceRequired}</p>`);
  if (data.domain) fields.push(`<p><strong> Domain:</strong> ${data.domain}</p>`);
  if (data.message) fields.push(`<p><strong> Project Details:</strong><br/> ${data.message}</p>`);
  if (data.date) fields.push(`<p><strong> Date:</strong> ${data.date}</p>`);

  await transport.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.COMPANY_EMAIL,
    subject: "New Client Inquiry Received",

    html: `
    <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:30px;">
      <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 5px 15px rgba(0,0,0,0.1);">
        
        <div style="background:linear-gradient(135deg,#4f46e5,#06b6d4); padding:20px; text-align:center; color:white;">
          <h2> New Inquiry Received</h2>
        </div>

        <div style="padding:20px;">
          <div style="background:#f9fafb; padding:15px; border-radius:8px; border:1px solid #e5e7eb;">
            ${fields.join("")}
          </div>
          <div style="margin-top:20px; text-align:center;">
  ${
    data.email
      ? `<a href="mailto:${data.email}" 
           style="display:inline-block; padding:10px 20px; background:#4f46e5; color:#fff; text-decoration:none; border-radius:5px;">
           Reply to Client
         </a>`
      : ""
  }
</div>
        </div>

      </div>
    </div>
    `
  });
};