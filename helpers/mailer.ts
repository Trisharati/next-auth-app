import Nodemailer from "nodemailer";
import bcryptjs from "bcryptjs";
import User from "@/models/userModel";
import { MailtrapTransport } from "mailtrap";
import { log } from "console";

export const sendEmail = async ({ email, emailType, userId }:any) => {
  try {
    // const nodemailer = require("nodemailer");
    const hashedToken = await bcryptjs.hash(userId.toString(),10)
    if(emailType === 'VERIFY'){
      await User.findByIdAndUpdate(userId,
        {verifyToken:hashedToken,verifyTokenExpiry:Date.now() + 3600000}) 
        log('verification token set')
    }
    else if(emailType === 'RESET'){
      await User.findByIdAndUpdate(userId,
        {forgotPasswordToken:hashedToken,forgotPasswordTokenExpiry:Date.now() + 3600000})
      }

const sender = {
  address: "hello@demomailtrap.co",
  name: "Mailtrap Test",
};
const recipients = [
  "trisharati.16@gmail.com",
];

    const transporter = Nodemailer.createTransport(
  MailtrapTransport({
    token: process.env.TOKEN!,
  })
);
  
    const mailOptions = {
    from: sender, // sender address
    to: recipients, // list of recipients
    subject: emailType === 'VERIFY' ? 'Verify your email' : 'Reset your password', // subject line    
    html: `<p>Click <a href='${process.env.DOMAIN}/verifyemail?token=${hashedToken}'>here</a> 
    ${emailType==='VERIFY'?'Verify your email':'Reset your password'}
    </br>or, copy paste the link below in your browser
    <br>${process.env.DOMAIN}/verifyemail?token=${hashedToken}</p>`, // HTML body - 'verifyemail' is the name of the frontend route
  }
  const mailResponse = await transporter.sendMail(mailOptions)
  return mailResponse
  } catch (error:any) {
    log('Error in email sending',error)
    throw new Error(error.message)
  }
};


