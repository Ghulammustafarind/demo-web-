/* eslint-env node */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Request Logging Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Database Setup
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        createTables();
    }
});

function createTables() {
    // Newsletter Subscribers
    db.run(`CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    // Contact Messages
    db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    // Partners
    db.run(`CREATE TABLE IF NOT EXISTS partners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    // Donations
    db.run(`CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount TEXT,
    card_last4 TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    // Registrations
    db.run(`CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        ticket_type TEXT,
        event_name TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Activations
    db.run(`CREATE TABLE IF NOT EXISTS activations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        area TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Bookings
    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contact_name TEXT,
        contact_email TEXT,
        organization TEXT,
        event_type TEXT,
        event_date TEXT,
        details TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Outreach Responses
    db.run(`CREATE TABLE IF NOT EXISTS outreach_responses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
}

// API Endpoints

// ... (keep existing endpoints)

// Donation Endpoint
app.post('/api/donate', (req, res) => {
    const { amount, cardNumber, expiry, cvc } = req.body;

    // Stronger Validation
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
        return res.status(400).json({ error: 'Invalid donation amount.' });
    }
    if (!cardNumber || cardNumber.length < 13 || isNaN(cardNumber)) {
        return res.status(400).json({ error: 'Invalid card number.' });
    }
    if (!expiry || !cvc) {
        return res.status(400).json({ error: 'Incomplete payment details.' });
    }

    // Simulate payment processing
    const last4 = cardNumber.slice(-4);
    const sql = 'INSERT INTO donations (amount, card_last4) VALUES (?, ?)';

    db.run(sql, [amount, last4], function (err) {
        if (err) {
            console.error('Database Error:', err.message);
            return res.status(500).json({ error: 'Internal server error. Please try again later.' });
        }
        // Simulate delay for realism
        setTimeout(() => {
            res.json({ message: 'Donation processed successfully!', id: this.lastID });
        }, 2000);
    });
});

const nodemailer = require('nodemailer');

// Email Transporter (Ethereal for testing)
// Email Transporter (Gmail)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.log('Email Server Error:', error);
    } else {
        console.log('Email Server is ready to take our messages');
    }
});

// Newsletter Subscription
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    const sql = 'INSERT INTO subscribers (email) VALUES (?)';
    db.run(sql, [email], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Email already subscribed' });
            }
            return res.status(500).json({ error: err.message });
        }

        // Send Welcome Email
        if (transporter) {
            const mailOptions = {
                from: '"Tiffany Jordan Ministries" <info@tiffanyjordanministries.org>',
                to: email,
                subject: 'Welcome to Tiffany Jordan Ministries!',
                text: 'Thank you for subscribing to our newsletter. We are excited to have you with us! Stay tuned for updates.',
                html: `
                    <div style="font-family: Arial, sans-serif; color: #333;">
                        <h1 style="color: #D4AF37;">Welcome!</h1>
                        <p>Thank you for subscribing to our newsletter.</p>
                        <p>We are excited to have you with us! Stay tuned for updates on events, resources, and more.</p>
                        <br>
                        <p>Blessings,</p>
                        <p><strong>Tiffany Jordan Ministries Team</strong></p>
                    </div>
                `
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('Error sending email:', error);
                } else {
                    console.log('Message sent: %s', info.messageId);
                    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
                }
            });
        }

        res.json({ message: 'Successfully subscribed! A welcome email has been sent.', id: this.lastID });
    });
});

// Contact Form
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)';
    db.run(sql, [name, email, message], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Message sent successfully!', id: this.lastID });
    });
});

// Partner Inquiry
app.post('/api/partner', (req, res) => {
    const { name, email, phone } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const sql = 'INSERT INTO partners (name, email, phone) VALUES (?, ?, ?)';
    db.run(sql, [name, email, phone], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Partner inquiry received!', id: this.lastID });
    });
});

// Event Registration
app.post('/api/register', (req, res) => {
    const { name, email, phone, ticketType, event } = req.body;
    if (!name || !email || !event) {
        return res.status(400).json({ error: 'Name, email, and event are required' });
    }

    const sql = 'INSERT INTO registrations (name, email, phone, ticket_type, event_name) VALUES (?, ?, ?, ?, ?)';
    db.run(sql, [name, email, phone, ticketType, event], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Registration successful!', id: this.lastID });
    });
});

// Activate Breakthrough Endpoint
app.post('/api/activate', (req, res) => {
    const { name, email, area } = req.body;
    if (!name || !email || !area) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO activations (name, email, area) VALUES (?, ?, ?)';
    db.run(sql, [name, email, area], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Send Activation Email
        if (transporter) {
            const mailOptions = {
                from: '"Tiffany Jordan Ministries" <info@tiffanyjordanministries.org>',
                to: email,
                subject: 'Breakthrough Activation Received',
                text: `Dear ${name}, We have received your activation request for ${area}. We are standing in agreement with you!`,
                html: `
                    <div style="font-family: Arial, sans-serif; color: #333;">
                        <h1 style="color: #D4AF37;">Breakthrough Activation</h1>
                        <p>Dear ${name},</p>
                        <p>We have received your activation request for <strong>${area}</strong>.</p>
                        <p>We are standing in agreement with you for a mighty move of God in this area of your life.</p>
                        <br>
                        <p>Blessings,</p>
                        <p><strong>Tiffany Jordan Ministries Team</strong></p>
                    </div>
                `
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('Error sending email:', error);
                } else {
                    console.log('Activation Email sent: %s', info.messageId);
                    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
                }
            });
        }

        res.json({ message: 'Activation request received!', id: this.lastID });
    });
});

// Bookings Endpoint
app.post('/api/bookings', (req, res) => {
    const bookingData = req.body;
    // Basic validation
    if (!bookingData.contactFirstName || !bookingData.contactEmail) {
        return res.status(400).json({ error: 'Contact name and email are required' });
    }

    const sql = 'INSERT INTO bookings (contact_name, contact_email, organization, event_type, event_date, details) VALUES (?, ?, ?, ?, ?, ?)';
    const params = [
        `${bookingData.contactFirstName} ${bookingData.contactLastName}`,
        bookingData.contactEmail,
        bookingData.organizationName,
        bookingData.eventType,
        bookingData.eventDate,
        JSON.stringify(bookingData) // Store full details as JSON for simplicity
    ];

    db.run(sql, params, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Booking request received!', id: this.lastID });
    });
});

// Outreach Salvation Endpoint
app.post('/api/outreach', (req, res) => {
    const { firstName, lastName, email, phone, address1, cityState, zipCode } = req.body;
    if (!firstName || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const sql = 'INSERT INTO outreach_responses (name, email, phone, address) VALUES (?, ?, ?, ?)';
    const address = `${address1}, ${cityState} ${zipCode}`;
    db.run(sql, [`${firstName} ${lastName}`, email, phone, address], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Salvation response received!', id: this.lastID });
    });
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});

// Keep process alive hack (in case event loop drains)
setInterval(() => { }, 1000 * 60 * 60);

// Error Handling
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
