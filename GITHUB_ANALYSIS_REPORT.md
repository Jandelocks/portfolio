# GitHub Repository Analysis — Jandel L. Escalera (Backend / .NET)

Analysis date: 2026-12-17. Read-only: every repo was cloned into a temp folder; nothing was modified or pushed.
Nothing here is invented. Every number comes from `git` history or file listings and is marked "≈" where it is a count of commits/attributes rather than a measurement of effort.

---

## 0. Read this first (honesty and safety flags)

1. **Commit counts are not effort or ownership.** In team repos, "my share" below = my commits ÷ all commits (merges included). It shows involvement, not who wrote what.
2. **AI assistance is visible in the history and the portfolio must be honest about it.**
   - `QueueSystem`: `CLAUDE.md` is a "master development prompt" telling an AI agent to work autonomously; 21 of 23 commits carry an AI co-author trailer.
   - `SaveTrack`: 21 of 156 commits carry AI trailers (all from 2026‑11‑20 and 2026‑12‑07…12‑11: UI redesign, MAUI mobile, Google sign-in, release build).
   - `MyBelAirAlpha` (company): 53 of my 114 commits carry AI trailers. `Cybertron`: 1.
   - All other repos: 0 AI trailers in my commits. **A missing trailer does not prove no AI was used**, and several company repos contain `CLAUDE.md`/`AGENTS.md`/`.claude/`, so the team uses AI tooling.
   - → Needs your answer (see §9) on how to describe QueueSystem and the late SaveTrack work.
3. **Secrets / confidential data found in repos (values NOT read or reproduced here):**
   - Config files (`appsettings*.json`, `config/database.php`) are tracked in most personal repos; a pattern check flagged password-/key-like entries in SaveTrack, QueueSystem (Development file), LoanManagement, IMS, CRUD, ITDCOJTManagement. I did not open them, so I can't say if they're placeholders. SaveTrack history also shows an earlier commit "move credentials out of tracked appsettings" → **rotate anything that was ever real.**
   - `LoanManagement` (private) tracks two SQL `.bak` database backups and uploaded files; `Elifesuremimaropa` (private) tracks a full `.sql` dump; `IMS` history contains uploaded user images. Possible real client/personal data → keep out of the portfolio, consider history cleanup.
   - The ~45 company repos are employer/client work (government/LGU, retail, HR). **Check with ITDC before naming clients, showing screenshots, or linking.** The existing portfolio already names some (Roxas, NovaOpsEcho, LGUCore/LGUConnect, Elifesure, LoanTayo, City Kiosk, Aris Pinamalayan, SBC).

---

## 1. Repository overview

