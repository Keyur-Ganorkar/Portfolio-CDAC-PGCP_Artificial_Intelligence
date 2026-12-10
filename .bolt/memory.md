# Project memory

## Product intent & audience

- Personal portfolio site for the user (a student/early-career engineer), presenting resume content: journey/experience, projects, skills, and credentials.
- Content must be sourced strictly from the user's resume/user-provided details — no fabricated credentials, dates, or achievements.
- Data is static; no database stores personal details.

## Brand personality & voice

- Professional, credible, achievement-oriented; concise listing style with icon + title + issuing organization + date (plus validity notes where relevant).

## Visual design & UX direction

- Subtle hover-lift card interactions reused across sections (e.g., credential entries).
- Each list item pairs a Lucide icon with credential name, issuer, and date.
- Dedicated "Certifications & recognition" list lives within the Journey section rather than a separate top-level page.

## Decisions, constraints & rationale

- Known credentials to date: Forage Deloitte (Australia) Cyber Job Simulation certificate; Smart India Hackathon college-level win; Government Design Patent 413505-001 for a Smart Irrigation System.
- Certifications centralized in one section per user feedback (initially missing/split).
- Added CompTIA Security+ (SY0-701), acquired Feb 2026, noted as global certification valid 3 years (through ~Feb 2029); placed at top of the Certifications & recognition list with a shield/security Lucide icon.
- New credentials go into the same "Certifications & recognition" list when the user shares them; validity/expiry details shown as supporting notes.

## Open questions & assumptions

- Assumed Journey section is the preferred home for certifications; user may later want a standalone section.
- More certificates may exist that the user hasn't shared yet.
- No expiration handling exists for the Forage certificate or others that may lapse; may need a validity/expired-state pattern later.