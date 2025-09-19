const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initDatabase, contactOperations } = require('./database');
const { validateContact, validatePagination } = require('./validation');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Error handling middleware
const handleAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Routes

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Contact Book API is running!',
    timestamp: new Date().toISOString()
  });
});

// GET /contacts - Get paginated contacts
app.get('/api/contacts', validatePagination, handleAsync(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await contactOperations.getContacts(page, limit);
    
    res.json({
      success: true,
      message: 'Contacts retrieved successfully',
      data: result.contacts,
      pagination: result.pagination
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving contacts',
      error: error.message
    });
  }
}));

// POST /contacts - Add new contact
app.post('/api/contacts', validateContact, handleAsync(async (req, res) => {
  try {
    const contact = await contactOperations.addContact(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Contact added successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error adding contact:', error);
    
    // Handle unique constraint errors (if email should be unique)
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({
        success: false,
        message: 'Contact with this information already exists',
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error adding contact',
      error: error.message
    });
  }
}));

// DELETE /contacts/:id - Delete contact
app.delete('/api/contacts/:id', handleAsync(async (req, res) => {
  try {
    const contactId = parseInt(req.params.id);
    
    if (!contactId || isNaN(contactId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid contact ID'
      });
    }

    // Check if contact exists
    const existingContact = await contactOperations.getContactById(contactId);
    if (!existingContact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    const result = await contactOperations.deleteContact(contactId);
    
    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully',
      data: { id: contactId }
    });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message
    });
  }
}));

// GET /contacts/:id - Get single contact (optional, for future use)
app.get('/api/contacts/:id', handleAsync(async (req, res) => {
  try {
    const contactId = parseInt(req.params.id);
    
    if (!contactId || isNaN(contactId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid contact ID'
      });
    }

    const contact = await contactOperations.getContactById(contactId);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      message: 'Contact retrieved successfully',
      data: contact
    });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving contact',
      error: error.message
    });
  }
}));

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    await initDatabase();
    
    app.listen(PORT, () => {
      console.log(`🚀 Contact Book API server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📞 API endpoints:`);
      console.log(`   GET    /api/contacts?page=1&limit=10`);
      console.log(`   POST   /api/contacts`);
      console.log(`   DELETE /api/contacts/:id`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n📴 Shutting down Contact Book API server...');
  process.exit(0);
});

startServer();
