# hooman-site roadmap

Every step adds an API piece, connects it to the site, and proves one or more skills the job postings ask for. The postings are Amazon, Proofpoint, Citco, Ryan, Autodesk, the Associate role and Virtusa.

| # | Step | What visitors see | Skills it proves | Status |
|---|---|---|---|---|
| 1 | Setup, first endpoint, Docker | Name, role, links | Node/Express, React/Next.js, Docker | ✅ done |
| 2 | Database and project pages | Projects panel, a page per project with key features | SQL, schema design, migrations, REST | ✅ done |
| 3 | Tests and CI | A "tests passing" badge | Automated testing, CI/CD, Git, pull requests, Agile (GitHub Project board) | ✅ done |
| 4 | Contact form in ASP.NET Core | A contact form that saves to Postgres | C#/.NET, microservices, input validation | next |
| 5 | Admin login | Private page to edit projects and read messages | Security: JWT, bcrypt, roles, rate limiting | |
| 6 | "Ask about Hooman" AI chat | A chat that answers from your résumé and projects | Generative AI, LLM APIs | |
| 7 | Logging and status page | A public status page with uptime and response times | Production support, logs, metrics, debugging | |
| 8 | **Launch** | The site on your own domain with HTTPS | Cloud (Azure or AWS), production Docker, automatic deploys | |
| 9 | Live demos for every project | "Try it live", with a mock-up preview if the demo is down | Deployment, demo data, nightly resets | |
| 10 | Polish | "How I built this" page, résumé download, speed and SEO | Documentation, communication | |

## Live demo plan

| Project | Live demo | Fallback |
|---|---|---|
| 6ixxy | Stripe test mode with the shop's real branding removed | Artifact mock-up |
| Staff Builder | Demo employer login, data reset nightly | Artifact mock-up |
| Event Ticket System | Azure deploy switched back on, demo login | Artifact mock-up |
| Employee Manager | Runs from its Docker Compose setup | Artifact mock-up |
| CampusSpace | Needs its code or repo link first | Artifact mock-up |
