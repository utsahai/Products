# Product Requirements Document (PRD)

## Product Name: Job Hunt Command Centre
**Author:** AI Technical PM (Transitioning Backend Engineer)  
**Target User:** Technical Product Manager Candidates  
**Core Objective:** A centralized dashboard to systematically manage a PM job search, track upskilling progress, maintain application pipelines, and enforce personal accountability metrics.

---

## 1. User Problem & Hypothesis
*   **The Problem:** Transitioning roles requires managing multiple variables simultaneously—updating profiles across various platforms, tracking diverse interview pipelines, analyzing ATS keywords, and filling critical PM skill gaps. Standard spreadsheets lack structured accountability and actionable insights.
*   **The Hypothesis:** Providing an integrated dashboard that pairs a tracking pipeline with a continuous accountability loops and skill metrics will significantly increase job search conversion rates and candidate confidence.

---

## 2. Release Strategy & Phased Roadmap

### Phase 1: Core MVP (High-Velocity Validation) - *Current Focus*
*   **Data Persistence:** Local Storage (No external DB required for initial launch).
*   **Main Dashboard:** Unified view tracking high-level metrics and an onboarding accountability checklist.
*   **Skills Matrix:** Visual grid/kanban to inventory and move technical/product skills from "To Learn" to "Mastered".
*   **Job Tracker:** Crucial CRUD data grid tracking company name, role details, pipeline status, and immediate next steps.

### Phase 2: ATS Optimization & Strategy (Next Iteration)
*   **Keyword Analyzer:** Paste-and-match tool comparing resume text directly against target job descriptions.
*   **Project Suggestion Engine:** Algorithmic suggestions for portfolio projects based on missing resume skills.

### Phase 3: Automation & Integrations (Future Backend Expansion)
*   **Job Scraper Component:** Interface and service layer hooks designed to pull newly posted roles via background filters.
*   **Email Sync Layer:** Mock architecture waiting to hook into automated email notifications/parsers for tracking updates.

---

## 3. Detailed Feature Specifications (Phase 1 MVP)

### Feature 1: Dashboard & Accountability Tab
*   **Objective:** Instantly visually reinforce readiness habits and clear goals.
*   **Functional Requirements:**
    *   Display a calculated "PM Job Readiness %" progress indicator.
    *   Provide binary checkable tasks: `Resume Updated`, `LinkedIn Updated`, `Other Job Boards Updated`.
    *   Display metric cards: `Total Applied`, `Interviewing`, `Offers Received`.

### Feature 2: Skills Matrix Page
*   **Objective:** Map past backend experience to new product leadership requirements.
*   **Functional Requirements:**
    *   3-column layout or Kanban structure: `To Learn`, `Learning`, `Mastered`.
    *   Default pre-populated items: *Product Strategy, Wireframing & UX, A/B Testing, Metrics/Analytics, System Design for PMs*.
    *   Interactive controls to add custom skills and dynamically shift items across columns.

### Feature 3: Job Tracker Page
*   **Objective:** Centralize the pipeline to eliminate missing follow-ups.
*   **Functional Requirements:**
    *   Interactive grid/table displaying: Company, Role title, Date Applied, Next Action Step.
    *   Status states: `Applied`, `HR Screen`, `Tech Round`, `PM Interview`, `Offer`, `Rejected`.
    *   A straightforward modal input form to easily append new records manually.

---

## 4. Technical Constraints & Design Principles
*   **UX Theme:** Clean, high-focus productivity interface (reminiscent of Linear or Notion aesthetics). Prefer clean dark/light UI tokens.
*   **Architecture:** Separation of concerns. Isolate state logic and page structures cleanly so backend APIs can replace the local mock system layer in Phase 3 without requiring full UI refactoring.
*   **Version Control:** Designed for git-readiness with structured file organization.
