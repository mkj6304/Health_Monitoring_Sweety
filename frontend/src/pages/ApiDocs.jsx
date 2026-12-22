
import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  ShieldCheck,
  LockKeyhole,
  Server,
} from "lucide-react";

const apiGroups = [
  {
    name: "Health Check",
    description: "Check whether the backend API and database are operational.",
    endpoints: [
      {
        method: "GET",
        path: "/api/health",
        title: "API Health Check",
        auth: false,
        description: "Returns the current API and database connection status.",
        response: `{
  "success": true,
  "message": "Sweety API and database are running"
}`,
      },
    ],
  },
  {
    name: "Authentication",
    description: "User registration, login, logout and session management.",
    endpoints: [
      {
        method: "POST",
        path: "/api/auth/register",
        title: "Register User",
        auth: false,
        description: "Creates a new user account after validating the submitted details.",
        body: `{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "StrongPassword123"
}`,
      },
      {
        method: "POST",
        path: "/api/auth/login",
        title: "Login",
        auth: false,
        description: "Authenticates a user and establishes an HTTP cookie-based session.",
        body: `{
  "email": "demo@example.com",
  "password": "StrongPassword123"
}`,
      },
      {
        method: "POST",
        path: "/api/auth/logout",
        title: "Logout",
        auth: true,
        description: "Ends the authenticated session by clearing the authentication cookie.",
      },
      {
        method: "GET",
        path: "/api/auth/me",
        title: "Current User",
        auth: true,
        description: "Returns the currently authenticated user's profile.",
      },
    ],
  },
  {
    name: "Glucose Readings",
    description: "Core functionality for managing daily blood glucose records.",
    endpoints: [
      {
        method: "GET",
        path: "/api/readings",
        title: "Get Readings",
        auth: true,
        description: "Retrieves glucose readings. Supports date and date-range filters.",
        query: "?date=2026-12-22\n?startDate=2026-12-01&endDate=2026-12-22",
      },
      {
        method: "POST",
        path: "/api/readings",
        title: "Create Reading",
        auth: true,
        description: "Adds a glucose reading for one of the four daily time slots.",
        body: `{
  "reading_date": "2026-12-22",
  "reading_time": "08:00",
  "time_slot": "MORNING",
  "glucose_value": 110
}`,
      },
      {
        method: "GET",
        path: "/api/readings/:id",
        title: "Get Reading",
        auth: true,
        description: "Retrieves a specific reading belonging to the authenticated user.",
      },
      {
        method: "PUT",
        path: "/api/readings/:id",
        title: "Update Reading",
        auth: true,
        description: "Updates an existing glucose reading.",
        body: `{
  "reading_time": "08:30",
  "glucose_value": 115
}`,
      },
      {
        method: "DELETE",
        path: "/api/readings/:id",
        title: "Delete Reading",
        auth: true,
        description: "Deletes a glucose reading belonging to the authenticated user.",
      },
    ],
  },
  {
    name: "Reports",
    description: "Daily and monthly glucose summaries.",
    endpoints: [
      {
        method: "GET",
        path: "/api/reports",
        title: "Generate Report",
        auth: true,
        description: "Generates a report containing reading count, highest, lowest and average glucose values.",
        query: "?type=daily&date=2026-12-22\n?type=month-to-date\n?type=previous-month",
      },
    ],
  },
  {
    name: "Blood Pressure",
    description: "Optional blood pressure and pulse tracking.",
    endpoints: [
      {
        method: "GET",
        path: "/api/blood-pressure",
        title: "Get Blood Pressure Records",
        auth: true,
        description: "Retrieves the authenticated user's blood pressure records.",
      },
      {
        method: "POST",
        path: "/api/blood-pressure",
        title: "Create Blood Pressure Record",
        auth: true,
        description: "Records systolic pressure, diastolic pressure, pulse and measurement setting.",
      },
      {
        method: "GET",
        path: "/api/blood-pressure/:id",
        title: "Get Blood Pressure Record",
        auth: true,
        description: "Retrieves a specific blood pressure record.",
      },
      {
        method: "PUT",
        path: "/api/blood-pressure/:id",
        title: "Update Blood Pressure Record",
        auth: true,
        description: "Updates an existing blood pressure record.",
      },
      {
        method: "DELETE",
        path: "/api/blood-pressure/:id",
        title: "Delete Blood Pressure Record",
        auth: true,
        description: "Deletes a blood pressure record.",
      },
    ],
  },
  {
    name: "Daily Context",
    description: "Optional lifestyle information associated with a particular day.",
    endpoints: [
      {
        method: "GET",
        path: "/api/context/:date",
        title: "Get Daily Context",
        auth: true,
        description: "Retrieves lifestyle context for a specific date.",
      },
      {
        method: "PUT",
        path: "/api/context/:date",
        title: "Save Daily Context",
        auth: true,
        description: "Creates or updates daily sleep, stress, hydration and wellbeing information.",
      },
      {
        method: "GET",
        path: "/api/context",
        title: "Get Context History",
        auth: true,
        description: "Retrieves daily context records for the requested date range.",
        query: "?startDate=2026-12-01&endDate=2026-12-22",
      },
    ],
  },
  {
    name: "Meals",
    description: "Optional meal and carbohydrate tracking.",
    endpoints: [
      {
        method: "GET",
        path: "/api/meals",
        title: "Get Meals",
        auth: true,
        description: "Retrieves the user's meal records.",
      },
      {
        method: "POST",
        path: "/api/meals",
        title: "Create Meal",
        auth: true,
        description: "Adds a meal with its type, description and carbohydrate information.",
      },
      {
        method: "GET",
        path: "/api/meals/:id",
        title: "Get Meal",
        auth: true,
        description: "Retrieves a specific meal record.",
      },
      {
        method: "PUT",
        path: "/api/meals/:id",
        title: "Update Meal",
        auth: true,
        description: "Updates an existing meal record.",
      },
      {
        method: "DELETE",
        path: "/api/meals/:id",
        title: "Delete Meal",
        auth: true,
        description: "Deletes a meal record.",
      },
    ],
  },
  {
    name: "Activities",
    description: "Optional physical activity tracking.",
    endpoints: [
      {
        method: "GET",
        path: "/api/activities",
        title: "Get Activities",
        auth: true,
        description: "Retrieves the user's activity records.",
      },
      {
        method: "POST",
        path: "/api/activities",
        title: "Create Activity",
        auth: true,
        description: "Records activity type, duration, intensity and timestamp.",
      },
      {
        method: "GET",
        path: "/api/activities/:id",
        title: "Get Activity",
        auth: true,
        description: "Retrieves a specific activity record.",
      },
      {
        method: "PUT",
        path: "/api/activities/:id",
        title: "Update Activity",
        auth: true,
        description: "Updates an existing activity record.",
      },
      {
        method: "DELETE",
        path: "/api/activities/:id",
        title: "Delete Activity",
        auth: true,
        description: "Deletes an activity record.",
      },
    ],
  },
  {
    name: "Analytics",
    description: "Combined health summaries and exploratory statistical comparisons.",
    endpoints: [
      {
        method: "GET",
        path: "/api/analytics",
        title: "Get Analytics",
        auth: true,
        description: "Returns glucose trends, blood pressure summaries, lifestyle data, meal and activity summaries, and available correlations.",
        query: "?startDate=2026-12-01&endDate=2026-12-22",
      },
    ],
  },
];

