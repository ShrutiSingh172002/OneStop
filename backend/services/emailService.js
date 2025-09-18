const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send contact form notification email
async function sendContactNotification(contactData) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to your email
      subject: `New Contact Form Submission - ${contactData.event_type}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #059669;">New Contact Form Submission</h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${contactData.name}</p>
            <p><strong>Phone:</strong> ${contactData.phone}</p>
            <p><strong>Email:</strong> ${contactData.email || 'Not provided'}</p>
            <p><strong>Event Type:</strong> ${contactData.event_type}</p>
            <p><strong>Event Date:</strong> ${contactData.event_date || 'Not specified'}</p>
          </div>
          
          <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Event Details</h3>
            <p style="white-space: pre-wrap;">${contactData.message || 'No additional details provided'}</p>
          </div>
          
          <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #856404;">
              <strong>Action Required:</strong> Please contact the client within 24 hours to discuss their event requirements.
            </p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            This email was sent from OneStop Events contact form.<br>
            Submitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
          </p>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Contact notification email sent:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('❌ Failed to send contact notification email:', error);
    throw error;
  }
}

// Send auto-reply to client
async function sendAutoReply(contactData) {
  try {
    if (!contactData.email) {
      console.log('ℹ️ No email provided, skipping auto-reply');
      return { success: true, skipped: true };
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: contactData.email,
      subject: 'Thank you for contacting OneStop Events!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #059669;">Thank You, ${contactData.name}!</h2>
          
          <p>We have received your inquiry about <strong>${contactData.event_type}</strong> and we're excited to help you create an unforgettable event!</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">What happens next?</h3>
            <ul style="color: #555;">
              <li>Our team will review your requirements</li>
              <li>We'll contact you within 24 hours</li>
              <li>We'll schedule a free consultation</li>
              <li>We'll provide a customized quote</li>
            </ul>
          </div>
          
          <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Need immediate assistance?</h3>
            <p style="margin: 0;">
              <strong>Call us:</strong> <a href="tel:+918296006672" style="color: #059669;">+91 82960 06672</a><br>
              <strong>Available 24/7 for urgent events</strong>
            </p>
          </div>
          
          <p>We look forward to making your event truly special!</p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            <strong>OneStop Events</strong><br>
            22/C, Gandhi Road, Rishra, Hooghly, West Bengal 712248<br>
            Everything under one roof!
          </p>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Auto-reply email sent:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('❌ Failed to send auto-reply email:', error);
    throw error;
  }
}

module.exports = {
  sendContactNotification,
  sendAutoReply
};
