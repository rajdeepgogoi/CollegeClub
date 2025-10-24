const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
admin.initializeApp();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendOtp = functions.https.onCall(async (data, context) => {
  const { email } = data;
  const otp = Math.floor(100000 + Math.random() * 900000);

  await admin.firestore().collection('otps').doc(email).set({ otp, createdAt: Date.now() });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Your CollegeClub Verification Code',
    text: `Your OTP is ${otp}. It expires in 10 minutes.`
  });

  return { success: true };
});

exports.notifyApproval = functions.firestore
  .document('events/{eventId}')
  .onUpdate(async (change, context) => {
    const newData = change.after.data();
    const oldData = change.before.data();

    if (oldData.status !== newData.status && newData.status === 'approved') {
      const creator = await admin.auth().getUser(newData.createdBy);
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: creator.email,
        subject: 'Event Approved! 🎉',
        text: `Your event "${newData.title}" has been approved by the admin.`
      });
    }
  });