const methodStyles = {
  GET: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  POST: "bg-green-500/10 text-green-600 border-green-500/20",
  PUT: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  DELETE: "bg-red-500/10 text-red-600 border-red-500/20",
};

function Endpoint({ endpoint }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-[var(--border)] rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-[var(--surface-hover)] transition"
      >
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <span
            className={`px-2.5 py-1 rounded-md border text-xs font-bold ${methodStyles[endpoint.method]}`}
          >
            {endpoint.method}
          </span>
          <code className="text-sm font-semibold break-all">
            {endpoint.path}
          </code>
          <span className="text-sm text-[var(--muted)] hidden md:inline">
            {endpoint.title}
          </span>
        </div>
        {open ? (
          <ChevronDown size={18} className="shrink-0" />
        ) : (
          <ChevronRight size={18} className="shrink-0" />
        )}
      </button>

      {open && (
        <div className="p-4 pt-0 space-y-4 border-t border-[var(--border)]">
          <p className="text-sm text-[var(--muted)] pt-4">
            {endpoint.description}
          </p>

          <div className="flex items-center gap-2 text-xs">
            {endpoint.auth ? (
              <>
                <LockKeyhole size={14} className="text-amber-500" />
                <span>Authentication required</span>
              </>
            ) : (
              <>
                <ShieldCheck size={14} className="text-green-500" />
                <span>Public endpoint</span>
              </>
            )}
          </div>

          {endpoint.query && (
            <div>
              <p className="text-xs font-semibold mb-2">QUERY PARAMETERS</p>
              <pre className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 text-xs overflow-x-auto whitespace-pre-wrap">
                {endpoint.query}
              </pre>
            </div>
          )}

          {endpoint.body && (
            <div>
              <p className="text-xs font-semibold mb-2">EXAMPLE REQUEST BODY</p>
              <pre className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 text-xs overflow-x-auto">
                {endpoint.body}
              </pre>
            </div>
          )}

          {endpoint.response && (
            <div>
              <p className="text-xs font-semibold mb-2">EXAMPLE RESPONSE</p>
              <pre className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 text-xs overflow-x-auto">
                {endpoint.response}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ApiDocs() {
  const totalEndpoints = apiGroups.reduce(
    (total, group) => total + group.endpoints.length,
    0
  );

  return (
    <div className="space-y-7 pb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
            <BookOpen size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">API Documentation</h1>
            <p className="text-sm text-[var(--muted)]">
              Developer reference for the Sweety REST API
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
          <Server className="text-[var(--primary)] mb-2" size={21} />
          <p className="text-2xl font-bold">{apiGroups.length}</p>
          <p className="text-sm text-[var(--muted)]">API Modules</p>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
          <Code2 className="text-[var(--primary)] mb-2" size={21} />
          <p className="text-2xl font-bold">{totalEndpoints}</p>
          <p className="text-sm text-[var(--muted)]">Documented Endpoints</p>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
          <ShieldCheck className="text-[var(--primary)] mb-2" size={21} />
          <p className="text-2xl font-bold">JWT</p>
          <p className="text-sm text-[var(--muted)]">Cookie Authentication</p>
        </div>
      </div>

      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
        <h2 className="font-semibold mb-2">Base URL</h2>
        <code className="text-sm text-[var(--primary)]">
          http://localhost:5000
        </code>
        <p className="text-xs text-[var(--muted)] mt-2">
          Replace this with your deployed backend URL when deploying.
          Protected endpoints require an authenticated session.
        </p>
      </div>

      <div className="space-y-6">
        {apiGroups.map((group) => (
          <section key={group.name} className="space-y-3">
            <div>
              <h2 className="text-lg font-bold">{group.name}</h2>
              <p className="text-sm text-[var(--muted)]">
                {group.description}
              </p>
            </div>

            <div className="space-y-2">
              {group.endpoints.map((endpoint) => (
                <Endpoint
                  key={`${endpoint.method}-${endpoint.path}`}
                  endpoint={endpoint}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="border border-[var(--border)] rounded-xl p-4">
        <h3 className="font-semibold mb-2">Important Notes</h3>
        <ul className="text-sm text-[var(--muted)] space-y-2 list-disc pl-5">
          <li>All protected endpoints require a valid authenticated session.</li>
          <li>Requests and responses use JSON unless otherwise specified.</li>
          <li>Input validation is performed on the backend.</li>
          <li>Users can only access their own records.</li>
          <li>Analytics describe observed patterns and do not establish causation or provide medical diagnoses.</li>
        </ul>
      </div>
    </div>
  );
}
