# NORMUX — Product Plan

> Web app for businesses deploying and managing company standards (ISO 9001, ISO 14001, ISO 27001, SOC 2, GDPR, etc.)

---

## Recommended Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Frontend | React + Vite + TypeScript | Fast DX, great ecosystem |
| Styling | Tailwind CSS + shadcn/ui | Consistent design system, rapid build |
| State / Data | TanStack Query (React Query) | Server state, caching, real-time |
| Backend / DB | Supabase (Postgres + Auth + Storage + Edge Functions) | Already connected via MCP, handles auth, file storage, and real-time out of the box |
| PDF exports | react-pdf or puppeteer (Edge Function) | For gap reports and audit reports |
| Routing | React Router v6 | SPA routing |

---

## User Roles

| Role | Description |
|---|---|
| **Admin / Quality Manager** | Manages the standards library, creates deployments, assigns tasks, oversees all compliance activity |
| **Team Lead / Department Head** | Receives project assignments, tracks team progress, approves evidence |
| **Employee / Contributor** | Completes assigned tasks, uploads evidence documents |
| **Auditor (internal or external)** | Reviews compliance records, records findings, raises non-conformances |

---

## Three Major Modules

### 1. Standards Library + Gap Analysis
Browse a curated library of standards. Run a structured gap assessment against current practices. Get a prioritised remediation plan.

### 2. Full Lifecycle Management
End-to-end from standard selection → project setup → task execution → evidence collection → internal audit → CAPA → certification readiness.

### 3. Customer Tracking Portal
A clean, read-oriented dashboard where the customer (organisation admin or exec) sees compliance scores, progress timelines, and document repositories across all active standards.

---

## UI Structure & Pages

### Auth / Onboarding
- `/login` — Email + OAuth sign-in
- `/register` — Sign up + org creation
- `/onboarding` — Org profile wizard (name, industry, size, country)

---

### Admin / Quality Manager Area

#### Dashboard `/dashboard`
- KPI cards: standards deployed, overall compliance %, open tasks, upcoming audits
- Recent activity feed
- Alerts (overdue tasks, approaching audit dates)

#### Standards Library `/library`
- Grid/list of standards (ISO 9001, ISO 14001, ISO 27001, SOC 2, GDPR, OSHA, …)
- Filter by category (Quality, Environment, Information Security, Safety, Privacy)
- Filter by industry
- Standard detail page: overview, scope, clauses/sections, related standards

#### Gap Analysis `/gap-analysis`
- **Step 1 – Select standard** (from library)
- **Step 2 – Assessment wizard** (clause by clause: Fully met / Partially met / Not met / N/A)
- **Step 3 – Results** (heat map of clause compliance %, overall gap score, prioritised finding list)
- **Export** gap report as PDF or Excel

#### Projects (Lifecycle) `/projects`
- List of active standard deployments
- Create project: select standard, scope, target certification date, assign owner

**Project Detail `/projects/:id`**
- Overview: status, timeline, compliance %
- **Tasks tab** — Kanban or list view of all action items (generated from gap or manually created)
  - Task card: title, clause reference, assignee, due date, priority, status, linked evidence
- **Evidence tab** — Document uploads linked to clauses/tasks (Supabase Storage)
- **Audits tab** — Scheduled internal audits for this project
- **CAPA tab** — Corrective & Preventive Actions raised in audits
- **Activity log** — Full audit trail of changes

#### Audit Module `/audits`
- Schedule an audit (select project, auditor, date range, scope)
- **Audit Workbench** `/audits/:id`
  - Checklist of clauses to review
  - Per-clause: review evidence, record finding (Conformant / Minor NC / Major NC / OFI)
  - Attach auditor notes and files
  - Generate audit report (PDF)

#### Team Management `/team`
- Invite users, assign roles
- Department structure
- View user task load

#### Reports `/reports`
- Compliance trend over time
- Standards comparison
- Audit history
- Export to PDF / Excel

#### Settings `/settings`
- Org profile
- Notification preferences
- Integrations (future: Slack, email)
- Billing (future)

---

