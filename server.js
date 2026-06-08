/**
 * CONTACT FORM HANDLER - BACKEND
 * Handles incoming contact form submissions
 * 
 * To use this:
 * 1. Install: npm install express cors body-parser nodemailer
 * 2. Set up environment variables for email service
 * 3. Run: node server.js
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));

// Store messages in JSON file
const messagesFile = path.join(__dirname, 'messages.json');

function loadMessages() {
  try {
    if (fs.existsSync(messagesFile)) {
      return JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
    }
  } catch (error) {
    console.error('Error loading messages:', error);
  }
  return [];
}

function saveMessage(messageData) {
  try {
    const messages = loadMessages();
    messages.push({
      ...messageData,
      timestamp: new Date().toISOString(),
      id: Date.now()
    });
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving message:', error);
    return false;
  }
}

// API Routes

// GET - Retrieve all messages (admin only)
app.get('/api/messages', (req, res) => {
  const messages = loadMessages();
  res.json({ 
    success: true, 
    count: messages.length,
    messages: messages 
  });
});

// POST - Receive contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate input
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ 
      success: false, 
      error: 'Missing required fields' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      error: 'Invalid email address' 
    });
  }

  // Save message
  const messageData = {
    name,
    email,
    subject,
    message,
    read: false
  };

  if (saveMessage(messageData)) {
    console.log('✅ Message received from:', name, '(' + email + ')');
    console.log('Subject:', subject);
    console.log('---');

    // Optional: Send email notification to your email address
    sendEmailNotification(messageData);

    res.json({ 
      success: true, 
      message: 'Message received successfully' 
    });
  } else {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to save message' 
    });
  }
});

// Simple email notification (requires email service setup)
function sendEmailNotification(data) {
  // This is where you'd integrate with an email service like:
  // - Nodemailer + Gmail
  // - SendGrid
  // - Mailgun
  // - AWS SES
  
  console.log('📧 Email notification setup needed for automatic replies');
  
  // Example with nodemailer (requires env variables):
  // const transporter = nodemailer.createTransport({...});
  // transporter.sendMail({
  //   from: process.env.EMAIL_USER,
  //   to: 'gaganthakre67@gmail.com',
  //   subject: `New Contact: ${data.subject}`,
  //   html: `<p>From: ${data.name} (${data.email})</p><p>${data.message}</p>`
  // });
}

// Serve the portfolio
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Portfolio server running on http://localhost:${PORT}`);
  console.log(`📧 Contact messages stored in: ${messagesFile}`);
  console.log(`📨 View messages: http://localhost:${PORT}/api/messages`);
});
