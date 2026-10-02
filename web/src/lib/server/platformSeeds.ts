import "server-only";
import { getOrganizationDetail } from "@/lib/data/organizationDetail";
import { orgSeatAllocations, renewalAlerts, seatAdjustmentHistory, upgradeRequests } from "@/lib/data/seatManagement";
import { INITIAL_RECENT_ACTIVE, INITIAL_REQUESTS, INITIAL_USERS } from "@/lib/data/platform/users";
import { INITIAL_EVENTS, INITIAL_INCIDENTS, INITIAL_MAINTENANCE, INITIAL_REGIONS, INITIAL_SERVICES } from "@/lib/data/platform/infrastructure";
import { INITIAL_ACTIVITY as TRANSCODING_ACTIVITY, INITIAL_FAILURES, INITIAL_JOBS, INITIAL_NODES } from "@/lib/data/platform/transcoding";
import { MASTER_ACTIVITY_REPORTS, MASTER_ORGS, MASTER_SCHEDULED_REPORTS } from "@/lib/data/platform/reports";
import { INITIAL_ACTIVITY as SUPPORT_ACTIVITY, INITIAL_AGENTS, INITIAL_LIVE_CALLS, INITIAL_PRIORITY_QUEUE, INITIAL_SESSIONS } from "@/lib/data/platform/support";
import { ORG_ACTIVITY, ORG_ANNOUNCEMENTS, ORG_APPROVALS, ORG_COMPLIANCE, ORG_DEPARTMENTS, ORG_SESSIONS } from "@/lib/data/orgDashboard";
import { ORG_EMPLOYEES, ORG_INVITATIONS } from "@/lib/data/orgEmployees";
import { ORG_PROGRAMS } from "@/lib/data/orgPrograms";
import { ORG_DEPARTMENT_RECORDS, ORG_DEPARTMENT_UPDATES } from "@/lib/data/orgDepartments";
import { ORG_LEARNING_PLANS, ORG_PLAN_UPDATES } from "@/lib/data/orgLearningPlans";
import { ORG_COURSES, ORG_COURSE_UPDATES } from "@/lib/data/orgCourses";
import { ORG_TRAINERS, ORG_TRAINER_APPLICATIONS, ORG_TRAINER_SESSIONS, ORG_TRAINER_UPDATES } from "@/lib/data/orgTrainers";
import { ORG_SESSION_RECORDS, ORG_SESSION_UPDATES } from "@/lib/data/orgSessions";
import { ORG_ASSESSMENTS, ORG_ASSESSMENT_UPDATES } from "@/lib/data/orgAssessments";
import { ORG_CERTIFICATES, ORG_CERTIFICATE_TEMPLATES, ORG_CERTIFICATE_UPDATES } from "@/lib/data/orgCertificates";
import { platformAuditLogEntries } from "@/lib/data/platformAuditLogs";
import { DEFAULT_ALERT_CHANNELS, DEFAULT_ALERT_RULES, platformNotifications } from "@/lib/data/notificationsAlerts";
import { billingInvoices, billingOrgs, billingTransactions } from "@/lib/data/platformBilling";
import {
  DEFAULT_INTEGRATIONS,
  DEFAULT_PLATFORM_SETTINGS,
  DEFAULT_REGIONS,
  seedConfigActivity,
} from "@/lib/data/platformSettings";

// Seed data for every collection served by /api/platform/store/[collection].
// A collection is seeded the first time it is read; DELETE on the route reseeds it.

const doc = <T extends object>(value: T) => [{ ...value, id: "doc" }];

