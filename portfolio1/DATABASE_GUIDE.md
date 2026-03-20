# Quick Reference Guide - Database-Driven Portfolio

## What Changed?

Your portfolio **now gets all data from the database** instead of hardcoded JSON.

### Before ❌
```
Static JSON config in localStorage
    ↓
script.js reads from config
    ↓
Shows same data every time
```

### After ✅
```
Database (H2)
    ↓
API endpoints (/api/cv/*)
    ↓
script.js fetches live data
    ↓
Always shows current data from database
```

## Where is the Data?

All CV data is stored in these database tables:
- `cv_profiles` - Your name, field, about me, contact info
- `education` - Schools and degrees
- `experience` - Jobs and positions
- `projects` - Portfolio projects
- `skills` - Technical skills with proficiency
- `languages` - Languages you speak
- `certificates` - Certificates earned

**Database location:** `./data/portfolio.mv.db` (H2 file database)

## How the Portfolio Displays Data Now

### 1. Hero Section
```
Displays: Your name + field
Gets data from: /api/cv/profile
```

### 2. About Me
```
Displays: Your bio/about text
Gets data from: /api/cv/profile → aboutMe field
```

### 3. Skills
```
Displays: All skills with proficiency %
Gets data from: /api/cv/skills
```

### 4. Education
```
Displays: Degrees, institutions, years
Gets data from: /api/cv/education
```

### 5. Languages
```
Displays: Languages with proficiency level
Gets data from: /api/cv/languages
```

### 6. Experience
```
Displays: Job titles, companies, dates, responsibilities
Gets data from: /api/cv/experience
```

### 7. Projects
```
Displays: Project names, descriptions, technologies, links
Gets data from: /api/cv/projects
```

### 8. Certificates
```
Displays: Certificate names, organization, dates
Gets data from: /api/cv/certificates
```

### 9. Contact
```
Displays: Email, phone, LinkedIn, GitHub, location
Gets data from: /api/cv/profile
```

## How to Update Your Data

### Option 1: Use the API (Direct)

**Add a new skill:**
```bash
curl -X POST http://localhost:8081/api/cv/skills \
  -H "Content-Type: application/json" \
  -d '{
    "skillName": "Python",
    "proficiency": 85,
    "category": "Backend"
  }'
```

**Update your profile:**
```bash
curl -X POST http://localhost:8081/api/cv/profile \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "name": "Hars Singh",
    "field": "Senior Backend Developer",
    "aboutMe": "Updated bio here...",
    "phone": "+91 9876543210",
    "email": "new.email@example.com"
  }'
```

**Add a new project:**
```bash
curl -X POST http://localhost:8081/api/cv/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Project",
    "description": "Project description",
    "startDate": "Jan 2024",
    "endDate": "Mar 2024",
    "technologies": "Java, Spring Boot",
    "projectUrl": "https://github.com/hars-singh/project"
  }'
```

### Option 2: Create an Admin Interface (UI)

You can create a simple admin dashboard that uses the API endpoints.

## API Endpoints Reference

| Method | Endpoint | Action |
|--------|----------|--------|
| GET | `/api/cv/profile` | Get your main profile |
| POST | `/api/cv/profile` | Update your profile |
| GET | `/api/cv/education` | Get all education records |
| POST | `/api/cv/education` | Add new education |
| DELETE | `/api/cv/education/{id}` | Delete education |
| GET | `/api/cv/experience` | Get all experience |
| POST | `/api/cv/experience` | Add new experience |
| DELETE | `/api/cv/experience/{id}` | Delete experience |
| GET | `/api/cv/projects` | Get all projects |
| POST | `/api/cv/projects` | Add new project |
| DELETE | `/api/cv/projects/{id}` | Delete project |
| GET | `/api/cv/skills` | Get all skills |
| POST | `/api/cv/skills` | Add new skill |
| DELETE | `/api/cv/skills/{id}` | Delete skill |
| GET | `/api/cv/languages` | Get all languages |
| POST | `/api/cv/languages` | Add new language |
| DELETE | `/api/cv/languages/{id}` | Delete language |
| GET | `/api/cv/certificates` | Get all certificates |
| POST | `/api/cv/certificates` | Add new certificate |
| DELETE | `/api/cv/certificates/{id}` | Delete certificate |

## Running the Application

```bash
# Build
mvn clean package -DskipTests

# Run
java -jar target/portfolio-0.0.1-SNAPSHOT.jar

# Access
http://localhost:8081
```

## Sample Data Included

When you first run the app, it auto-loads sample data:

**Profile:**
- Name: Hars Singh
- Field: Backend Developer
- About: Passionate Backend Developer bio...

**Education (2 records):**
- Bachelor of Technology in Computer Science
- Diploma in Information Technology

**Experience (2 records):**
- Senior Backend Developer at Tech Company ABC
- Backend Developer at Tech Company XYZ

**Skills (10 records):**
- Java (95%), Spring Boot (92%), MySQL (88%), etc.

**Languages (3 records):**
- English (Fluent), Hindi (Fluent), Bengali (Fluent)

**Projects (2 records):**
- E-Commerce Platform
- Real-time Chat Application

**Certificates (2 records):**
- AWS Certified Developer Associate
- Oracle Certified Associate Java Programmer

## Important Notes

1. **Database file**: `./data/portfolio.mv.db` - Don't delete this! Your data is stored here.

2. **Port**: Application runs on `http://localhost:8081` (changed from 8080 to avoid conflicts)

3. **First Run**: Sample data is only loaded on the very first run. After that, your data persists.

4. **PDF Download**: The "Download CV" button now includes ALL database data automatically.

5. **No More Manual JSON**: You don't need to edit config JSON anymore. Just use the API!

## Frontend Changes (What You See)

✅ Hero shows your actual name from database
✅ Skills show real proficiency percentages
✅ Education shows actual institution names and years
✅ Experience shows real job titles and companies
✅ All links work and are from database
✅ PDF includes all database data

## Next Steps

1. **Replace sample data** - Use API to update your real information
2. **Create admin UI** - Build a simple form interface for easier updates
3. **Add more projects** - Use the /api/cv/projects endpoint
4. **Upload certificates** - Add certificate images if needed
5. **Export/Backup** - Database can be backed up easily

## Troubleshooting

**Q: I don't see my updated data on the site?**
A: Refresh the page. The frontend fetches data each time you load the page.

**Q: Can I access the database directly?**
A: Yes! H2 console: `http://localhost:8081/h2-console`

**Q: How do I reset sample data?**
A: Delete the `./data/portfolio.mv.db` file and restart the app.

**Q: Can I use a different database?**
A: Yes! Change the datasource settings in `application.properties`.

---

## Key Takeaway

**Your portfolio is now dynamic!** 🎉

- All data lives in a database
- Frontend fetches data via REST API
- You can update data without touching code
- PDF download includes all database data
- No more hardcoded values

Enjoy your new database-driven portfolio! 🚀
