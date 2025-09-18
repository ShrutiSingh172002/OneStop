const express = require('express');
const { body, validationResult } = require('express-validator');
const { query } = require('../database/sqlite');
const { sendContactNotification, sendAutoReply } = require('../services/emailService');

const router = express.Router();

// Validation rules for contact form
const contactValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('phone')
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Please enter a valid 10-digit Indian mobile number'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please enter a valid email address'),
  body('eventType')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Event type is required'),
  body('eventDate')
    .optional()
    .isISO8601()
    .withMessage('Please enter a valid date'),
  body('message')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Message must not exceed 1000 characters')
];

// Submit contact form
router.post('/submit', contactValidation, async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Please check your input',
        errors: errors.array()
      });
    }

    const { name, email, phone, eventType, eventDate, message } = req.body;

    // Save to database
    const result = await query(
      `INSERT INTO contacts (name, email, phone, event_type, event_date, message) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email || null, phone, eventType, eventDate || null, message || null]
    );

    const contactId = result.rows[0].id;
    const contactData = {
      id: contactId,
      name,
      email,
      phone,
      event_type: eventType,
      event_date: eventDate,
      message,
      created_at: new Date().toISOString()
    };

    // Send emails (don't wait for them to complete)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      Promise.all([
        sendContactNotification(contactData),
        sendAutoReply(contactData)
      ]).catch(error => {
        console.error('Email sending failed:', error);
        // Don't fail the request if emails fail
      });
    } else {
      console.log('📧 Email not configured - skipping email notifications');
    }

    res.json({
      success: true,
      message: 'Thank you! We have received your inquiry and will contact you within 24 hours.',
      contactId: contactId
    });

  } catch (error) {
    console.error('Contact form submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.'
    });
  }
});

// Get all contacts (for admin purposes)
router.get('/all', async (req, res) => {
  try {
    const result = await query(
      `SELECT id, name, email, phone, event_type, event_date, message, 
              created_at, status 
       FROM contacts 
       ORDER BY created_at DESC`
    );

    res.json({
      success: true,
      contacts: result.rows
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts'
    });
  }
});

// Update contact status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'contacted', 'quoted', 'booked', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    await query(
      'UPDATE contacts SET status = ? WHERE id = ?',
      [status, id]
    );

    res.json({
      success: true,
      message: 'Status updated successfully'
    });
  } catch (error) {
    console.error('Error updating contact status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update status'
    });
  }
});

module.exports = router;
