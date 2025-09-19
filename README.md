# 📞 Contact Book Web App

A modern, full-stack contact book application built with React and Node.js, featuring a clean UI, responsive design, and comprehensive contact management functionality.

## ✨ Features

### 🔥 Core Functionality
- **Add Contact** - Form with comprehensive validation (name, email, phone)
- **View Contacts** - Responsive list/table with desktop and mobile layouts
- **Delete Contact** - Confirmation modal with safe deletion
- **Pagination** - Navigate through contacts with customizable page sizes

### 🎨 User Experience
- **Responsive Design** - Mobile-first approach using TailwindCSS
- **Loading States** - Spinners and skeleton screens
- **Toast Notifications** - Success/error messages
- **Form Validation** - Real-time validation with inline error messages
- **Confirmation Modals** - Safe deletion with user confirmation

### 🛠️ Technical Features
- **Real-time Updates** - Immediate UI updates without page refresh
- **Error Handling** - Comprehensive error states and recovery
- **API Integration** - RESTful API with proper status codes
- **Database Persistence** - SQLite database for data storage

## 🏗️ Tech Stack

### Frontend
- **React** 18.2+ with Hooks (useState, useEffect)
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** with Express.js
- **SQLite3** - File-based database
- **Joi** - Input validation
- **CORS** - Cross-origin resource sharing

## 📋 Requirements Met

✅ **Add Contact Form**
- Name, email, phone validation
- Email format validation
- Phone exactly 10 digits
- Inline error messages

✅ **View Contacts**
- Responsive table (desktop) and cards (mobile)
- Pagination with 5-10 items per page
- Previous/Next navigation

✅ **Delete Contact**
- Delete button on each contact
- Confirmation modal before deletion
- Immediate UI updates

✅ **User Experience**
- Loading spinners and skeletons
- Toast notifications
- Responsive design
- Clean minimal UI

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd contact-book-app
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### 🏃‍♂️ Running the Application

#### Option 1: Run Both Servers Separately (Recommended)

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   # or
   npm start
   ```
   Backend will run on http://localhost:5000

2. **Start the Frontend Server** (in a new terminal)
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on http://localhost:3000

#### Option 2: Manual Setup

1. **Backend**:
   ```bash
   cd backend
   npm install
   node server.js
   ```

2. **Frontend** (new terminal):
   ```bash
   cd frontend
   npm install
   npm run build  # for production
   # or
   npm start      # for development
   ```

### 📖 Usage

1. **Open your browser** to http://localhost:3000
2. **Add a contact** using the "Add Contact" button
3. **Fill in the form** with valid information:
   - Name: Required, up to 100 characters
   - Email: Valid email format required
   - Phone: Exactly 10 digits
4. **View your contacts** in the responsive list
5. **Delete contacts** using the trash icon (with confirmation)
6. **Navigate pages** using the pagination controls

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `GET` | `/contacts?page=1&limit=10` | Get paginated contacts |
| `POST` | `/contacts` | Create new contact |
| `DELETE` | `/contacts/:id` | Delete contact |

### API Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...},
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalContacts": 42,
    "limit": 10
  }
}
```

## 🗄️ Database Schema

```sql
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 📱 Responsive Design

- **Mobile First** - Optimized for mobile devices
- **Breakpoints**:
  - Mobile: < 768px (Card layout)
  - Desktop: ≥ 768px (Table layout)
- **Touch Friendly** - Appropriate tap targets
- **Flexible Grid** - Adapts to screen sizes

## 🔧 Project Structure

```
contact-book-app/
├── backend/
│   ├── server.js          # Express server
│   ├── database.js        # SQLite operations
│   ├── validation.js      # Joi validation schemas
│   ├── package.json       # Backend dependencies
│   └── contacts.db        # SQLite database (auto-created)
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   ├── App.js         # Main application component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # TailwindCSS styles
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## 🔄 Development Workflow

### Adding New Features

1. **Backend Changes**:
   - Add endpoint in `server.js`
   - Update validation in `validation.js`
   - Modify database operations in `database.js`

2. **Frontend Changes**:
   - Update API service in `services/api.js`
   - Create/modify components in `components/`
   - Update main app logic in `App.js`

### Testing the API

```bash
# Health check
curl http://localhost:5000/api/health

# Get contacts
curl http://localhost:5000/api/contacts

# Add contact
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"1234567890"}'

# Delete contact
curl -X DELETE http://localhost:5000/api/contacts/1
```

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change ports in backend `server.js` (line 8) or frontend package.json
   - Kill existing processes: `npx kill-port 3000 5000`

2. **Database Issues**
   - Delete `contacts.db` to reset database
   - Check file permissions in backend directory

3. **CORS Issues**
   - Ensure backend CORS is properly configured
   - Check API URLs in frontend `services/api.js`

4. **Build Issues**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Development Tips

- Use browser DevTools Network tab to debug API calls
- Check console for error messages
- Use React DevTools for component debugging
- Monitor backend logs for API issues

## 🎯 Future Enhancements

- **Search & Filter** - Find contacts quickly
- **Contact Categories** - Organize contacts by groups
- **Import/Export** - CSV/JSON data management
- **Contact Photos** - Profile picture uploads
- **Authentication** - User accounts and security
- **Contact Sharing** - Share contact information

## 📄 License

This project is created for educational purposes as part of an assignment.

---

**Built with ❤️ using React, Node.js, and modern web technologies**
