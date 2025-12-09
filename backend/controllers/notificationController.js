const nodemailer = require('nodemailer');
const User = require('../models/userModel');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendNotification = (req, res) => {
  console.log('Notification route hit:', req.body);  //this route called
  const { subject, message } = req.body;
  
  if (!subject || !message) {
    return res.status(400).json({ error: 'Subject and message are required' });
  }
  
  User.getAll((err, users) => {
    if (err) {
      console.error('Database error in getAll:', err);
      return res.status(500).json({ error: err.message });
    }
    
    if (!users || users.length === 0) {
      return res.status(400).json({ error: 'No users found to notify' });
    }
    
    // Send emails asynchronously
    const promises = users.map(user => {
      if (!user.email) {
        console.warn(`User ${user.id} has no email`);
        return Promise.resolve();  // Skip
      }
      return transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject,
        text: message
      }).then(() => {
        console.log(`Email sent to ${user.email}`);
      }).catch(emailErr => {
        console.error(`Failed to send email to ${user.email}:`, emailErr.message);
      });
    });
    
    Promise.allSettled(promises).then(() => {
      res.json({ message: 'Notifications sent (check server console for details)' });
    }).catch(err => {
      console.error('Promise error:', err);
      res.status(500).json({ error: 'Error processing notifications' });
    });
  });
};