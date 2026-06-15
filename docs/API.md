# API Reference

Base URL: `http://localhost:5000/api` (local) — replace with Render URL in prod.

All routes except `/auth/login`, `/contact`, and `/health` require:
`Authorization: Bearer <jwt>`

## Auth
| Method | Path | Body | Notes |
|---|---|---|---|
| POST | /auth/login | `{email, password}` | Returns `{token, user}` |
| GET  | /auth/me | — | Current user |
| POST | /auth/register | `{name,email,password,role?}` | Admin-only |

## Leads
| Method | Path | Notes |
|---|---|---|
| GET    | /leads?q=&status=&source=&priority=&sort=&page=&limit= | List + paginate |
| GET    | /leads/export.csv | Download CSV |
| GET    | /leads/meta/options | `{statuses,sources,priorities}` |
| GET    | /leads/:id | Lead + notes + reminders + activities |
| POST   | /leads | Create (auto-scored) |
| PUT    | /leads/:id | Update |
| PATCH  | /leads/:id/status | `{status}` (kanban) |
| DELETE | /leads/:id | Cascade-deletes notes/reminders/activities |

## Notes / Reminders / Activities
| Method | Path |
|---|---|
| POST   /notes      | `{lead, body}` |
| DELETE /notes/:id  | |
| GET    /reminders/upcoming | |
| POST   /reminders  | `{lead, title, dueAt}` |
| PATCH  /reminders/:id/done | |
| DELETE /reminders/:id | |
| GET    /activities/recent | Last 20 |

## Analytics
| GET /analytics/overview | `{stats, byStatus, bySource, monthly}` |

## Public Contact Form
| POST /contact | `{name,email,phone?,company?,message?,source?}` — rate-limited 5/min/IP |

## AI Scoring
| POST /ai/score-lead/:id | Returns `{score, priority}` |
