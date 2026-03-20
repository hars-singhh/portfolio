# Quick Reference - Admin Panel Database Integration

## 🚀 Start Here

### 1. Build & Run
```bash
cd portfolio1
mvn clean package -DskipTests
java -jar target/portfolio-0.0.1-SNAPSHOT.jar
```

### 2. Access Admin Panel
```
URL: http://localhost:8080/admin.html
Login with admin credentials
```

---

## 📊 Database-Backed Sections

| Section | Endpoint | Auto-Save | Sync | Features |
|---------|----------|-----------|------|----------|
| Skills | `/api/cv/skills` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |
| Education | `/api/cv/education` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |
| Experience | `/api/cv/experience` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |
| Projects | `/api/cv/projects` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |
| Languages | `/api/cv/languages` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |
| Certificates | `/api/cv/certificates` | ✅ 1sec | ✅ 3sec | Create, Edit, Delete |

---

## 🎯 Common Tasks

### Add a New Item
1. Go to section
2. Fill form fields
3. Click "Add [Item]"
4. ✅ Saved to database
5. ✅ List updates

### Edit an Item
1. Click field to edit
2. Type new value
3. Wait 1 second
4. ✅ Auto-saves
5. ✅ Toast confirms

### Delete an Item
1. Click trash icon
2. ✅ Immediately removed
3. ✅ Toast confirms
4. ✅ Database updated

### View Changes from Other Admins
1. Keep admin panel open
2. Other admin makes changes
3. Within 3 seconds:
   - ✅ Toast appears
   - ✅ Your list updates
   - ✅ Shows latest data

---

## 🔧 API Reference

### Create
```bash
POST /api/cv/skills
POST /api/cv/education
POST /api/cv/experience
POST /api/cv/projects
POST /api/cv/languages
POST /api/cv/certificates

Content-Type: application/json
Body: { field: value }
```

### Read
```bash
GET /api/cv/skills
GET /api/cv/education
GET /api/cv/experience
GET /api/cv/projects
GET /api/cv/languages
GET /api/cv/certificates
```

### Update
```bash
PUT /api/cv/skills/{id}
PUT /api/cv/education/{id}
PUT /api/cv/experience/{id}
PUT /api/cv/projects/{id}
PUT /api/cv/languages/{id}
PUT /api/cv/certificates/{id}

Content-Type: application/json
Body: { field: newValue }
```

### Delete
```bash
DELETE /api/cv/skills/{id}
DELETE /api/cv/education/{id}
DELETE /api/cv/experience/{id}
DELETE /api/cv/projects/{id}
DELETE /api/cv/languages/{id}
DELETE /api/cv/certificates/{id}
```

---

## 📊 Data Models

### Skills
```json
{
  "skillName": "Java",
  "proficiency": 95,
  "category": "Backend",
  "description": "Expert level"
}
```

### Education
```json
{
  "degree": "B.Tech",
  "institution": "University",
  "startYear": 2020,
  "endYear": 2024
}
```

### Experience
```json
{
  "jobTitle": "Developer",
  "company": "Company Name",
  "startDate": "2024-01",
  "endDate": "Present",
  "description": "Job description"
}
```

### Projects
```json
{
  "name": "Project Name",
  "description": "Description",
  "startDate": "2024-01",
  "endDate": "2024-06",
  "technologies": "Tech stack"
}
```

### Languages
```json
{
  "languageName": "English",
  "proficiency": "Advanced"
}
```

### Certificates
```json
{
  "certificateName": "AWS Certified",
  "issuingOrganization": "Amazon",
  "issueDate": "2024-01"
}
```

---

## 🔄 How It Works

### Auto-Save Timeline
```
User Types → 0 sec
           → 1 sec: Auto-saves to DB
           → Toast confirmation
           → Data persisted
```

### Real-Time Sync Timeline
```
Admin 1 Makes Change → DB Updated
                    ↓
                3 seconds pass
                    ↓
Admin 2 Panel Polls → Detects Change
                   ↓
Admin 2 Panel Updates
                   ↓
Toast: "Database synced"
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Changes not saving | Wait 1 second, check console |
| Other admin's changes not showing | Wait 3 seconds, check network |
| Toast not appearing | Refresh page, check admin.js loaded |
| Delete not working | Check browser permissions, reload |
| Fields show wrong data | Click refresh or wait for sync |

---

## 💡 Tips & Tricks

1. **Keyboard Shortcut**: Use Tab to move between fields
2. **Rapid Editing**: Changes auto-save, no need for Save button
3. **Multi-Admin**: Work with other admins, auto-syncs
4. **Data Backup**: Export data regularly as JSON
5. **Network Issues**: App automatically retries on next sync

---

## 📌 Important Timings

- **Auto-Save Delay**: 1 second (after last keystroke)
- **Sync Interval**: 3 seconds (polling frequency)
- **Toast Duration**: 3.5 seconds (notification timeout)
- **Debounce**: Resets if user types during delay

---

## ✨ Features Included

✅ Automatic saving (no Save button needed)  
✅ Real-time multi-user sync  
✅ Toast notifications for all actions  
✅ Database persistence  
✅ Error handling & recovery  
✅ Change detection  
✅ Network resilience  
✅ Mobile responsive  

---

## 📚 Documentation Files

- `ADMIN_DATABASE_INTEGRATION.md` - Full documentation
- `ADMIN_INTEGRATION_SUMMARY.md` - Implementation details
- `ADMIN_PANEL_QUICK_REFERENCE.md` - This file

---

## 🎓 Examples

### Example 1: Add a Skill
```
Input: name="Docker", proficiency=85, category="DevOps"
POST /api/cv/skills
Response: 201 Created + skill object
UI: Toast "Skill created successfully"
     Skill appears in list
```

### Example 2: Edit a Skill
```
User edits proficiency: 85 → 90
1 second passes
PUT /api/cv/skills/5 with {proficiency: 90}
Response: 200 OK + updated skill
UI: Toast "Skill updated successfully"
    Other admins see change within 3 seconds
```

### Example 3: Delete a Skill
```
User clicks delete on skill ID 5
DELETE /api/cv/skills/5
Response: 200 OK
UI: Toast "Skill deleted successfully"
    Skill removed from list
    Database entry deleted
```

---

**Need Help?** Check the full documentation: `ADMIN_DATABASE_INTEGRATION.md`
