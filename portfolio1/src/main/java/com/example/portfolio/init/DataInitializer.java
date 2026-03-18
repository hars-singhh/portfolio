package com.example.portfolio.init;

import com.example.portfolio.model.*;
import com.example.portfolio.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final PortfolioConfigRepository configRepo;
    private final AdminUserRepository adminUserRepo;
    private final CVProfileRepository cvProfileRepo;
    private final EducationRepository educationRepo;
    private final ProjectRepository projectRepo;
    private final ExperienceRepository experienceRepo;
    private final SkillRepository skillRepo;
    private final LanguageRepository languageRepo;
    private final CertificateRepository certificateRepo;

    public DataInitializer(PortfolioConfigRepository configRepo, AdminUserRepository adminUserRepo,
                           CVProfileRepository cvProfileRepo, EducationRepository educationRepo,
                           ProjectRepository projectRepo, ExperienceRepository experienceRepo,
                           SkillRepository skillRepo, LanguageRepository languageRepo,
                           CertificateRepository certificateRepo) {
        this.configRepo = configRepo;
        this.adminUserRepo = adminUserRepo;
        this.cvProfileRepo = cvProfileRepo;
        this.educationRepo = educationRepo;
        this.projectRepo = projectRepo;
        this.experienceRepo = experienceRepo;
        this.skillRepo = skillRepo;
        this.languageRepo = languageRepo;
        this.certificateRepo = certificateRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        // Initialize Portfolio Config
        if (configRepo.count() == 0) {
            PortfolioConfig cfg = new PortfolioConfig();
            cfg.setId(1L);
            String sample = "{\n" +
                    "  \"name\": \"Hars Singh\",\n" +
                    "  \"role\": \"Backend Developer\",\n" +
                    "  \"heroImage\": \"image/Portfolio_image.jpeg\",\n" +
                    "  \"aboutText\": \"Passionate Backend Developer from Kolkata, West Bengal.\",\n" +
                    "  \"skills\": [ { \"name\": \"Java / Spring Boot\", \"progress\": 95, \"icon\": \"⚙️\" } ],\n" +
                    "  \"projects\": [],\n" +
                    "  \"experience\": [],\n" +
                    "  \"education\": [],\n" +
                    "  \"languages\": [],\n" +
                    "  \"certificates\": [],\n" +
                    "  \"contact\": { \"email\": \"hars@example.com\", \"location\": \"Kolkata, West Bengal\" },\n" +
                    "  \"phone\": \"+91 9876543210\"\n" +
                    "}";
            cfg.setJsonContent(sample);
            configRepo.save(cfg);
            System.out.println("✅ Inserted initial sample config (id=1)");
        }

        // Initialize Admin User
        if (adminUserRepo.count() == 0) {
            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
            AdminUser admin = new AdminUser();
            admin.setUsername("admin");
            // Default password: admin123 (please change this in production)
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole("ADMIN");
            adminUserRepo.save(admin);
            System.out.println("✅ Inserted default admin user (username: admin, password: admin123)");
            System.out.println("⚠️  PLEASE CHANGE THE DEFAULT PASSWORD IN PRODUCTION!");
        }

        // Initialize CV Profile Data
        if (cvProfileRepo.count() == 0) {
            CVProfile profile = new CVProfile();
            profile.setId(1L);  // singleton pattern
            profile.setName("Hars Singh");
            profile.setField("Backend Developer");
            profile.setAboutMe("Passionate Backend Developer from Kolkata, West Bengal with expertise in Java, Spring Boot, and microservices architecture. Dedicated to building scalable and efficient backend solutions.");
            profile.setPhone("+91 9876543210");
            profile.setEmail("hars@example.com");
            profile.setLocation("Kolkata, West Bengal");
            profile.setLinkedinUrl("https://linkedin.com/in/hars-singh");
            profile.setGithubUrl("https://github.com/hars-singh");
            profile.setTwitterUrl("https://twitter.com/hars_singh");
            cvProfileRepo.save(profile);
            System.out.println("✅ Inserted CV Profile");
        }

        // Initialize Education Data
        if (educationRepo.count() == 0) {
Education edu1 = new Education("University Name", "Bachelor of Technology", "Computer Science", "2018-2022");            edu1.setDescription("Focused on software development and data structures");
            educationRepo.save(edu1);

            Education edu2 = new Education("Institute Name", "Diploma", "Information Technology", "2016-2018");
            edu2.setDescription("Foundation in IT and programming");
            educationRepo.save(edu2);
            System.out.println("✅ Inserted Education Data");
        }

        // Initialize Experience Data
        if (experienceRepo.count() == 0) {
            Experience exp1 = new Experience("Senior Backend Developer", "Tech Company ABC", "Jan 2023", "Present");
            exp1.setLocation("Kolkata, West Bengal");
            exp1.setDescription("Leading backend development team and architecting microservices");
            exp1.setResponsibilities("Design and develop REST APIs, Database optimization, Team mentoring");
            experienceRepo.save(exp1);

            Experience exp2 = new Experience("Backend Developer", "Tech Company XYZ", "Jun 2021", "Dec 2022");
            exp2.setLocation("Bangalore, Karnataka");
            exp2.setDescription("Developed and maintained backend services");
            exp2.setResponsibilities("API development, Bug fixes, Code review");
            experienceRepo.save(exp2);
            System.out.println("✅ Inserted Experience Data");
        }

        // Initialize Skills Data
        if (skillRepo.count() == 0) {
            skillRepo.save(new Skill("Java", 95, "Backend"));
            skillRepo.save(new Skill("Spring Boot", 92, "Backend"));
            skillRepo.save(new Skill("MySQL", 88, "Database"));
            skillRepo.save(new Skill("PostgreSQL", 85, "Database"));
            skillRepo.save(new Skill("REST API", 90, "Backend"));
            skillRepo.save(new Skill("Microservices", 85, "Backend"));
            skillRepo.save(new Skill("Docker", 80, "DevOps"));
            skillRepo.save(new Skill("Kubernetes", 75, "DevOps"));
            skillRepo.save(new Skill("JavaScript", 75, "Frontend"));
            skillRepo.save(new Skill("HTML/CSS", 80, "Frontend"));
            System.out.println("✅ Inserted Skills Data");
        }

        // Initialize Languages Data
        if (languageRepo.count() == 0) {
            languageRepo.save(new Language("English", "Fluent"));
            languageRepo.save(new Language("Hindi", "Fluent"));
            languageRepo.save(new Language("Bengali", "Fluent"));
            System.out.println("✅ Inserted Languages Data");
        }

        // Initialize Projects Data
        if (projectRepo.count() == 0) {
            Project proj1 = new Project("E-Commerce Platform", "Built a scalable e-commerce backend with microservices", "Jan 2023", "Mar 2023");
            proj1.setProjectUrl("https://example.com/project1");
            proj1.setGithubUrl("https://github.com/hars-singh/ecommerce");
            proj1.setTechnologies("Java, Spring Boot, MySQL, Docker");
            projectRepo.save(proj1);

            Project proj2 = new Project("Real-time Chat Application", "Developed a real-time messaging system using WebSockets", "Jul 2022", "Sep 2022");
            proj2.setProjectUrl("https://example.com/project2");
            proj2.setGithubUrl("https://github.com/hars-singh/chat-app");
            proj2.setTechnologies("Java, Spring WebSocket, PostgreSQL");
            projectRepo.save(proj2);
            System.out.println("✅ Inserted Projects Data");
        }

        // Initialize Certificates Data
        if (certificateRepo.count() == 0) {
            Certificate cert1 = new Certificate("AWS Certified Developer Associate", "Amazon Web Services", "Mar 2023");
            cert1.setCredentialUrl("https://aws.amazon.com/verify/");
            cert1.setCredentialId("AWS-123456");
            certificateRepo.save(cert1);

            Certificate cert2 = new Certificate("Oracle Certified Associate Java Programmer", "Oracle", "Jun 2022");
            cert2.setCredentialUrl("https://oracle.com/verify/");
            cert2.setCredentialId("ORACLE-789012");
            certificateRepo.save(cert2);
            System.out.println("✅ Inserted Certificates Data");
        }
    }
}