### Team Lead / Employee Area

#### My Dashboard `/my`
- Assigned tasks (due today, overdue, upcoming)
- Progress bar on projects I'm part of

#### My Tasks `/my/tasks`
- List with filters (status, due date, standard)
- Task detail: description, clause context, upload evidence

#### My Evidence `/my/evidence`
- All documents I've uploaded

---

### Auditor Area

#### Audit Schedule `/auditor/schedule`
- Calendar of audits I'm assigned to

#### Audit Workbench `/auditor/audits/:id`
- Same as admin workbench, scoped to assigned audits

#### Findings & CAPA `/auditor/findings`
- All findings I've raised, their CAPA status

---

### Customer Tracking Portal `/portal`
- **Standards Overview** — active standards with compliance % and RAG status
- **Progress Timeline** — milestones and upcoming dates
- **Document Repository** — controlled documents, version history
- **Audit History** — past audit results, certificates

---

## Database Schema (high-level)

```
organizations
  id, name, industry, country, size, created_at

users  (Supabase Auth)
  id, org_id, full_name, email, role, department_id

departments
  id, org_id, name

standards  (seeded / global library)
  id, title, code, category, description, version, published_at

standard_clauses
  id, standard_id, number, title, description, parent_clause_id

gap_assessments
  id, org_id, standard_id, created_by, status, overall_score, created_at

gap_assessment_answers
  id, assessment_id, clause_id, rating (fully_met|partially_met|not_met|na), notes

projects  (standard deployments)
  id, org_id, standard_id, name, owner_id, status, target_date, scope, created_at

project_tasks
  id, project_id, clause_id, title, description, assignee_id, due_date, priority, status

evidence_items
  id, project_id, task_id, clause_id, file_path, file_name, uploaded_by, uploaded_at

audits
  id, project_id, auditor_id, scheduled_date, status, scope_notes

audit_findings
  id, audit_id, clause_id, finding_type (conformant|minor_nc|major_nc|ofi), description, evidence_ref

capas
  id, finding_id, title, root_cause, action_plan, owner_id, due_date, status, closed_at

documents  (controlled document library)
  id, org_id, title, category, version, file_path, approved_by, effective_date
```

---

## Phased Delivery

### Phase 1 — Foundation (Week 1–2)
- [ ] Project scaffold (Vite + React + TS + Tailwind + shadcn/ui)
- [ ] Supabase project setup (auth, schema migrations)
- [ ] Auth flows: login, register, org onboarding
- [ ] Role-based routing & layout shells (Admin, Employee, Auditor, Portal)
- [ ] Standards Library (seeded data: ISO 9001, ISO 14001, ISO 27001, SOC 2, GDPR)

### Phase 2 — Gap Analysis (Week 3)
- [ ] Gap Assessment wizard (clause-by-clause)
- [ ] Gap results page (heat map, score, prioritised list)
- [ ] Export gap report to PDF

### Phase 3 — Lifecycle / Projects (Week 4–5)
- [ ] Project creation & management
- [ ] Task management (Kanban + list view)
- [ ] Evidence upload (Supabase Storage)
- [ ] CAPA tracking

### Phase 4 — Audit Module (Week 6)
- [ ] Audit scheduling
- [ ] Audit workbench (findings per clause)
- [ ] Audit report generation (PDF)

### Phase 5 — Customer Portal & Polish (Week 7–8)
- [ ] Customer tracking portal UI
- [ ] Reports & analytics dashboards
- [ ] Notifications (email via Supabase)
- [ ] Performance, accessibility, mobile responsiveness

---

## Next Immediate Steps

1. **Scaffold the project** — `npm create vite@latest normux -- --template react-ts`, add Tailwind + shadcn/ui
2. **Set up Supabase** — create project via MCP, run schema migrations for Phase 1 tables
3. **Build auth + onboarding** — Supabase Auth, org creation wizard
4. **Seed the standards library** — ISO 9001:2015 clauses as starting data
5. **Build layout shells** — sidebar nav, role-based routing, responsive layout

---

*Last updated: 2026-06-15*
