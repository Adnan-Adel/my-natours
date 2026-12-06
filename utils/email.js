const nodemailer = require('nodemailer');

const sendEmail = async options => {
    // 1- create a transporter (a transporter is actually a service that will send the email)
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USERNAME,
            pass: process.env.EMAIL_PASSWORD
        }
        // in your gmail account you've to activate something called 'less secure app option'
    });

    // 2- define the email options
    const mailOptions = {
        from: 'adnan adel <hello@adnan.io>',
        to: options.email,
        subject: options.subject,
        text: options.message,
    }

    // 3- send the email
    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;