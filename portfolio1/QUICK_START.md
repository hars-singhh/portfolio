# Quick Start Guide - Portfolio Application

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven 3.6+

### 1. Start the Application
```bash
cd c:\Users\HARS\OneDrive\Desktop\portfolio1
java -jar target/portfolio-0.0.1-SNAPSHOT.jar
```

Wait for this message:
```
✅ Inserted initial sample config (id=1)
✅ Inserted default admin user (username: admin, password: admin123)
Tomcat started on port 8080
```

### 2. Access Your Portfolio
- **Homepage**: http://localhost:8080
- **Admin Login**: http://localhost:8080/login.html
- **Admin Panel**: http://localhost:8080/admin.html (after login)

---

## 🔑 Default Login Credentials

```
Username: admin
Password: admin123
```

⚠️ **CHANGE THESE IN PRODUCTION!**

---

## 📱 Features Overview

### Hero Section (Homepage)
- **Skills Count**: Automatically counts skills from database
- **Projects Count**: Shows total projects
- **Clients Count**: Shows total clients
- **Download CV Button**: Generates PDF with all your data

### Admin Panel (After Login)
Manage:
- ✓ Hero section & profile image
- ✓ About text
- ✓ Skills (with progress %)
- ✓ Certificates
- ✓ Experience
- ✓ Projects
- ✓ Education
- ✓ Languages
- ✓ Contact information
- ✓ Social links
- ✓ Contact messages
- ✓ Legal pages

### CV Download
Includes:
- Name & Role
- Contact information
- All skills
- Languages
- Certificates
- Education
- Experience & Projects
- Professional PDF format

---

## 🔐 Security Features

1. **Login Protection**
   - Admin panel requires authentication
   - Username & password validation
   - BCrypt password encryption

2. **Session Management**
   - Auto-login with session storage
   - Logout functionality
   - Session timeout protection

3. **Error Handling**
   - Professional error messages
   - Invalid credentials feedback
   - Form validation

---

## 📊 Database Structure

### Tables Created:
1. **admin_users** - Admin credentials
2. **portfolio_config** - All portfolio data (JSON)
3. **message** - Contact form submissions

### Sample Config Structure:
```json
{
  "name": "Hars Singh",
  "role": "Backend Developer",
  "phone": "+91 9876543210",
  "contact": {
    "email": "hars@example.com",
    "location": "Kolkata, West Bengal"
  },
  "skills": [...],
  "certificates": [...],
  "education": [...],
  "languages": [...],
  "experience": [...],
  "projects": [...]
}
```

---

## 🎯 Common Tasks

### Change Admin Password

1. Go to H2 Console: http://localhost:8080/h2-console
2. Login to database
3. Find `admin_users` table
4. Update password field (must be BCrypt hashed)

Or restart application and manually update the database.

### Add Skills
1. Login to admin panel
2. Go to "Skills" section
3. Enter skill name, progress %, and icon
4. Click "Add Skill"
5. Click "Save All"

### Download CV
1. On homepage, click "Download CV" button
2. Wait for PDF to generate
3. File automatically downloads as `[YourName]_CV.pdf`

### Update Skills Count
- Skills count automatically updates when you add/remove skills
- No manual configuration needed

---

## ⚙️ Technical Stack

- **Backend**: Spring Boot 3.2.6, Java 17
- **Database**: H2 (in-memory)
- **Security**: Spring Security, BCrypt
- **Frontend**: HTML5, CSS3, JavaScript
- **PDF**: html2pdf.js library
- **Build**: Maven

---

## 🐛 Troubleshooting

### Port 8080 Already in Use
```bash
# Find process using port 8080 and kill it
# Then restart the application
```

### Cannot Login
- Verify username: `admin`
- Verify password: `admin123`
- Check browser console for errors (F12)
- Restart application

### Skills Count Not Updating
- Add a new skill in admin panel
- Click "Save All"
- Refresh homepage (Ctrl+R)

### CV Not Downloading
- Check browser console (F12) for errors
- Ensure html2pdf.js library is loaded
- Try different browser

### Admin Panel Showing Blank
- Clear browser cache (Ctrl+Shift+Delete)
- Clear sessionStorage (F12 > Application > Storage)
- Login again

---

## 📦 Rebuild Application

If you make changes to Java code:
```bash
cd c:\Users\HARS\OneDrive\Desktop\portfolio1
mvn clean package -DskipTests
java -jar target/portfolio-0.0.1-SNAPSHOT.jar
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Change default admin password
- [ ] Change database to MySQL (recommended)
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up environment variables
- [ ] Add email service for contact messages
- [ ] Enable logging
- [ ] Set up backup strategy
- [ ] Configure domain name
- [ ] Enable GZIP compression

---

## 📞 Support

For issues or questions:
1. Check browser console (F12)
2. Check application logs
3. Review IMPLEMENTATION_SUMMARY.md
4. Check Spring Boot documentation

---

## ✨ What's New

✅ Professional admin login system
✅ Dynamic skills counter
✅ Enhanced CV with certificates
✅ Complete database storage
✅ Professional error handling
✅ Beautiful login page
✅ Session management
✅ Secure password encryption

---

**Enjoy your enhanced portfolio! 🎉**

