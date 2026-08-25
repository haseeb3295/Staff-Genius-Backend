# Staff Genius Backend — System Documentation

**Project:** IGT Staffing / Staff Genius App Backend  
**Version:** 1.0.0  
**Last Updated:** July 22, 2026  
**Runtime:** Node.js · Express · TypeScript · MongoDB (Mongoose)

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [Project Structure](#4-project-structure)
5. [Installation & Setup](#5-installation--setup)
6. [Configuration](#6-configuration)
7. [Server Bootstrap](#7-server-bootstrap)
8. [Authentication & Authorization](#8-authentication--authorization)
9. [API Reference](#9-api-reference)
10. [Data Models](#10-data-models)
11. [Core Business Workflows](#11-core-business-workflows)
12. [Role-Based Access Control](#12-role-based-access-control)
13. [Email Integration](#13-email-integration)
14. [Activity Feed & Audit Trail](#14-activity-feed--audit-trail)
15. [Error Handling & Response Format](#15-error-handling--response-format)
16. [Known Limitations & Technical Debt](#16-known-limitations--technical-debt)
17. [Security Recommendations](#17-security-recommendations)
18. [Appendix](#18-appendix)

---

## 1. Introduction

The Staff Genius backend is a RESTful API that powers a staffing and workforce scheduling platform. It enables staffing agencies to:

- Manage workers, clients, job positions, and qualification tags
- Schedule events and shifts for client venues
- Assign workers to shifts and track confirmation status
- Configure company-wide policies (time & attendance, overtime, notifications, privacy)
- Control dashboard display preferences

The backend follows a modular MVC-style architecture where each business domain (workers, clients, events, etc.) is isolated into its own folder with a model, controller, and router.

**Base URL (local development):** `http://localhost:3000`  
**API prefix:** `/api`

---

## 2. Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Runtime | Node.js | — |
| Language | TypeScript | ^5.6.2 |
| Web Framework | Express | ^4.21.0 |
| Database | MongoDB (via Mongoose) | ^8.7.0 |
| Authentication | JSON Web Tokens (jsonwebtoken) | ^9.0.2 |
| Email | Nodemailer (Gmail SMTP) | ^6.9.16 |
| Date/Time | Luxon | ^3.6.1 |
| Dev Server | Nodemon + ts-node | — |
| Linting | ESLint + TypeScript ESLint | — |

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
┌─────────────────┐       HTTP/REST        ┌──────────────────────────┐
│  Frontend App   │ ◄────────────────────► │  Express API Server      │
│  (Angular/Ionic)│       Port 3000        │  (Staff-Genius-Backend)  │
└─────────────────┘                        └────────────┬─────────────┘
                                                          │
                                                          │ Mongoose ODM
                                                          ▼
                                               ┌──────────────────────┐
                                               │  MongoDB Atlas       │
                                               │  (Cloud Database)    │
                                               └──────────────────────┘
```

### 3.2 Request Lifecycle

```
Client Request
    │
    ▼
Express Middleware (JSON parser, CORS, headers)
    │
    ▼
Route Matching (/api/*)
    │
    ▼
JWT Middleware (checkToken) — except login/signup
    │
    ▼
Controller Function (business logic)
    │
    ▼
Mongoose Model (database read/write)
    │
    ▼
JSON Response
```

### 3.3 Module Pattern

Every API domain follows the same structure:

```
api/<domain>/
├── <domain>-model.ts      # Mongoose schema & model
├── <domain>-controller.ts # Request handlers & business logic
└── index.ts               # Express router with route definitions
```

Routes are centrally registered in `src/route.ts`.

---

## 4. Project Structure

```
Staff-Genius-App-Backend/
├── src/
│   ├── app.ts                          # Application entry point
│   ├── route.ts                        # Central route registry
│   ├── auth/
│   │   └── authService.ts              # JWT verification middleware
│   └── api/
│       ├── signup/                     # User authentication
│       │   ├── signup-model.ts
│       │   ├── signup-controller.ts
│       │   └── index.ts
│       ├── worker/                     # Worker/staff management
│       │   ├── worker-model.ts
│       │   ├── worker-controller.ts
│       │   └── index.ts
│       ├── client/                     # Client/venue management
│       │   ├── client-model.ts
│       │   ├── client-controller.ts
│       │   └── index.ts
│       ├── position/                   # Job position management
│       │   ├── position-model.ts
│       │   ├── position-controller.ts
│       │   └── index.ts
│       ├── tag/                        # Qualification tags
│       │   ├── tag-model.ts
│       │   ├── tag-controller.ts
│       │   └── index.ts
│       ├── event/                      # Event & shift scheduling
│       │   ├── event-model.ts
│       │   ├── event-controller.ts
│       │   └── index.ts
│       ├── settings/                     # Company settings
│       │   ├── settings-model.ts
│       │   ├── settings-controller.ts
│       │   └── index.ts
│       ├── dashboard-view-settings/    # Dashboard UI preferences
│       │   ├── dvs-model.ts
│       │   ├── dvs-controller.ts
│       │   └── index.ts
│       └── models/
│           └── workerTag.ts            # Worker-Tag junction table
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## 5. Installation & Setup

### 5.1 Prerequisites

- Node.js (v16 or higher recommended)
- npm
- Access to the MongoDB Atlas cluster (or a local MongoDB instance)

### 5.2 Steps

```bash
# 1. Navigate to the backend directory
cd Staff-Genius-App-Backend

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The server starts on **port 3000** with hot-reload via Nodemon.

### 5.3 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `nodemon src/app.ts` | Start dev server with auto-reload |
| `start:watch` | `nodemon src/app.ts` | Same as start |
| `lint` | `eslint . --ext .ts` | Run TypeScript linting |
| `test` | — | Not implemented |

---

## 6. Configuration

### 6.1 Environment Variables (Recommended)

The codebase currently hardcodes some values in `src/app.ts`. For production, these should be moved to environment variables:

| Variable | Purpose | Current Location |
|----------|---------|-----------------|
| `MONGODB_URI` | MongoDB connection string | `src/app.ts` |
| `TOKEN_KEY` | JWT signing secret | `src/app.ts` (`TOKEN_KEY` export) |
| `PORT` | Server port | `src/app.ts` (hardcoded `3000`) |
| `SMTP_USER` | Gmail SMTP username | `worker-controller.ts` |
| `SMTP_PASS` | Gmail SMTP app password | `worker-controller.ts` |

### 6.2 CORS Configuration

CORS is currently configured to allow all origins (`origin: "*"`). This must be restricted to the frontend domain in production.

### 6.3 Body Size Limit

JSON and URL-encoded request bodies are limited to **50 MB** to support profile picture uploads.

---

## 7. Server Bootstrap

**File:** `src/app.ts`

On startup, the application:

1. Creates an Express application and HTTP server
2. Applies middleware:
   - `express.json()` — JSON body parsing (50 MB limit)
   - `express.urlencoded()` — URL-encoded body parsing
   - `body-parser` — additional JSON parsing
   - `cors` — cross-origin resource sharing
   - Custom headers middleware (Content-Type, Access-Control headers)
3. Registers all API routes via `routes(app)`
4. Connects to MongoDB using Mongoose
5. Listens on port 3000

---

## 8. Authentication & Authorization

### 8.1 Overview

The system uses **JSON Web Tokens (JWT)** for stateless authentication. Most API endpoints require a valid token passed via the `checkToken` middleware.

### 8.2 Token Middleware

**File:** `src/auth/authService.ts`

The middleware extracts the token from (in priority order):

1. `req.body.token`
2. `req.query.token`
3. `req.headers["x-access-token"]`
4. `req.headers["authorization"]`

If the token is missing → **403 Forbidden**  
If the token is invalid/expired → **401 Unauthorized**

On success, the decoded payload is attached to `req.user`.

### 8.3 Login

**Endpoint:** `POST /api/user/login`  
**Auth Required:** No

**Request Body:**
```json
{
  "userEmail": "admin@example.com",
  "userPassword": "password123"
}
```

**Logic:**
1. Finds a worker record matching email + password
2. Rejects users with `userRole === 'worker'` (field workers cannot access admin panel)
3. For `client_access` role, extracts `clientAccessId` from `selectedClientRoleManager`
4. Signs a JWT (7-day expiry) containing:
   - `userName` (email)
   - `userPassword`
   - `workerRole`
   - `clientAccessId`
5. Returns user profile + token

**Success Response (200):**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "admin@example.com",
  "workerId": "64abc123...",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "67055dbd3d89727691ff56e5",
  "workerRole": "owner",
  "clientAccessId": "all"
}
```

### 8.4 Signup (Worker Activation)

**Endpoint:** `POST /api/user/signup`  
**Auth Required:** No

Allows invited workers to set their password on an existing worker record (created by an admin).

**Request Body:**
```json
{
  "userEmail": "worker@example.com",
  "userPassword": "newpassword"
}
```

**Logic:**
1. Looks up worker by email
2. If no worker found → updates/creates password on matching email
3. If worker exists with no password or non-worker role → sets password
4. If worker already registered with role `worker` → rejects with 400

### 8.5 Get User Detail (Pre-Signup Check)

**Endpoint:** `GET /api/user/getUserDetail?userEmail=worker@example.com`  
**Auth Required:** No

Returns the worker record for a given email (used by the signup page to verify the invite).

### 8.6 User Roles

| Role | Description |
|------|-------------|
| `owner` | Full system access |
| `coordinator` | Event scheduling and worker management |
| `coordinator_hide_rates` | Coordinator without pay rate visibility |
| `readonly_coordinator` | Read-only access to scheduling |
| `readonly_coordinator_hide_rates` | Read-only without pay rates |
| `tablet_timeclock_manager` | Timeclock tablet management |
| `client_access` | Restricted to a single client's data |
| `worker` | Field worker (cannot log into admin panel) |

---

## 9. API Reference

All authenticated endpoints require a valid JWT token in the request header.

### 9.1 User / Authentication (`/api/user`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/user/signup` | No | Activate worker account (set password) |
| POST | `/api/user/login` | No | Authenticate and receive JWT |
| GET | `/api/user/getUserDetail` | No | Get worker record by email (pre-signup) |

---

### 9.2 Workers (`/api/worker`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/worker/addWorker` | Yes | Create a new worker |
| GET | `/api/worker/:id/getWorkers` | Yes | Get workers (filterable by client/position) |
| GET | `/api/worker/getAllWorkers` | Yes | Get all workers (sorted by name) |
| GET | `/api/worker/:id/getWorkerById` | Yes | Get single worker with tags |
| POST | `/api/worker/sendEmail` | Yes | Send invitation email to worker |
| PUT | `/api/worker/:id/archiveStatus` | Yes | Toggle worker archived status |
| PUT | `/api/worker/:id/updateWorkerById` | Yes | Update worker profile |
| GET | `/api/worker/:id/getWorkersRoleManagerList` | Yes | Get workers with management roles |
| GET | `/api/worker/getLoggedinUser` | Yes | Get currently logged-in user details |
| GET | `/api/worker/getPositionsWithWorkerCount` | Yes | Get position list with worker counts |

**Query Parameters for `getWorkers`:**
- `clientIds` — filter by client ID(s)
- `positionIds` — filter by position ID(s)

**Create Worker Request Body (key fields):**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "phoneNumber": "555-0100",
  "userId": "67055dbd3d89727691ff56e5",
  "userRole": "Worker (No special permissions)",
  "workerPositions": [
    {
      "_id": "position-id",
      "positionName": "Server",
      "positionRate": "15.00",
      "isActive": true
    }
  ],
  "workerTags": [
    { "_id": "tag-id", "tagName": "Food Handler Certified" }
  ]
}
```

---

### 9.3 Clients (`/api/client`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/client/addClient` | Yes | Create a new client |
| GET | `/api/client/:id/getAllClients` | Yes | Get all clients (role-filtered) |
| GET | `/api/client/:id/getClientById` | Yes | Get client by ID |
| PUT | `/api/client/:id/updateClientById` | Yes | Update client details |
| PUT | `/api/client/:id/archiveStatus` | Yes | Toggle client archived status |

**Client Model Key Fields:**
- `clientName`, `mainContact`, `phoneNumber`, `mainContactEmail`
- `address`, `city`, `state`, `zipCode`, `timeZone`
- `positionsRate[]` — pay/bill rates per position for this client
- `resPrefWorker[]` — preferred worker list with status
- `archived` — soft delete flag

---

### 9.4 Positions (`/api/position`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/position/addNewPosition` | Yes | Create a new position |
| GET | `/api/position/:id/getPositions` | Yes | Get all positions |
| GET | `/api/position/:id/getPositionsById` | Yes | Get position by ID |
| PUT | `/api/position/:id/updatePositionById` | Yes | Update position |
| PUT | `/api/position/:id/archiveStatus` | Yes | Toggle position archived status |

**Position Model Key Fields:**
- `positionName`, `positionDiscription`
- `supervisorAccess`, `overTimeCheck`, `specialPayCodeCheck`
- `minPaidHours`, `qualifiedWorkers[]`
- `archived`

---

### 9.5 Tags (`/api/tag`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/tag/addTag` | Yes | Create a new tag |
| GET | `/api/tag/:id/getTags` | Yes | Get all tags with worker counts |
| GET | `/api/tag/:id/getTagByTagId` | Yes | Get tag by ID with linked workers |
| PUT | `/api/tag/:id/updateTagbyId` | Yes | Update tag and re-link workers |
| PUT | `/api/tag/:id/archiveStatus` | Yes | Toggle tag archived status |

Tags represent worker qualifications (e.g., "Food Handler Certified", "Bartending License"). Worker-tag relationships are stored in the `WorkerTag` junction collection.

---

### 9.6 Events (`/api/event`)

This is the largest and most complex module, handling all scheduling logic.

#### Event CRUD

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/event/addEvent` | Yes | Create a new event |
| POST | `/api/event/addEventAvailability` | Yes | Create availability event |
| POST | `/api/event/updateEventAvailability` | Yes | Add workers to availability event |
| GET | `/api/event/:id` | Yes | Get event by ID (fully populated) |
| POST | `/api/event/` | Yes | Get events by date |
| POST | `/api/event/eventsAndShifts` | Yes | Get events/shifts by date (broader) |
| DELETE | `/api/event/:id` | Yes | Archive event (soft delete) |
| PUT | `/api/event/:id/restoreEvent` | Yes | Restore archived event |
| DELETE | `/api/event/deleteAvailability/:id` | Yes | Hard delete availability event |
| POST | `/api/event/duplicateEvent` | Yes | Duplicate event to new dates |
| POST | `/api/event/totalEvents` | Yes | Count events in a month |
| GET | `/api/event/eventCountsPerClient` | Yes | Event count grouped by client |
| POST | `/api/event/search` | Yes | Search clients by name, return events |

#### Event Notes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| PUT | `/api/event/:id/workerInstructions` | Yes | Update worker instructions |
| PUT | `/api/event/:id/adminNotes` | Yes | Update admin notes |

#### Shift Management

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/event/:id/addShift` | Yes | Add one empty shift to event |
| POST | `/api/event/:id/addShifts` | Yes | Add multiple shifts to event |
| PUT | `/api/event/:id/addShift` | Yes | Update single shift / assign worker |
| PUT | `/api/event/:id/addShifts` | Yes | Bulk update shifts in event |
| PUT | `/api/event/:id/removeWorker` | Yes | Remove worker from a shift |
| POST | `/api/event/:id/delShifts` | Yes | Delete shifts from event |

**Create Event Request Body:**
```json
{
  "client": "64abc123clientId",
  "user": "64abc123userId",
  "startTime": "2026-07-22T08:00:00.000Z",
  "endTime": "2026-07-22T18:00:00.000Z"
}
```

**Get Events by Date Request Body:**
```json
{
  "date": "2026-07-22"
}
```

**Duplicate Event Request Body:**
```json
{
  "eventId": "64abc123eventId",
  "newDates": ["2026-07-23", "2026-07-24"],
  "duplicateWorkers": "yes"
}
```

**Business Rules:**
- Only one active (non-archived) event per client per calendar day
- Availability events use `type: 'availability'` and track `selectedWorkers` with response status
- Archiving an event clears all shift worker assignments
- Restoring checks for date conflicts before un-archiving

---

### 9.7 Settings (`/api/settings`)

All settings operate on a single hardcoded document ID (`677a6f7a4c9a1f74cf939062`).

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/settings/` | Yes | Get all settings |
| PUT | `/api/settings/companyInfo` | Yes | Update company information |
| PUT | `/api/settings/logo` | Yes | Update company logo |
| PUT | `/api/settings/mainContact` | Yes | Update main contact |
| PUT | `/api/settings/timeAndAttendance` | Yes | Update time & attendance policies |
| PUT | `/api/settings/payrollAndBreakPolicy` | Yes | Update payroll & break policies |
| PUT | `/api/settings/overtimeRules` | Yes | Update overtime rules |
| PUT | `/api/settings/viewSettings` | Yes | Update calendar view settings |
| PUT | `/api/settings/notificationPreferences` | Yes | Update notification preferences |
| PUT | `/api/settings/workerPrivacy` | Yes | Update worker privacy policies |
| PUT | `/api/settings/timesheetPDF` | Yes | Update timesheet PDF settings |
| PUT | `/api/settings/scheduling` | Yes | Update scheduling policies |
| PUT | `/api/settings/eventDefaults` | Yes | Update event default values |
| PUT | `/api/settings/subscriptionSettings` | Yes | Update subscription email settings |

**Settings Sections:**
- **companyInfo** — name, address, phone, timezone
- **mainContact** — contact person details
- **timeAndAttendace** — clock-in policies, geofence, auto clock-out
- **payrollAndBreakPolicy** — pay codes, minimum hours, break rules
- **overtimeRules** — work week start, daily/weekly OT thresholds
- **viewSettings** — calendar start day, critical flag threshold
- **notificationPreferences** — email policies, shift/clock reminders
- **workerPrivacy** — what workers can see (pay rates, rosters, contacts)
- **timesheetPDF** — PDF export formatting options
- **scheduling** — confirmation/decline policies
- **eventDefaults** — default visibility and instructions for new events
- **subscriptionSettings** — automated email subscriptions

---

### 9.8 Dashboard View Settings (`/api/viewSettings`)

Operates on a single hardcoded document ID (`678e6cf0d16e0d5f65138187`).

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/viewSettings/` | Yes | Fetch dashboard view settings |
| PUT | `/api/viewSettings/update` | Yes | Save dashboard view settings |

**Configurable Fields:**
- `showClientName`, `showStartTime`, `showEndTime`
- `showCity`, `showState`, `showShiftSlots`
- `isViewSettingsHidden`, `isStaffingProgressHidden`
- `isTypeHidden`, `isClientHidden`

---

## 10. Data Models

### 10.1 Entity Relationship Diagram

```
┌──────────┐     ┌────────────┐     ┌──────────┐
│  WORKERS │────►│ WORKER_TAG │◄────│   TAGS   │
└────┬─────┘     └────────────┘     └──────────┘
     │                                     
     │ assignedWorkerDetails               
     ▼                                     
┌──────────┐     ┌──────────┐     ┌────────────┐
│  SHIFTS  │────►│  EVENTS  │◄────│  CLIENTS   │
└────┬─────┘     └──────────┘     └────────────┘
     │                                     
     ▼                                     
┌────────────┐
│ POSITIONS  │
└────────────┘
```

### 10.2 Workers Collection (`workers`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `firstName` | String | Yes | First name |
| `lastName` | String | Yes | Last name |
| `nickName` | String | No | Nickname |
| `pronouns` | String | No | Pronouns |
| `email` | String | Yes (unique) | Email address |
| `phoneNumber` | String | Yes | Phone number |
| `address1`, `address2` | String | No | Street address |
| `city`, `state`, `zip` | String | No | Location |
| `dateOfBirth` | String | No | Date of birth |
| `startDate` | String | No | Employment start date |
| `payrollId` | String | No | External payroll ID |
| `level` | String | No | Worker level/tier |
| `taxStatus` | String | No | Tax classification |
| `password` | String | No | Login password (plain text) |
| `emergencyContactName` | String | No | Emergency contact |
| `emergencyContactNumber` | String | No | Emergency phone |
| `notes` | String | No | Admin notes |
| `userRole` | String | No | Role (see Section 8.6) |
| `userId` | String | Yes | Parent organization ID |
| `selectedClient1Id` | String | No | Primary client association |
| `selectedClient2Id` | String | No | Secondary client association |
| `selectedClientRoleManager` | String | No | Client ID for client_access role |
| `archived` | Boolean | No | Soft delete flag |
| `profilePicture` | Object | No | Profile image data |
| `workerPositions` | Array | No | Embedded position assignments |
| `isActive` | Boolean | No | Active status |

**Embedded `workerPositions` subdocument:**

| Field | Type | Description |
|-------|------|-------------|
| `_id` | String | Position reference ID |
| `positionName` | String | Position name |
| `positionRate` | String | Pay rate |
| `positionId` | Number | Position numeric ID |
| `isActive` | Boolean | Active flag |
| `clientNo` | Number | Client number |

### 10.3 Clients Collection (`clients`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `clientName` | String | Yes | Client/venue name |
| `mainContact` | String | No | Primary contact name |
| `phoneNumber` | String | No | Phone number |
| `mainContactEmail` | String | No | Contact email |
| `workerNote` | String | No | Notes visible to workers |
| `coordinatorNote` | String | No | Internal coordinator notes |
| `userId` | String | Yes | Parent organization ID |
| `address`, `address2` | String | No | Street address |
| `city`, `state`, `zipCode` | String | No | Location |
| `parkingType` | String | No | Parking information |
| `payCode` | String | No | Pay code |
| `mapRadious` | String | No | Geofence radius |
| `mainContactFullName` | String | No | Full contact name |
| `locationContactEmail` | String | No | Location-specific email |
| `locationWorkerNote` | String | No | Location worker notes |
| `locationAdminNote` | String | No | Location admin notes |
| `timeZone` | String | No | IANA timezone (e.g., `America/Los_Angeles`) |
| `positionsRate` | Array | No | Position pay/bill rates for this client |
| `resPrefWorker` | Array | No | Preferred workers with status |
| `archived` | Boolean | No | Soft delete flag |

### 10.4 Positions Collection (`positions`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `userId` | String | Yes | Parent organization ID |
| `positionName` | String | Yes | Position name |
| `positionDiscription` | String | No | Description |
| `supervisorAccess` | Boolean | No | Supervisor access flag |
| `overTimeCheck` | Boolean | No | Overtime eligibility |
| `specialPayCodeCheck` | Boolean | No | Special pay code flag |
| `minPaidHours` | String | No | Minimum paid hours |
| `isActive` | Boolean | No | Active status |
| `qualifiedWorkers` | Array | No | Workers qualified for this position |
| `archived` | Boolean | No | Soft delete flag |

### 10.5 Tags Collection (`tags`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `tagName` | String | Yes | Tag/qualification name |
| `userId` | String | Yes | Parent organization ID |
| `isActive` | Boolean | No | Active status |
| `archived` | Boolean | No | Soft delete flag |
| `workersLength` | Number | No | Computed worker count (runtime) |

### 10.6 WorkerTag Junction Collection (`workertags`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `tag_id` | ObjectId (ref: tags) | Yes | Tag reference |
| `worker_id` | ObjectId (ref: workers) | Yes | Worker reference |

### 10.7 Events Collection (`events`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `client` | ObjectId (ref: clients) | Yes | Client reference |
| `user` | ObjectId (ref: users) | Yes | Creating user reference |
| `startTime` | Date | Yes | Event start datetime |
| `endTime` | Date | Yes | Event end datetime |
| `type` | String | Yes | `event` or `availability` (default: `event`) |
| `selectedWorkers` | Array | No | Workers for availability events |
| `shifts` | Array | No | Shift subdocuments |
| `workerInstructions` | String | No | Instructions for workers |
| `adminNotes` | String | No | Internal admin notes |
| `archived` | Boolean | Yes | Soft delete flag (default: `false`) |
| `activityFeed` | Array | No | Audit trail entries |
| `createdAt` | Date | Auto | Creation timestamp |
| `updatedAt` | Date | Auto | Last update timestamp |

**Shift Subdocument:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Auto | Unique shift ID |
| `position` | ObjectId (ref: positions) | Yes | Position for this shift |
| `startTime` | Date | Yes | Shift start time |
| `endTime` | Date | Yes | Shift end time |
| `assignedWorkerDetails` | Array | No | Worker assignments |
| `instructions` | String | No | Shift-specific instructions |

**Assigned Worker Detail Subdocument:**

| Field | Type | Description |
|-------|------|-------------|
| `assignedWorker` | ObjectId (ref: workers) | Worker reference |
| `workerStatus` | String (enum) | `assigned`, `requested`, `confirmed`, `manuallyConfirmed`, `declined` |
| `assignedAt` | Date | When worker was assigned |
| `requestedAt` | Date | When request was sent |
| `confirmedAt` | Date | When worker confirmed |
| `manuallyConfirmedAt` | Date | When admin manually confirmed |
| `declinedAt` | Date | When worker declined |
| `manuallyDeclinedAt` | Date | When admin manually declined |

**Activity Feed Entry:**

| Field | Type | Description |
|-------|------|-------------|
| `date` | Date | When the action occurred |
| `user` | ObjectId (ref: workers) | Who performed the action |
| `type` | String | Action type (see Section 14) |
| `position` | ObjectId (ref: positions) | Related position |
| `oldPosition` | ObjectId (ref: positions) | Previous position (if changed) |
| `worker` | ObjectId (ref: workers) | Related worker |
| `qty` | Number | Quantity (for bulk shift operations) |
| `details` | Object | Additional action details |

---

## 11. Core Business Workflows

### 11.1 Worker Onboarding

```
Admin creates worker record
        │
        ▼
Admin sends invitation email (POST /api/worker/sendEmail)
        │
        ▼
Worker receives email with signup link
        │
        ▼
Worker visits signup page (GET /api/user/getUserDetail)
        │
        ▼
Worker sets password (POST /api/user/signup)
        │
        ▼
Worker account activated
```

### 11.2 Event Scheduling

```
Create Event (POST /api/event/addEvent)
  └── Validates: one event per client per day
        │
        ▼
Add Shifts (POST /api/event/:id/addShifts)
  └── Each shift: position + start/end time + instructions
        │
        ▼
Assign Workers (PUT /api/event/:id/addShift)
  └── Worker status: assigned → requested → confirmed/declined
        │
        ▼
Manage Event
  ├── Update instructions (PUT /api/event/:id/workerInstructions)
  ├── Update admin notes (PUT /api/event/:id/adminNotes)
  ├── Duplicate to new dates (POST /api/event/duplicateEvent)
  └── Archive when complete (DELETE /api/event/:id)
```

### 11.3 Shift Worker Status Flow

```
┌──────────┐    assign     ┌──────────┐   send request   ┌───────────┐
│ (empty)  │─────────────►│ assigned │─────────────────►│ requested │
└──────────┘              └──────────┘                  └─────┬─────┘
                                                              │
                                         ┌────────────────────┼────────────────────┐
                                         ▼                    ▼                    ▼
                                  ┌───────────┐      ┌──────────────┐     ┌──────────┐
                                  │ confirmed │      │ manually     │     │ declined │
                                  └───────────┘      │ confirmed    │     └──────────┘
                                                     └──────────────┘
```

### 11.4 Availability Events

Availability events (`type: 'availability'`) are used to poll workers about their availability:

1. Create availability event (`POST /api/event/addEventAvailability`)
2. Select workers to poll (`selectedWorkers` array)
3. Workers respond with `available`, `pending`, or `unavailable`
4. Update responses (`POST /api/event/updateEventAvailability`)

### 11.5 Event Duplication

When duplicating an event:

1. Original event is fetched with populated shifts
2. Shifts are grouped by position + time for activity feed
3. For each target date:
   - Checks for existing non-archived event on that date
   - Creates new event with adjusted shift times
   - Optionally copies worker assignments (`duplicateWorkers: 'yes'`)
   - Resets worker statuses (confirmed → assigned)

### 11.6 Archive & Restore

**Archive:**
- Sets `archived: true`
- Clears all `assignedWorkerDetails` from every shift
- Event remains in database but hidden from calendar

**Restore:**
- Checks no other active event exists for same client on same date
- Sets `archived: false`
- Worker assignments are NOT restored (must be re-assigned)

---

## 12. Role-Based Access Control

### 12.1 `client_access` Role

Users with the `client_access` role have a restricted view scoped to a single client. The `clientAccessId` is stored in the JWT and checked in controllers:

**Workers:** Filtered by `selectedClient1Id` or `selectedClient2Id` matching `clientAccessId`

**Clients:** Only the client matching `clientAccessId` is returned

**Events:** Only events for the matching client are returned

**Search:** Client name search is restricted to the allowed client

### 12.2 `worker` Role

Workers with role `worker` are blocked from logging into the admin panel. They can only activate their account via the signup flow.

### 12.3 Management Roles

The `getWorkersRoleManagerList` endpoint returns workers whose role is NOT `Worker (No special permissions)`, used for populating role/manager dropdowns in the UI.

---

## 13. Email Integration

### 13.1 Configuration

Email is sent via **Nodemailer** using Gmail SMTP:

- **Host:** `smtp.gmail.com`
- **Port:** 587 (TLS)
- **From:** `"IGT Staffing" <noreply@staffgenius.com>`

### 13.2 Invitation Email

**Trigger:** `POST /api/worker/sendEmail`

**Content:** HTML email with:
- Staff Genius branding
- Personalized invitation message
- "Activate Your Account" button linking to signup page
- App store download badges

**Template variables:**
- `${email.email}` — recipient email address (used in signup link)

---

## 14. Activity Feed & Audit Trail

Every significant action on an event is recorded in the `activityFeed` array.

### 14.1 Activity Types

| Type | Description |
|------|-------------|
| `newEventCreated` | Event was created |
| `newShiftCreated` | Shift(s) added to event |
| `eventModified_WI` | Worker instructions updated |
| `eventModified_AN` | Admin notes updated |
| `shiftModified` | Shift details changed (time, position, quantity) |
| `workerAssigned` | Worker assigned to shift |
| `workerRequested` | Shift request sent to worker |
| `workerConfirmed` | Worker confirmed shift |
| `workerManuallyConfirmed` | Admin manually confirmed for worker |
| `workerDeclined` | Worker declined shift |
| `workerManuallyDeclined` | Admin manually declined for worker |
| `workerCallOut` | Worker called out |
| `workerRemoved` | Worker removed from shift |
| `workerUnrequested` | Request withdrawn from worker |

### 14.2 Activity Entry Structure

```json
{
  "date": "2026-07-22T10:30:00.000Z",
  "user": "676e18bbaf7aeed23c69d403",
  "type": "newShiftCreated",
  "position": "64abc123positionId",
  "oldPosition": "64abc123positionId",
  "qty": 3,
  "details": {
    "startTime": "2026-07-22T08:00:00.000Z",
    "endTime": "2026-07-22T16:00:00.000Z",
    "instructions": "Arrive 15 minutes early"
  }
}
```

---

## 15. Error Handling & Response Format

### 15.1 Standard Success Response

```json
{
  "status": "success",
  "message": "Description of what happened",
  "data": { }
}
```

### 15.2 Standard Error Response

```json
{
  "status": "error",
  "message": "Description of the error"
}
```

### 15.3 HTTP Status Codes Used

| Code | Usage |
|------|-------|
| 200 | Success |
| 201 | Resource created (shifts) |
| 400 | Validation error, business rule violation |
| 401 | Invalid/expired JWT token |
| 403 | Missing JWT token |
| 404 | Resource not found |
| 409 | Conflict (duplicate email) |
| 500 | Internal server error |

### 15.4 Known Inconsistencies

- Some error paths call `res.status()` without a status code argument
- Some catch blocks silently swallow errors without sending a response
- Mixed use of `res.send()`, `res.json()`, and `res.status().json().end()`

---

## 16. Known Limitations & Technical Debt

| Area | Issue | Impact |
|------|-------|--------|
| **Passwords** | Stored and compared as plain text | Critical security risk |
| **JWT payload** | Contains plaintext password | Token leakage exposes credentials |
| **Secrets** | DB URI, JWT key, SMTP creds hardcoded in source | Credential exposure via source control |
| **CORS** | Allows all origins (`*`) | CSRF risk in production |
| **Single-tenant** | Settings and view settings use hardcoded document IDs | Cannot support multiple organizations |
| **No tests** | Test script is a placeholder | No automated quality assurance |
| **Mixed imports** | `import` and `require` used interchangeably | Inconsistent code style |
| **No input validation** | No schema validation library (e.g., Joi, Zod) | Invalid data can reach database |
| **No rate limiting** | No request throttling | Vulnerable to brute force |
| **No logging framework** | Uses `console.log` only | Difficult to debug in production |
| **bcryptjs imported but unused** | Password hashing library present but not applied | Missed security implementation |
| **Hardcoded user IDs** | Activity feed uses fixed user ID strings | Incorrect audit attribution |
| **Hardcoded userId in login** | Login response returns fixed `userId` | May cause multi-tenant issues |

---

## 17. Security Recommendations

### 17.1 Immediate (Critical)

1. **Hash passwords** — Use `bcryptjs` (already a dependency) to hash on signup and compare on login
2. **Remove password from JWT** — Store only `userId`, `email`, and `role` in the token payload
3. **Move secrets to environment variables** — MongoDB URI, JWT secret, SMTP credentials
4. **Restrict CORS** — Allow only the frontend domain(s)

### 17.2 Short-Term

5. **Add input validation** — Use Joi or Zod to validate request bodies
6. **Add rate limiting** — Protect login endpoint from brute force
7. **Implement proper error handling** — Consistent error responses, no silent failures
8. **Add request logging** — Use Winston or Pino for structured logging

### 17.3 Long-Term

9. **Multi-tenancy** — Replace hardcoded document IDs with tenant-scoped queries
10. **Add automated tests** — Unit tests for controllers, integration tests for API
11. **API documentation** — Generate OpenAPI/Swagger spec from routes
12. **Refresh tokens** — Implement token refresh mechanism instead of 7-day static tokens
13. **Role-based middleware** — Centralize role checks instead of per-controller logic

---

## 18. Appendix

### 18.1 MongoDB Collections Summary

| Collection | Model File | Description |
|-----------|-----------|-------------|
| `workers` | `worker-model.ts` | Staff members and admin users |
| `clients` | `client-model.ts` | Client venues/locations |
| `positions` | `position-model.ts` | Job position types |
| `tags` | `tag-model.ts` | Worker qualification tags |
| `workertags` | `workerTag.ts` | Worker-tag many-to-many junction |
| `events` | `event-model.ts` | Scheduled events and shifts |
| `settings` | `settings-model.ts` | Company-wide configuration |
| `view-settings` | `dvs-model.ts` | Dashboard display preferences |
| `users` | `signup-model.ts` | Legacy signup model (largely unused) |

### 18.2 Route Registry

**File:** `src/route.ts`

```typescript
app.use('/api/user',         require('./api/signup'));
app.use('/api/worker',       require('./api/worker'));
app.use('/api/client',       require('./api/client'));
app.use('/api/tag',          require('./api/tag'));
app.use('/api/position',     require('./api/position'));
app.use('/api/event',        require('./api/event'));
app.use('/api/settings',     require('./api/settings'));
app.use('/api/viewSettings', require('./api/dashboard-view-settings'));
```

### 18.3 Dependencies

**Production:**
- `cors` — Cross-origin resource sharing
- `express` — Web framework
- `jsonwebtoken` — JWT creation and verification
- `luxon` — Timezone-aware date/time handling
- `mongoose` — MongoDB ODM
- `nodemailer` — Email sending
- `nodemon` — Development auto-reload

**Development:**
- `@types/bcryptjs`, `@types/express` — TypeScript type definitions
- `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser` — ESLint for TypeScript
- `eslint` — Code linting
- `ts-node` — TypeScript execution
- `typescript` — TypeScript compiler

### 18.4 Timezone Handling

The system uses **Luxon** for timezone operations. Client records store an IANA timezone string (e.g., `America/Los_Angeles`). When fetching an event by ID, the API returns timezone abbreviation information derived from the client's configured timezone.

### 18.5 Glossary

| Term | Definition |
|------|-----------|
| **Event** | A scheduled work assignment for a client on a specific date |
| **Shift** | A time-bounded work slot within an event, tied to a position |
| **Position** | A job role type (e.g., Server, Bartender, Security) |
| **Tag** | A qualification or certification label assigned to workers |
| **Client** | A venue or business where events take place |
| **Worker** | A staff member who can be assigned to shifts |
| **Availability Event** | A special event type used to poll worker availability |
| **Activity Feed** | An audit log of all changes made to an event |
| **Archive** | Soft-delete mechanism that hides records without deleting them |

---

*End of Document*