export const PLATFORM_SEEDS = {
  // Organization Admin — Screen 1 (Organization Dashboard)
  "org.departments": () => ORG_DEPARTMENTS,
  "org.compliance": () => ORG_COMPLIANCE,
  "org.sessions": () => ORG_SESSIONS,
  "org.approvals": () => ORG_APPROVALS,
  "org.activity": () => ORG_ACTIVITY,
  "org.announcements": () => ORG_ANNOUNCEMENTS,

  // Organization Admin — Screen 2 (Employees)
  "org.employees": () => ORG_EMPLOYEES,
  "org.invitations": () => ORG_INVITATIONS,

  // Organization Admin — Screen 3 (Manage Training Programs)
  "org.programs": () => ORG_PROGRAMS,

  // Organization Admin — Screen 4 (Departments)
  "org.departmentDirectory": () => ORG_DEPARTMENT_RECORDS,
  "org.departmentUpdates": () => ORG_DEPARTMENT_UPDATES,

  // Organization Admin — Screen 5 (Learning Plans)
  "org.learningPlans": () => ORG_LEARNING_PLANS,
  "org.planUpdates": () => ORG_PLAN_UPDATES,

  // Organization Admin — Screen 6 (Courses)
  "org.courses": () => ORG_COURSES,
  "org.courseUpdates": () => ORG_COURSE_UPDATES,

  // Organization Admin — Screen 7 (Trainers)
  "org.trainers": () => ORG_TRAINERS,
  "org.trainerSessions": () => ORG_TRAINER_SESSIONS,
  "org.trainerApplications": () => ORG_TRAINER_APPLICATIONS,
  "org.trainerUpdates": () => ORG_TRAINER_UPDATES,

  // Organization Admin — Screen 8 (Sessions)
  "org.sessionDirectory": () => ORG_SESSION_RECORDS,
  "org.sessionUpdates": () => ORG_SESSION_UPDATES,

  // Organization Admin — Screen 9 (Assessments)
  "org.assessments": () => ORG_ASSESSMENTS,
  "org.assessmentUpdates": () => ORG_ASSESSMENT_UPDATES,

  // Organization Admin — Screen 10 (Certificates)
  "org.certificates": () => ORG_CERTIFICATES,
  "org.certificateTemplates": () => ORG_CERTIFICATE_TEMPLATES,
  "org.certificateUpdates": () => ORG_CERTIFICATE_UPDATES,

  // Screen 4 — Organization Details
  "organizations.members": () => getOrganizationDetail("1").teamMembers.map((m) => ({ ...m, id: `1-${m.id}`, orgId: "1" })),

  // Screen 6 — License / Seat Management
  "seats.orgs": () => orgSeatAllocations,
  "seats.history": () => seatAdjustmentHistory,
  "seats.upgrades": () => upgradeRequests,
  "seats.renewals": () => renewalAlerts,

  // Screen 7 — User Overview
  "users.list": () => INITIAL_USERS,
  "users.requests": () => INITIAL_REQUESTS,
  "users.recentActive": () => INITIAL_RECENT_ACTIVE,

  // Screen 8 — Infrastructure Health
  "infrastructure.services": () => INITIAL_SERVICES,
  "infrastructure.regions": () => INITIAL_REGIONS,
  "infrastructure.incidents": () => INITIAL_INCIDENTS,
  "infrastructure.maintenance": () => INITIAL_MAINTENANCE,
  "infrastructure.events": () => INITIAL_EVENTS,

  // Screen 9 — Transcoding Queue
  "transcoding.jobs": () => INITIAL_JOBS,
  "transcoding.failures": () => INITIAL_FAILURES,
  "transcoding.nodes": () => INITIAL_NODES,
  "transcoding.activity": () => TRANSCODING_ACTIVITY,

  // Screen 10 — Global Reports
  "reports.orgs": () => MASTER_ORGS,
  "reports.scheduled": () => MASTER_SCHEDULED_REPORTS,
  "reports.activity": () => MASTER_ACTIVITY_REPORTS,
  "reports.userScheduled": () => [],
  "reports.userActivity": () => [],

  // Screen 11 — Support Sessions
  "support.sessions": () => INITIAL_SESSIONS,
  "support.liveCalls": () => INITIAL_LIVE_CALLS,
  "support.priorityQueue": () => INITIAL_PRIORITY_QUEUE,
  "support.activity": () => SUPPORT_ACTIVITY,
  "support.agents": () => INITIAL_AGENTS,

  // Screen 12 — Audit Logs
  "audit.entries": () => platformAuditLogEntries,
  "audit.state": () => doc({ reviewed: [] as string[], blocked: [] as string[], lastReview: { time: new Date(2024, 10, 1, 9, 0).getTime(), by: "System" } }),

  // Screen 13 — Settings
  "settings.saved": () => doc(DEFAULT_PLATFORM_SETTINGS),
  "settings.integrations": () => doc(DEFAULT_INTEGRATIONS),
  "settings.regions": () => DEFAULT_REGIONS,
  "settings.plan": () => doc({ plan: "Enterprise" }),
  "settings.activity": () => seedConfigActivity(Date.now()),

  // Screen 14 — Notifications & Alerts
  "notifications.items": () => platformNotifications,
  "notifications.rules": () => DEFAULT_ALERT_RULES,
  "notifications.channels": () => doc(DEFAULT_ALERT_CHANNELS),

  // Screen 15 — Billing & Revenue
  "billing.orgs": () => billingOrgs,
  "billing.invoices": () => billingInvoices,
  "billing.transactions": () => billingTransactions,
  "billing.reminders": () => [] as { id: string; time: number }[],
} satisfies Record<string, () => unknown[]>;

export type PlatformCollection = keyof typeof PLATFORM_SEEDS;
