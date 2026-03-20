package com.example.portfolio.controller;

import com.example.portfolio.model.*;
import com.example.portfolio.repository.*;
import com.example.portfolio.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class ApiController {
    

    

    private final PortfolioConfigRepository configRepo;
    private final MessageRepository messageRepo;
    private final AdminUserRepository adminUserRepo;
    private final CVProfileRepository cvProfileRepo;
    private final EducationRepository educationRepo;
    private final ProjectRepository projectRepo;
    private final ExperienceRepository experienceRepo;
    private final SkillRepository skillRepo;
    private final LanguageRepository languageRepo;
    private final CertificateRepository certificateRepo;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public ApiController(PortfolioConfigRepository configRepo, MessageRepository messageRepo, AdminUserRepository adminUserRepo,
                         CVProfileRepository cvProfileRepo, EducationRepository educationRepo, ProjectRepository projectRepo,
                         ExperienceRepository experienceRepo, SkillRepository skillRepo, LanguageRepository languageRepo,
                         CertificateRepository certificateRepo, JwtUtil jwtUtil) {
        this.configRepo = configRepo;
        this.messageRepo = messageRepo;
        this.adminUserRepo = adminUserRepo;
        this.cvProfileRepo = cvProfileRepo;
        this.educationRepo = educationRepo;
        this.projectRepo = projectRepo;
        this.experienceRepo = experienceRepo;
        this.skillRepo = skillRepo;
        this.languageRepo = languageRepo;
        this.certificateRepo = certificateRepo;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // Config endpoints — singleton row with id=1
    @GetMapping("/config")
    public ResponseEntity<String> getConfig() {
        Optional<PortfolioConfig> opt = configRepo.findById(1L);
        if (opt.isPresent() && opt.get().getJsonContent() != null) {
            return ResponseEntity.ok(opt.get().getJsonContent());
        }
        return ResponseEntity.ok("null");
    }

    @PutMapping("/config")
    public ResponseEntity<Void> putConfig(@RequestBody String json) {
        PortfolioConfig cfg = configRepo.findById(1L).orElseGet(PortfolioConfig::new);
        cfg.setId(1L);
        cfg.setJsonContent(json);
        cfg.setUpdatedAt(Instant.now());
        configRepo.save(cfg);
        // Also sync certain admin config fields into the CVProfile singleton (id=1)
        try {
            ObjectMapper mapper = new ObjectMapper();
            Map<String, Object> parsed = mapper.readValue(json, Map.class);
            if (parsed != null && !parsed.isEmpty()) {
                CVProfile profile = cvProfileRepo.findById(1L).orElseGet(CVProfile::new);
                profile.setId(1L);
                // Map admin config keys to CVProfile fields when present
                if (parsed.containsKey("aboutText")) {
                    Object v = parsed.get("aboutText");
                    if (v != null) profile.setAboutMe(String.valueOf(v));
                }
                if (parsed.containsKey("phone")) {
                    Object v = parsed.get("phone");
                    if (v != null) profile.setPhone(String.valueOf(v));
                }
                if (parsed.containsKey("name")) {
                    Object v = parsed.get("name");
                    if (v != null) profile.setName(String.valueOf(v));
                }
                if (parsed.containsKey("role")) {
                    Object v = parsed.get("role");
                    if (v != null) profile.setField(String.valueOf(v));
                }
                if (parsed.containsKey("contact")) {
                    Object contactObj = parsed.get("contact");
                    if (contactObj instanceof Map) {
                        Map contactMap = (Map) contactObj;
                        Object email = contactMap.get("email");
                        Object location = contactMap.get("location");
                        if (email != null) profile.setEmail(String.valueOf(email));
                        if (location != null) profile.setLocation(String.valueOf(location));
                    }
                }
                profile.setUpdatedAt(Instant.now());
                cvProfileRepo.save(profile);
            }
        } catch (Exception ex) {
            // Don't fail the config save if sync fails; just log
            System.err.println("Failed to sync config to CVProfile: " + ex.getMessage());
        }
        return ResponseEntity.ok().build();
    }

    // Messages CRUD
    @GetMapping("/messages")
    public List<Message> getMessages() {
        return messageRepo.findAll();
    }

    @PostMapping("/messages")
    public Message postMessage(@RequestBody Message msg) {
        if (msg.getDate() == null) msg.setDate(Instant.now());
        return messageRepo.save(msg);
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        if (!messageRepo.existsById(id)) return ResponseEntity.notFound().build();
        messageRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/messages")
    public ResponseEntity<Void> clearMessages() {
        messageRepo.deleteAll();
        return ResponseEntity.ok().build();
    }

    // Admin Login Endpoint - Returns JWT Token
    @PostMapping("/admin/login")
    public ResponseEntity<Map<String, Object>> adminLogin(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        if (username == null || password == null || username.isEmpty() || password.isEmpty()) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Username and password are required");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<AdminUser> adminOpt = adminUserRepo.findByUsername(username);

        if (adminOpt.isEmpty()) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Invalid credentials");
            return ResponseEntity.status(401).body(response);
        }

        AdminUser admin = adminOpt.get();
        boolean passwordMatch = passwordEncoder.matches(password, admin.getPassword());

        if (!passwordMatch) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Invalid credentials");
            return ResponseEntity.status(401).body(response);
        }

        // ✅ Generate JWT token for the authenticated user
        String jwtToken = jwtUtil.generateToken(admin.getUsername());

        // ✅ Return success response with JWT token
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Login successful");
        response.put("username", admin.getUsername());
        response.put("role", admin.getRole());
        response.put("token", jwtToken);  // JWT Token for client to store
        return ResponseEntity.ok(response);
    }

    // ========== CV DATA ENDPOINTS ==========

    // CV Profile - Get Main Profile
    @GetMapping("/cv/profile")
    public ResponseEntity<?> getCVProfile() {
        if (cvProfileRepo.count() > 0) {
            return ResponseEntity.ok(cvProfileRepo.findAll().get(0));
        }
        return ResponseEntity.ok(new CVProfile());
    }

    // CV Profile - Create/Update
    @PostMapping("/cv/profile")
    public ResponseEntity<CVProfile> saveCVProfile(@RequestBody CVProfile profile) {
        profile.setUpdatedAt(Instant.now());
        // If no id provided, create new; otherwise update existing
        if (profile.getId() != null && cvProfileRepo.existsById(profile.getId())) {
            CVProfile existing = cvProfileRepo.findById(profile.getId()).orElseGet(CVProfile::new);
            if (profile.getName() != null) existing.setName(profile.getName());
            if (profile.getField() != null) existing.setField(profile.getField());
            if (profile.getAboutMe() != null) existing.setAboutMe(profile.getAboutMe());
            if (profile.getPhone() != null) existing.setPhone(profile.getPhone());
            if (profile.getEmail() != null) existing.setEmail(profile.getEmail());
            if (profile.getLocation() != null) existing.setLocation(profile.getLocation());
            if (profile.getLinkedinUrl() != null) existing.setLinkedinUrl(profile.getLinkedinUrl());
            if (profile.getGithubUrl() != null) existing.setGithubUrl(profile.getGithubUrl());
            if (profile.getTwitterUrl() != null) existing.setTwitterUrl(profile.getTwitterUrl());
            existing.setUpdatedAt(Instant.now());
            CVProfile saved = cvProfileRepo.save(existing);
            return ResponseEntity.ok(saved);
        } else {
            // Create new profile (always use first/only profile)
            CVProfile toSave = profile.getId() == null ? profile : profile;
            toSave.setId(1L); // singleton pattern
            toSave.setUpdatedAt(Instant.now());
            CVProfile saved = cvProfileRepo.save(toSave);
            return ResponseEntity.ok(saved);
        }
    }

    // Education - Get All
    @GetMapping("/cv/education")
    public List<Education> getAllEducation() {
        return educationRepo.findAll();
    }

    // Education - Create
  @PostMapping("/cv/education")
public ResponseEntity<Education> createEducation(@RequestBody Education education) {
    Education saved = educationRepo.save(education);  // ✅ Now works with "2023-2027"
    return ResponseEntity.ok(saved);
}

    // Education - Update
    @PutMapping("/cv/education/{id}")
    public ResponseEntity<Education> updateEducation(@PathVariable Long id, @RequestBody Education education) {
        Optional<Education> opt = educationRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Education existing = opt.get();
        if (education.getDegree() != null) existing.setDegree(education.getDegree());
        if (education.getInstitution() != null) existing.setInstitution(education.getInstitution());
        if (education.getStartYear() != null) existing.setStartYear(education.getStartYear());
        // if (education.getEndYear() != null) existing.setEndYear(education.getEndYear());
        if (education.getField() != null) existing.setField(education.getField());
        if (education.getDescription() != null) existing.setDescription(education.getDescription());
        return ResponseEntity.ok(educationRepo.save(existing));
    }

    // Education - Delete
    @DeleteMapping("/cv/education/{id}")
    public ResponseEntity<Void> deleteEducation(@PathVariable Long id) {
        if (!educationRepo.existsById(id)) return ResponseEntity.notFound().build();
        educationRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Experience - Get All
    @GetMapping("/cv/experience")
    public List<Experience> getAllExperience() {
        return experienceRepo.findAll();
    }

    // Experience - Create
    @PostMapping("/cv/experience")
    public ResponseEntity<Experience> createExperience(@RequestBody Experience experience) {
        // Remove endDate support server-side (backend no longer stores end dates)
        experience.setEndDate(null);
        Experience saved = experienceRepo.save(experience);
        return ResponseEntity.ok(saved);
    }

    // Experience - Update
    @PutMapping("/cv/experience/{id}")
    public ResponseEntity<Experience> updateExperience(@PathVariable Long id, @RequestBody Experience experience) {
        Optional<Experience> opt = experienceRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Experience existing = opt.get();
        if (experience.getJobTitle() != null) existing.setJobTitle(experience.getJobTitle());
        if (experience.getCompany() != null) existing.setCompany(experience.getCompany());
        if (experience.getStartDate() != null) existing.setStartDate(experience.getStartDate());
        // endDate handling removed intentionally
        if (experience.getDescription() != null) existing.setDescription(experience.getDescription());
        if (experience.getLocation() != null) existing.setLocation(experience.getLocation());
        return ResponseEntity.ok(experienceRepo.save(existing));
    }

    // Experience - Delete
    @DeleteMapping("/cv/experience/{id}")
    public ResponseEntity<Void> deleteExperience(@PathVariable Long id) {
        if (!experienceRepo.existsById(id)) return ResponseEntity.notFound().build();
        experienceRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Projects - Get All
    @GetMapping("/cv/projects")
    public List<Project> getAllProjects() {
        return projectRepo.findAll();
    }

    // Projects - Create
    @PostMapping("/cv/projects")
    public ResponseEntity<Project> createProject(@RequestBody Project project) {
        // Remove endDate support server-side (backend no longer stores end dates)
        project.setEndDate(null);
        Project saved = projectRepo.save(project);
        return ResponseEntity.ok(saved);
    }

    // Projects - Update
    @PutMapping("/cv/projects/{id}")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project project) {
        Optional<Project> opt = projectRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Project existing = opt.get();
        if (project.getName() != null) existing.setName(project.getName());
        if (project.getDescription() != null) existing.setDescription(project.getDescription());
        if (project.getStartDate() != null) existing.setStartDate(project.getStartDate());
        // endDate handling removed intentionally
        if (project.getProjectUrl() != null) existing.setProjectUrl(project.getProjectUrl());
        if (project.getGithubUrl() != null) existing.setGithubUrl(project.getGithubUrl());
        if (project.getTechnologies() != null) existing.setTechnologies(project.getTechnologies());
        return ResponseEntity.ok(projectRepo.save(existing));
    }

    // Projects - Delete
    @DeleteMapping("/cv/projects/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        if (!projectRepo.existsById(id)) return ResponseEntity.notFound().build();
        projectRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Skills - Get All
    @GetMapping("/cv/skills")
    public List<Skill> getAllSkills() {
        return skillRepo.findAll();
    }

    // Skills - Create
    @PostMapping("/cv/skills")
    public ResponseEntity<Skill> createSkill(@RequestBody Skill skill) {
        Skill saved = skillRepo.save(skill);
        return ResponseEntity.ok(saved);
    }

    // Skills - Update
    @PutMapping("/cv/skills/{id}")
    public ResponseEntity<Skill> updateSkill(@PathVariable Long id, @RequestBody Skill skill) {
        Optional<Skill> opt = skillRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Skill existing = opt.get();
        if (skill.getSkillName() != null) existing.setSkillName(skill.getSkillName());
        if (skill.getProficiency() != null) existing.setProficiency(skill.getProficiency());
        if (skill.getCategory() != null) existing.setCategory(skill.getCategory());
        if (skill.getDescription() != null) existing.setDescription(skill.getDescription());
        return ResponseEntity.ok(skillRepo.save(existing));
    }

    // Skills - Delete
    @DeleteMapping("/cv/skills/{id}")
    public ResponseEntity<Void> deleteSkill(@PathVariable Long id) {
        if (!skillRepo.existsById(id)) return ResponseEntity.notFound().build();
        skillRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Languages - Get All
    @GetMapping("/cv/languages")
    public List<Language> getAllLanguages() {
        return languageRepo.findAll();
    }

    // Languages - Create
    @PostMapping("/cv/languages")
    public ResponseEntity<Language> createLanguage(@RequestBody Language language) {
        Language saved = languageRepo.save(language);
        return ResponseEntity.ok(saved);
    }

    // Languages - Update
    @PutMapping("/cv/languages/{id}")
    public ResponseEntity<Language> updateLanguage(@PathVariable Long id, @RequestBody Language language) {
        Optional<Language> opt = languageRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Language existing = opt.get();
        if (language.getLanguageName() != null) existing.setLanguageName(language.getLanguageName());
        if (language.getProficiency() != null) existing.setProficiency(language.getProficiency());
        if (language.getDescription() != null) existing.setDescription(language.getDescription());
        return ResponseEntity.ok(languageRepo.save(existing));
    }

    // Languages - Delete
    @DeleteMapping("/cv/languages/{id}")
    public ResponseEntity<Void> deleteLanguage(@PathVariable Long id) {
        if (!languageRepo.existsById(id)) return ResponseEntity.notFound().build();
        languageRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Certificates - Get All
    @GetMapping("/cv/certificates")
    public List<Certificate> getAllCertificates() {
        return certificateRepo.findAll();
    }

    // Certificates - Create
    @PostMapping("/cv/certificates")
    public ResponseEntity<Certificate> createCertificate(@RequestBody Certificate certificate) {
        Certificate saved = certificateRepo.save(certificate);
        return ResponseEntity.ok(saved);
    }

    // Certificates - Update
    @PutMapping("/cv/certificates/{id}")
    public ResponseEntity<Certificate> updateCertificate(@PathVariable Long id, @RequestBody Certificate certificate) {
        Optional<Certificate> opt = certificateRepo.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();
        Certificate existing = opt.get();
        if (certificate.getCertificateName() != null) existing.setCertificateName(certificate.getCertificateName());
        if (certificate.getIssuingOrganization() != null) existing.setIssuingOrganization(certificate.getIssuingOrganization());
        if (certificate.getIssueDate() != null) existing.setIssueDate(certificate.getIssueDate());
        if (certificate.getExpiryDate() != null) existing.setExpiryDate(certificate.getExpiryDate());
        if (certificate.getCredentialUrl() != null) existing.setCredentialUrl(certificate.getCredentialUrl());
        if (certificate.getCredentialId() != null) existing.setCredentialId(certificate.getCredentialId());
        if (certificate.getDescription() != null) existing.setDescription(certificate.getDescription());
        if (certificate.getCertificateUrl() != null) existing.setCertificateUrl(certificate.getCertificateUrl());
        return ResponseEntity.ok(certificateRepo.save(existing));
    }

    // Certificates - Delete
    @DeleteMapping("/cv/certificates/{id}")
    public ResponseEntity<Void> deleteCertificate(@PathVariable Long id) {
        if (!certificateRepo.existsById(id)) return ResponseEntity.notFound().build();
        certificateRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Certificates - Upload Image
    @PostMapping("/cv/certificates/{id}/upload-image")
    public ResponseEntity<Map<String, String>> uploadCertificateImage(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        try {
            Optional<Certificate> opt = certificateRepo.findById(id);
            if (opt.isEmpty()) return ResponseEntity.notFound().build();

            Certificate cert = opt.get();
            // Store image as binary data (for backward compatibility)
            cert.setImageData(file.getBytes());
            cert.setImageFileName(file.getOriginalFilename());
            cert.setImageContentType(file.getContentType());
            // Also store the certificate URL for reference
            String certificateUrl = "/api/cv/certificates/" + id + "/image";
            cert.setCertificateUrl(certificateUrl);
            certificateRepo.save(cert);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Image uploaded successfully");
            response.put("id", id.toString());
            response.put("certificateUrl", certificateUrl);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to upload image: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Certificates - Get Image
    @GetMapping("/cv/certificates/{id}/image")
    public ResponseEntity<byte[]> getCertificateImage(@PathVariable Long id) {
        Optional<Certificate> opt = certificateRepo.findById(id);
        if (opt.isEmpty() || opt.get().getImageData() == null) {
            return ResponseEntity.notFound().build();
        }

        Certificate cert = opt.get();
        HttpHeaders headers = new HttpHeaders();
        
        String contentType = cert.getImageContentType();
        if (contentType == null || contentType.isEmpty()) {
            contentType = "image/jpeg";
        }
        
        try {
            headers.setContentType(MediaType.parseMediaType(contentType));
        } catch (Exception e) {
            headers.setContentType(MediaType.IMAGE_JPEG);
        }

        headers.setContentDispositionFormData("inline", cert.getImageFileName());
        return ResponseEntity.ok()
                .headers(headers)
                .body(cert.getImageData());
    }
}