### 1.1 Accounts and access
| Source | Repos | Notes |
|---|---|---|
| `Jandelocks` (personal, 17 repos) | 17 (6 private) | No orgs. Commit identities seen: Jandelocks, EscaleraJandel123, JanDev, Jandel, JandelITDC, JandelIsPogi, JandelEscalera (assumed all you — confirm, §9) |
| `JandelITDC` (own) | 5 private | DBbackup, Transcribe, SnapAlarm, IMS (copy), Maui |
| `JandelITDC` collaborator | ~45 repos | Mostly owned by `IKDelaCruz` (company lead account) plus a few teammates |
| Collaborator via Jandelocks | 2 | ITDCOJTManagement (teammate's; my 6 commits = DB/deploy config), ITDCS (university group project, 2025‑02) |

### 1.2 Personal repos (Jandelocks / JandelITDC)
| Repo | Period | Commits (mine) | Stack | Verdict |
|---|---|---|---|---|
| **SaveTrack** (private) | 2026‑05 → 12 | 156 (all mine; 21 AI-trailer) | ASP.NET Core 10 MVC + REST API, EF Core 10, SQL Server, MAUI Android | **Flagship** |
| **QueueSystem** (private) | 2026‑12‑11→12 | 23 (21 AI-trailer) | .NET 10, API + MVC, SignalR, EF Core, SQL Server | Strong architecture, AI-driven build |
| **LoanManagement** (private) | 2025‑05 → 2026‑02 | 50 (~all mine, no AI marks) | ASP.NET Core MVC .NET 9, EF Core, SQL Server | Good, human-authored |
| **IMS** (public + private copy) | 2025‑03 → 10 | 24 (all mine) | ASP.NET Core MVC .NET 9, SignalR | Good, human-authored |
| **Elifesuremimaropa** (private) | 2024‑08 → 2025‑03 | 1,040 (≈1,038 mine) | PHP CodeIgniter 4, MySQL | Biggest personal repo; pre-.NET era |
| **DBbackup** (private) | 2026‑07 → 09 | 4 | .NET 10 console, DI services | Small utility |
| Transcribe (private) | 2025‑08/10 | 8 | ASP.NET Core MVC, ffmpeg, EF | Small experiment |
| portfolio (public) | 2025‑09 → 2026‑12 | 30 | static HTML/CSS/JS | Existing site |
| PNBAllianz, jewelry, Laboratory3, Product, music, LaValidation, LavaLust4Crud, capstoneErecruit | 2023‑09 → 2024‑06 | 2–51 each | PHP (CodeIgniter 3/4, LavaLust) | Student-era; early versions of Elifesure |
| CRUD, JanDevMacro, SnapAlarm, Maui, About_Me, ITDCS | — | 1–12 | template / experiments | Not portfolio material |

### 1.3 Company repos where you contributed (JandelITDC / Jandelocks identities, ≈ share of commits)
Only repos with ≥10 commits shown. Periods are the span of *your* commits.

| Repo (codename) | Domain (from code/commits) | Mine / total | Your span | Stack signals |
|---|---|---|---|---|
| **HRIS** | HR, attendance/DTR, payroll, government contributions, reports, notifications, mobile | 250 / 1,935 (≈13%) | 2026‑06 → 10 | ASP.NET Core, EF Core, 217 migrations files, ~290 test files, MAUI mobile, ticket IDs (HRIS‑nnn) |
| **Numera** | Accounting/AR: invoices, receipts, claims, voiding, VAT reports | 188 / 2,018 (≈9%) | 2026‑01 → 05 | ASP.NET Core MVC Areas, EF Core, ~364 test files |
| **POS_Resto** | POS: table sessions, payments, BIR invoices, Z-reading, inventory, manager/OTP approvals | 175 / 747 (≈23%) | 2026‑05 → 09 | ASP.NET Core MVC, orchestrators, ~519 test files |
| **KioskNeo** | Tourism/LGU kiosk + admin CMS | 140 / 521 (≈27%) | 2025‑07 → 2026‑07 | ASP.NET Core MVC Areas, AWS S3, SMTP, DB backup/restore UI |
| **MyBelAirAlpha / MyBelAir** | Barangay/citizen platform: web + MAUI + requests/documents | 135/647 (≈21%) and 80/881 | 2026‑09 → 12 | .NET web + MAUI, ~1,014 test files; ticket IDs ALPHA‑nnn |
| **PKPOS** | Billiard/venue POS with promos, sessions, VAT | 105 / 858 (≈12%) | 2025‑05 → 2026‑06 | 5-project layered solution (Business/DAL/Domain/Contracts/Web) |
| **Cybertron** (ALERT Pinamalayan) | Citizen incident reporting, responder dispatch, sirens, OTP | 75 / 1,333 | 2025‑05 → 2026‑12 | .NET web + MAUI + Windows tray app |
| **TFS** (FAMS) | Fixed-asset management: reports, CSV export, audit logging, deployment emails | 66 / 1,273 | 2026‑04 | Clean layering (Application/Infrastructure/Web) |
| **ROXAS-WEBSITE-CORE / PROJECT-WEB** | Municipal website CMS, S3 documents, procurement, user permissions | 55/650, 30/318 | 2025‑09 → 2026‑03 | ASP.NET Core MVC |
| **AryaCore** | Admin core: audit log, pagination, password management | 52 / 295 (≈18%) | 2025‑07 → 09 | MVC, ViewModels/DTOs |
| **Autobots** | MAUI citizen + responder apps (Firebase, permissions, iOS) | 50 / 192 | 2025‑05 → 2026‑09 | .NET MAUI |
| **BIMS** | Barangay information system (blotter, residents, ordinances, KP cases) | 47 / 440 | 2026‑08 | MVC, repository/service |
| PentosBeta, Lakbay2025Alpha, LGUConnect, NovaOpsEcho, BSS, Travel, baidis, ROXAS… | smaller involvement (10–32 commits each) | — | — | NovaOpsEcho: SMS broadcast + Hangfire; Lakbay: global search, tourism API; BSS: insurance-style plans/guarantee letters |

Repos with 0 of your commits (no evidence): GOV-AMS, ERMS, barangay-belair, chg-dashboard, CHG-NEO, UniGig, ClinicPatientRecordSystem, IoTGateway, SkillBridge, EventRegistration, Sales&Invoicing, TapoSwitch (2), etc.

---

## 2. Project descriptions (evidence-based, top candidates)

### SaveTrack — personal finance platform (personal, flagship)
- **What:** Goal-based savings wallets, expenses/budgets, income allocation, debts with principal/interest split, recurring bills with reminders, wallet reconciliation, net worth, reports (PDF/Excel/CSV), admin tools (users, audit logs, DB backup/restore), PWA, dark mode; plus a REST API and a .NET MAUI Android app.
- **Architecture (README + ARCHITECTURE.md + code):** Controllers → Services → Repositories → EF Core; `ServiceResult` pattern; `IUnitOfWork.ExecuteInTransactionAsync` with execution strategy; read models for reports; soft delete + audit stamping + `SystemLog`; schema-per-module SQL Server (identity, saving, expense, income, debt, recurring, audit); `Contracts` project shared by API and mobile.
- **Backend/API:** `Areas/Mobile` versioned API (`/api/v1`), JWT access tokens + rotating refresh tokens stored as SHA‑256 hashes, Google ID-token validation with single-use nonce store, ETag/If-None-Match sync tokens, **idempotent writes** via a unique (UserId, ClientId) request ledger (`MobileClientRequests`), feature "capabilities" endpoint with module attribute/filter.
- **Security:** global antiforgery with explicit exemption for bearer API, fixed-window rate limiter on sign-in (5/min), Identity lockout, Google OAuth, DataProtection keys persisted in DB, upload validation (extension, content-type, file signature, size limit, path-traversal protection, files outside web root served via authorized endpoint), PII-safe auth logging (tested).
- **Background work:** `RecurringPaymentBackgroundService` (hourly, idempotent reminder records).
- **Mobile:** MAUI with MVVM, SQLite local store, outbox + `SyncService`, biometric lock, offline token retry, release signing/ABI size work (APK 67→40 MB per commit message).
- **Quality:** ≈199 xUnit tests (`[Fact]/[Theory]` attributes) across web, services, mobile API, mobile core; `TreatWarningsAsErrors`; documented architecture review with tagged findings (C‑1, C‑2, M‑1…M‑8) and the fixes (e.g. repositories made stage-only/commit via UoW, AsNoTracking on reads, cancellation tokens through controllers, aggregation moved out of controllers).
- **Not shown:** CI/CD, Docker, cloud deployment (no workflows/Dockerfile in repo).

### QueueSystem — multi-tenant configurable queue engine (personal)
- ≈10k lines non-migration C# across API, Web (MVC Areas: Admin, Counter, Display, Kiosk), BLL, DAL, Contracts, plus tests; ≈190 test attributes.
- Multi-tenant row-level filters (SuperAdmin/OrgAdmin/Staff/Device scopes), soft delete + audit interceptors, JWT + device-token auth, SignalR hub, rate limiting, problem-details middleware, idempotent ticket issuance (DB-enforced key), per-site/period ticket sequences, optimistic concurrency (`RowVersion`), **concurrency-safe "call next"** using `UPDLOCK, READPAST, ROWLOCK` in a two-phase claim, strategy pattern for step/lane selection (oldest-first, round-robin, priority-weighted), reports with CSV export, idempotent seeders, configurable labels/templates.
- Tests prove concurrent callers never get the same ticket and issuance yields unique contiguous numbers (SQL Server integration tests).
- **Caveat:** built via an AI-agent master prompt (see §0). Strong for "architecture I directed and can explain", weaker for "I hand-wrote this".

### LoanManagement — loan/lending back office (personal, private)
- ASP.NET Core MVC (.NET 9), EF Core, controllers/services/repositories (7 each), view models. Loans by type (incl. day-based loans with validation), payments, client details, OPS-cost tracking, dashboard with period filters, user logs, role-based access (Admin/Editor), BCrypt password hashing, SMTP email notifications, file uploads, SignalR notification hub, `BackgroundService` that marks overdue loans, PDF generation, Manila-time handling. Commit history 2025‑05 → 2026‑02. No automated tests.
- Already shown on portfolio as "LoanTayo" (confirm real-client status).

### IMS — incident management system (personal)
- ASP.NET Core MVC (.NET 9): roles (admin/moderator/user), BCrypt + reCAPTCHA login, session service + user-validation middleware, SignalR hubs (incident, notifications), departments/categories, comments, attachments, updates, charts, reports (iTextSharp PDF), activity logs, seeders. Oct 2025 refactor commit. No tests.

### Elifesuremimaropa — insurance agency platform (PHP CI4, private)
- ~1,040 commits (Aug 2024 → Mar 2025): roles (Admin/Agent/Client/Applicant) with filters, SMS via Semaphore (2 commits from a teammate), maps, charts, reports, files/signatures, scheduling, notifications, plans, feedback, security-headers filter. ≈10.6k LoC app PHP + ≈25.9k LoC views. Most commits are small web-UI edits. 1 migration, SQL dump tracked, few tests. Evolved from PNBAllianz. **Not .NET**; use as "full-stack delivery before moving to .NET", not as a backend showcase.

### Company projects (team work; your individual areas)
- **HRIS** — your commits concentrate in `Services/Implementations` (148 file-touches), `Tests/Services` (94), DTOs, EF configurations, repositories. Top files: `AttendanceService` (28 of 140 commits), `PayrollService` (27 of 216), `OvertimeService` (14 of 74). Commit subjects show: payroll fixes for Monthly/Daily bases, configurable overtime multipliers table (`OvertimeRates`), statutory deduction corrections, SSS R5 report with generation history, annual salary summary report, overnight flexible shifts in DTR, **notification outbox + mobile/web push registration** (HRIS‑568/569).
- **Numera** — Admin controllers (133 touches), AR services (`SalesInvoiceService` 23 of 114; `RatBiteByClaimService` 23 of 42), claims approval workflow, payment history with **voiding/`ReverseAsync`**, reuse of invoice numbers for voided invoices, VAT/tax-code reports, Razor email templating + notifications, `[Permission]` checks on controller actions, document handler.
- **POS_Resto / PKPOS** — table-session service (13/67 commits), payments controller & `PaymentProcessingOrchestrator`, **manager approval gate with SMS-OTP/PIN flows** (discount removal, manual cash in/out, BIR invoice adjustments), custom order numbers, Z-reading fix (cross-shift double counting, phantom cash variance), BIR service layer & reprint history, inventory substitution/negative inventory, P&L dashboard, 58 mm receipt layout, promo pricing.
- **KioskNeo** — Admin CMS controllers, `KioskDbContext`, `Program.cs` configuration, modular DB seeding, dynamic navigation management, AWS S3 media, forgot/reset password via SMTP, DB backup & restore UI, roles & permissions.
- **MyBelAirAlpha/MyBelAir** — staff module switch (VAWC → seven modules), issued-document download/validate/revoke, request-queue ordering fix, document/pet-tag validity, red-flag audit fixes (Critical/High findings), many tests added (ALPHA‑nnn). 53/114 of your commits here have AI trailers.
- **Cybertron / Autobots** — citizen reporting, dynamic siren selection, OTP & report-endpoint hardening, MAUI responder/citizen apps, Firebase/permissions, iOS privacy permission fix.
- **TFS (FAMS)** — `ReportService`, CSV export, structured field-level audit logging, deployment email notifications.
- **ROXAS/AryaCore** — CMS controllers/services, S3 document upload, user-permission system, audit-log pagination/date filter, password management.

---

## 3. Technology stack (only what the code/commits show)

| Area | Evidence | Strength |
|---|---|---|
| C# / .NET 8–10 | 20+ repos, 2025‑2026 | **Strong** |
| ASP.NET Core MVC (Areas, Razor, Identity) | SaveTrack, Numera, POS, KioskNeo, HRIS, IMS, Loan | **Strong** |
| REST API / versioned API, JWT + refresh rotation, device tokens | SaveTrack, QueueSystem, Cybertron | Solid (personal repos) |
| EF Core (Code First, Fluent config, migrations, interceptors, query filters, concurrency tokens, filtered unique index) | SaveTrack, QueueSystem, all company repos | **Strong** |
| SQL Server | all .NET repos | Strong; raw locking hints in QueueSystem |
| Layered architecture, Repository + Service + UoW, ServiceResult, DTO/ViewModel mapping | SaveTrack, QueueSystem, HRIS, Numera, PKPOS | **Strong** |
| Authentication/Authorization | Identity, roles, permission attributes, Google OAuth, OTP/PIN approval, lockout, BCrypt, reCAPTCHA | Strong |
| SignalR / real-time | IMS, LoanManagement, QueueSystem, MyBelAir | Moderate–Strong |
| Background jobs | `BackgroundService` (SaveTrack, Loan), Hangfire (NovaOpsEcho) | Moderate |
| Integrations | Google sign-in, SMTP, SMS (Semaphore/OTP), AWS S3, Firebase push, Resend (DBbackup), PuppeteerSharp PDF | Moderate |
| Reporting/exports | QuestPDF, ClosedXML, CSV, iTextSharp | Solid |
| Testing | xUnit + Moq; SQL Server integration tests (QueueSystem); large test suites in company repos (file counts only) | Solid, but 0 tests in Loan/IMS/Elifesure |
| .NET MAUI | SaveTrack, MyBelAir, Autobots, Cybertron (+ SnapAlarm/Maui experiments) | Solid |
| Frontend | Razor, Bootstrap 5, jQuery/JS, Chart.js, PWA | Working level |
| PHP / CodeIgniter / MySQL | 9 repos 2023‑2025 | Working level (legacy) |
| Git | Conventional Commits, ticketed commits, feature branches, merges | Good |

**No evidence found for:** CI/CD workflows, Docker/Kubernetes, cloud IaC, Azure/AWS deployment beyond S3, Redis/message brokers, microservices, formal performance benchmarking. Don't claim these without proof from you.

---

## 4. Your individual contributions (what I can attribute with evidence)

**Fully yours (solo repos, no AI marks):** LoanManagement, IMS, Elifesuremimaropa, Student-era PHP repos, DBbackup.
**Yours with AI assistance flagged:** SaveTrack (first ~135 commits no AI marks; 21 AI-trailer commits from the UI redesign/mobile/auth/release phase), QueueSystem (mostly AI-trailer), MyBelAirAlpha (≈47% AI-trailer).
**Team repos — your lanes (by files/commit subjects, not exclusive ownership):**
- Service-layer business logic + unit tests: HRIS (attendance, payroll, overtime), Numera (AR, claims), POS (sessions, payments, approvals), TFS (reports, export, audit).
- Admin area CRUD/CMS + permissions: KioskNeo, ROXAS CMS, AryaCore, Numera.
- Reports/exports/dashboards: HRIS (SSS R5, salary summary), Numera (VAT), POS (P&L, cashier filter, Z-reading), TFS.
- Security/approval flows: POS manager approval gate + SMS OTP, Cybertron OTP hardening, Numera `[Permission]`.
- Mobile (MAUI): Autobots, MyBelAir, SaveTrack.
- Ops tooling: DBbackup (.NET 10 service-based backup with Drive sync, retention, email), KioskNeo backup/restore UI, `baidis` backup-encryption messaging.
- Deployment/DB config: ITDCOJTManagement (auto-apply migrations at startup with config switch; hosted DB setup) — minor.

---

## 5. Strongest technical skills (ranked by evidence)
1. **Backend service-layer design in ASP.NET Core / EF Core** — consistent across 15+ repos; unit-testable services, DTO mapping, repositories/UoW.
2. **Financial/transactional business logic** — payroll & statutory deductions (HRIS), AR/voiding/VAT (Numera), POS payments/Z-reading/BIR (POS), debt/reconciliation (SaveTrack). Atomic multi-record operations with transactions.
3. **AuthN/AuthZ & security hygiene** — Identity, roles/permissions, OTP/PIN approvals, JWT + refresh rotation, rate limiting, antiforgery, upload hardening, secrets-out-of-repo refactor.
4. **Data design** — schemas per module, migrations, soft delete/audit, concurrency tokens, idempotency keys (SaveTrack, QueueSystem).
5. **Reporting & exports** — PDF/Excel/CSV, dashboards, preview-before-export.
6. **Testing** — xUnit/Moq service tests, integration tests with real SQL Server (QueueSystem), test-first additions in MyBelAir.
7. **Cross-platform delivery** — MAUI apps with offline sync (SaveTrack) and production Android release concerns.
8. **Integrations** — SMS/OTP, SMTP, S3, push, Google OAuth.

---

## 6. Top projects recommended for the portfolio
Ordered by how well each proves Backend/.NET capability *and* how safely you can show it.

| # | Project | Why | Show as | Caveat |
|---|---|---|---|---|
| 1 | **SaveTrack** | Deepest, documented, tested, API + mobile + security; entirely your repo | Flagship case study | Disclose AI-assisted UI/mobile phase; make repo public or share a sanitized copy; rotate secrets |
| 2 | **HRIS (payroll/attendance/notifications)** | Largest personal contribution (250 commits), complex domain, tests | Company case study "my lane" | Employer clearance; don't claim whole system |
| 3 | **POS_Resto / PKPOS** | Transactions, approvals/OTP, BIR/Z-reading, orchestrators | Company case study | Clearance |
| 4 | **Numera** | AR, voiding/reversal, VAT reports, approval workflow | Company case study | Clearance; accounting client confidentiality |
| 5 | **QueueSystem** | Best pure architecture/concurrency story, strong tests | Architecture case study | **Must state AI-agent-driven build**; you must be able to explain every design choice |
| 6 | **LoanManagement ("LoanTayo")** | Fully hand-written, real business rules, SignalR, background job | Solo-built project | Check client/data confidentiality; remove `.bak` and uploads from any public copy |
| 7 | **KioskNeo** | 27% of commits; CMS, S3, backup/restore UI, seeding | Team project | Clearance |
| 8 | **MyBelAir (web + MAUI)** | Web + mobile + tests; citizen services | Team project | ~47% of your Alpha commits AI-assisted; clearance |
| 9 | **IMS** | Human-authored; SignalR, reCAPTCHA, session middleware | Smaller solo project | Already public; images in history |
| 10 | **DBbackup** | Small but clean DI-based .NET 10 utility | Mini-tool | Tiny |

Leave out: CRUD, JanDevMacro, SnapAlarm, Maui, About_Me, ITDCS, ITDCOJTManagement, student PHP repos (mention as origin story only), Elifesure (optional: "early full-stack delivery").

---

## 7. Notable technical achievements worth highlighting (all evidence-backed)
- **Idempotent offline-first mobile sync** (SaveTrack): client-id ledger, outbox, ETag sync tokens, refresh-token rotation with hashed storage.
- **Concurrency-safe ticket claiming** (QueueSystem): `UPDLOCK/READPAST/ROWLOCK` two-phase claim, with tests that run concurrent callers and assert uniqueness, contiguous numbering and rollback behavior.
- **Multi-tenant isolation with tests** (QueueSystem): SuperAdmin/OrgAdmin/Staff/Device visibility rules proven by tests.
- **Self-audit and hardening pass** (SaveTrack, Nov 2026): documented architecture review, then fixes for credentials-in-config, UoW-only commits, AsNoTracking, global antiforgery, sign-in rate limit, typed rollback failures, PII-safe logs, warnings-as-errors.
- **Payroll correctness work** (HRIS): fixes for Monthly/Daily basic pay, allowances, statutory deductions; configurable OT multipliers; flexible overnight shifts.
- **Notification outbox + push** (HRIS, Oct 2026).
- **POS approval security** (POS_Resto): manager approval gate with SMS-OTP/PIN, strict mode isolation, discount-removal gating.
- **Cash/accounting integrity** (POS_Resto): Z-reading cross-shift double-count and phantom variance fix. (Numera): voiding with reverse entries and number reuse rules.
- **Android release engineering** (SaveTrack): arm64/x64 ABI trimming (commit message states 67→40 MB), signing props, marshal-methods fix.
- **Backup tooling** (DBbackup, KioskNeo, SaveTrack): DB backup/restore with retention, Drive sync, admin UI.

Do **not** quote numbers like "reduced load time by X%" — none exist in the repos. The only measured figure found is the APK size change in a commit message.

---

## 8. Learning trajectory (verifiable timeline)
- 2023‑09 → 2024‑06: PHP/CodeIgniter coursework & e-commerce/music/jewelry apps.
- 2024‑08 → 2025‑03: Elifesure (CI4) large project (≈1,040 commits).
- 2025‑03 → 2025‑10: first ASP.NET Core MVC systems (IMS, LoanManagement) while starting at ITDC (portfolio says May 2025).
- 2025‑05 → 2026‑12: company work across ~20 .NET projects; MAUI; payroll/POS/accounting domains.
- 2026‑05 → 12: SaveTrack API + MAUI; QueueSystem (Dec 2026).

---

## 9. Missing information / questions for you
1. **Identities:** confirm all of Jandelocks, EscaleraJandel123, JanDev, Jandel, JandelITDC, JandelEscalera, JandelIsPogi (and `jandel@gmail.com`) are you. I counted them all as you.
2. **AI use:** how should QueueSystem and SaveTrack's late phase be described? Who wrote QueueSystem's `CLAUDE.md` master prompt? How much of MyBelAirAlpha was AI-assisted by your own choice vs team workflow?
3. **Employer clearance:** may the portfolio name ITDC clients (barangay/LGU/retail), show screenshots, or describe features of HRIS/POS/Numera? Which names are already public?
4. **Your actual role per company project** (dev vs lead), project dates, team size, and which of "my lanes" above are accurate. Commit share isn't ownership.
5. **Outcomes:** any real users, go-live dates, client counts, uptime, or measured improvements? None are in the repos, so I will not invent any.
6. **Resume:** job title/dates at ITDC, internship dates, education, certifications (existing site: TESDA Java NCIII Nov 2024). I'll cross-check against it.
7. **Existing portfolio claims** ("incident reporting and emergency response, citizen services…", project cards for ArisPinamalayan, City Kiosk, LGUCore, NovaOpsEcho, Roxas, SBC, LoanTayo) — confirm which are yours and which repos back them.
8. **Public availability:** which repos can be made public/sanitized? Do you want live demos or just write-ups? SaveTrack's Google Play status?
9. **Secrets:** confirm whether any committed config values were real and have been rotated (SaveTrack, QueueSystem, LoanManagement, IMS, ITDCOJTManagement, Elifesure DB config).
10. **Repos I could not see:** anything under other accounts/orgs, GitLab/Azure DevOps, or older repos not listed above?
11. **Not analyzed in depth:** repos with <10 commits of yours; line-level authorship (company repos were partial clones without file contents, so I used commit history and file paths, not blame); test quality (counts are file/attribute counts, I did not run the suites).

---

## 10. Suggested next phase inputs
- Your resume → reconcile titles, dates, claims.
- Decisions on §9 items 1–3 and 6.
- Which 5–6 projects to feature (my recommendation: SaveTrack, HRIS, POS_Resto, Numera, QueueSystem, LoanManagement).
- Whether the existing `portfolio` repo should be rebuilt or only edited (I have not touched it).
