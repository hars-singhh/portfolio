# Portfolio Spring Boot Migration

This project is a migration of a static portfolio site into a Spring Boot application using an H2 database.

## Run locally
Requirements: Java 17, Maven

- Build and run:
  mvn spring-boot:run

- Open site:
  http://localhost:8080/

- Admin panel:
  http://localhost:8080/admin.html

- H2 Console:
  http://localhost:8080/h2-console
  JDBC URL: `jdbc:h2:mem:portfolio`  (username `sa`, empty password)

## Notes
- The backend stores one JSON config row (id=1) in the `portfolio_config` table. Use the Admin UI to edit and press **Save All** to persist to H2.
- You can import your existing browser `localStorage` config from the old site by opening the old page, ensuring `portfolioConfig` exists in localStorage, then visiting the Admin and clicking **Import Local**.
- Contact messages are saved to the database (`/api/messages`) and shown in Admin.

If you want me to also migrate images into `src/main/resources/static/image` (binary copy), tell me and I'll add them to the packaged resources.
