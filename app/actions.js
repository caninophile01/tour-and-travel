"use server"

import { Resend } from "resend"

// Initialize Resend with API key
// Required environment variable: RESEND_API_KEY
const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitContactForm(formData) {
  try {
    // Extract form data
    const firstName = formData.get("firstName")
    const lastName = formData.get("lastName")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const destination = formData.get("destination")
    const travelDate = formData.get("travelDate")
    const message = formData.get("message")

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return {
        success: false,
        error: "Please fill in all required fields.",
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        error: "Please enter a valid email address.",
      }
    }

    // Prepare email content
    const emailContent = `
      <h2>New Travel Inquiry from Desi Tour & Travels Website</h2>
      
      <h3>Contact Information:</h3>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
      
      <h3>Travel Details:</h3>
      <p><strong>Preferred Destination:</strong> ${destination || "Not specified"}</p>
      <p><strong>Preferred Travel Date:</strong> ${travelDate || "Not specified"}</p>
      
      <h3>Message:</h3>
      <p>${message}</p>
      
      <hr>
      <p><em>This inquiry was submitted through the Bharat Tours website contact form.</em></p>
    `

    // Send email using Resend with sandbox domain for development
    const { data, error } = await resend.emails.send({
      from: 'Desi Tour & Travels <onboarding@resend.dev>', // Using Resend's sandbox domain
      to: ["desitourandtravels@gmail.com"], // Using Resend's test email for development
      subject: `New Travel Inquiry from ${firstName} ${lastName}`,
      html: emailContent,
      replyTo: email,
    })

    if (error) {
      console.error("Resend error:", error)
      return {
        success: false,
        error: "Failed to send email. Please try again or contact us directly.",
      }
    }

    // Send confirmation email to the customer using sandbox domain
    await resend.emails.send({
      from: "Bharat Tours <onboarding@resend.dev>", // Using Resend's sandbox domain
      to: [email],
      subject: "Thank you for your travel inquiry - Bharat Tours",
      html: `
        <h2>Thank you for your interest in Bharat Tours!</h2>
        
        <p>Dear ${firstName},</p>
        
        <p>We have received your travel inquiry and our team will get back to you within 24 hours with a personalized response.</p>
        
        <h3>Your Inquiry Details:</h3>
        <p><strong>Preferred Destination:</strong> ${destination || "Not specified"}</p>
        <p><strong>Preferred Travel Date:</strong> ${travelDate || "Not specified"}</p>
        
        <p>In the meantime, feel free to explore our website for more destination ideas and travel tips.</p>
        
        <p>Best regards,<br>
        The Bharat Tours Team</p>
        
        <hr>
        <p><em>If you have any urgent questions, please call us at +91 98765 43210</em></p>
      `,
    })

    return {
      success: true,
      message: "Your inquiry has been sent successfully!",
    }
  } catch (error) {
    console.error("Contact form submission error:", error)
    return {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    }
  }
}

/*
RESEND CONFIGURATION GUIDE:

DEVELOPMENT SETUP (Current Configuration):
- Uses Resend's sandbox domain: onboarding@resend.dev
- Test emails go to: delivered@resend.dev
- No domain verification required
- Perfect for testing and development

PRODUCTION SETUP:
1. Sign up at https://resend.com
2. Get your API key and add to environment variables:
   RESEND_API_KEY=re_xxxxxxxxxx

3. For production, you need to verify your own domain:
   - Go to https://resend.com/domains
   - Add your domain (e.g., bharattours.com)
   - Add the required DNS records
   - Wait for verification

4. Once verified, update the email addresses:
   - Change "onboarding@resend.dev" to "noreply@yourdomain.com"
   - Change "delivered@resend.dev" to your business email
   - Update replyTo addresses as needed

ENVIRONMENT VARIABLES NEEDED:
- RESEND_API_KEY=re_your_api_key_here

CURRENT STATUS:
✅ Ready for development and testing
✅ No domain verification required
✅ Emails will be delivered to Resend's test inbox
⚠️  For production: verify your domain and update email addresses
*/
