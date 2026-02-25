import nodemailer from "nodemailer";

export const sendAppointmentEmail = async (user, appointment) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,   // smtp.gmail.com
      port: process.env.EMAIL_PORT,   // 587
      secure: false,                  // true for port 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Appointment Confirmation</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f9fafb; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; overflow: hidden;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);}
          .header { background-color: #4f46e5; color: white; text-align: center; padding: 20px;}
          .header h1 { margin: 0; font-size: 22px;}
          .content { padding: 20px; color: #333333;}
          .details { margin: 20px 0; padding: 15px; background: #f3f4f6; border-radius: 6px;}
          .details p { margin: 6px 0; font-size: 15px;}
          .footer { text-align: center; font-size: 13px; color: #666; padding: 15px; border-top: 1px solid #eee;}
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header"><h1>Appointment Confirmed ✅</h1></div>
          <div class="content">
            <h2>Hi ${user.name},</h2>
            <p>Your appointment has been booked successfully. Here are the details:</p>
            <div class="details">
              <p><b>Patient Name:</b> ${appointment.firstName} ${appointment.lastName}</p>
              <p><b>Age:</b> ${appointment.age}</p>
              <p><b>Date:</b> ${appointment.date}</p>
              <p><b>Time:</b> ${appointment.time}</p>
              <p><b>Doctor:</b> ${appointment.doctor || "Our Specialist"}</p>
            </div>
            <p>Please arrive 10 minutes early and bring any previous reports or prescriptions if available.</p>
            <p>We look forward to seeing you at <b>Manglam EyeCare</b>.</p>
          </div>
          <div class="footer">
            <p>Manglam EyeCare Clinic<br/>Meja, Prayagraj · 📞 +91-XXXXXXXXXX</p>
          </div>
        </div>
      </body>
    </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: 'pushpendra.dvedi@gmail.com',
      subject: "Your Appointment is Confirmed - Manglam EyeCare",
      html,
      text: `
        Hi ${user.name},
        Your appointment is confirmed.

        Date: ${appointment.date}
        Time: ${appointment.time}
        Doctor: Dr. ${appointment.doctor || "Our Specialist"}

        Thank you,
        Manglam EyeCare
      `, // plain-text fallback
    });

    return { success: true };
  } catch (err) {
    console.error("Email error:", err);
    return { success: false, error: err.message };
  }
};
