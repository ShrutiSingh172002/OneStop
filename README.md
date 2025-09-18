# OneStop Events - Full Stack Application

A complete event management website with functional contact form, email notifications, and PostgreSQL database.

## 🚀 Features

- **Responsive Frontend**: Modern React/Next.js website
- **Functional Contact Form**: Real form submissions with validation
- **Email Notifications**: Automatic emails to you and clients
- **PostgreSQL Database**: Reliable data storage
- **Admin Dashboard**: View and manage contact submissions

## 📁 Project Structure

```
event-management-website/
├── frontend/                 # Next.js React application
│   ├── app/
│   ├── components/
│   └── package.json
└── backend/                  # Node.js Express API
    ├── routes/
    ├── services/
    ├── database/
    └── package.json
```

## 🛠️ Setup Instructions

### 1. Frontend Setup (Already Done)
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Database Setup
1. **Install PostgreSQL** on your system
2. **Create Database**:
   ```sql
   CREATE DATABASE onestop_events;
   ```
3. **Update Environment Variables**:
   ```bash
   cp env.example .env
   ```
   Edit `.env` file with your credentials:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/onestop_events
   EMAIL_USER=shrutisin175@gmail.com
   EMAIL_PASS=your_gmail_app_password
   PORT=8000
   FRONTEND_URL=http://localhost:3000
   ```

#### Gmail Setup (for Email Notifications)
1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

#### Start Backend Server
```bash
npm run dev
```

### 3. Test the Application
1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:8000
3. **Health Check**: http://localhost:8000/api/health

## 📧 Email Features

### When someone submits the contact form:
1. **You receive** a detailed notification email with:
   - Client contact details
   - Event requirements
   - Submission timestamp
   - Action required reminder

2. **Client receives** an auto-reply with:
   - Thank you message
   - Next steps explanation
   - Your contact information
   - Professional branding

## 🗄️ Database Schema

### Contacts Table
```sql
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20) NOT NULL,
  event_type VARCHAR(100) NOT NULL,
  event_date DATE,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'new'
);
```

## 🔧 API Endpoints

### Contact Form
- **POST** `/api/contact/submit` - Submit contact form
- **GET** `/api/contact/all` - Get all contacts (admin)
- **PATCH** `/api/contact/:id/status` - Update contact status

### Health Check
- **GET** `/api/health` - Server status

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect your GitHub repository
2. Deploy from `frontend/` directory
3. Set environment variables if needed

### Backend (Railway/Heroku/DigitalOcean)
1. Connect your GitHub repository
2. Deploy from `backend/` directory
3. Set environment variables:
   - `DATABASE_URL` (PostgreSQL connection string)
   - `EMAIL_USER` (your Gmail)
   - `EMAIL_PASS` (Gmail app password)
   - `NODE_ENV=production`

### Database (Railway/Supabase/Neon)
1. Create PostgreSQL database
2. Get connection string
3. Update `DATABASE_URL` in backend environment

## 📱 Form Validation

### Frontend Validation
- Name: 2-100 characters
- Phone: Valid Indian mobile number
- Email: Valid email format (optional)
- Event Type: Required selection
- Message: Max 1000 characters

### Backend Validation
- Server-side validation with express-validator
- Database constraints
- Error handling and user feedback

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Configured for your domain
- **Input Validation**: Both frontend and backend
- **SQL Injection Protection**: Parameterized queries
- **Rate Limiting**: Built-in Express protection

## 📊 Admin Features

### View All Submissions
```bash
curl http://localhost:8000/api/contact/all
```

### Update Contact Status
```bash
curl -X PATCH http://localhost:8000/api/contact/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "contacted"}'
```

## 🎯 Next Steps

1. **Set up your Gmail app password**
2. **Create PostgreSQL database**
3. **Update environment variables**
4. **Test the contact form**
5. **Deploy to production**

## 📞 Support

If you need help with setup or deployment, the contact form is now fully functional and will send you notifications when clients submit inquiries!

---

**OneStop Events** - Everything under one roof! 🎉
