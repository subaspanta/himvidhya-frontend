# HimVidhya

HimVidhya is a private online classroom for teachers and students. Teachers
create classes, approve who joins, post announcements, and share study
materials. Students join with a code, take part in discussions, and find
everything for a class in one place.

It is a full-stack project split into two repositories:

| Repository                                                               | What it contains                          |
| ------------------------------------------------------------------------ | ----------------------------------------- |
| [himvidhya-frontend](https://github.com/subaspanta/himvidhya-frontend) (this one) | The web application, built with Next.js   |
| [himvidhya-backend](https://github.com/subaspanta/himvidhya-backend)     | The API and data layer, built with Express and MongoDB |

There is no hosted version yet. You can run the whole project on your own
machine with the steps in [Run it locally](#run-it-locally).

**Contents:** [At a glance](#at-a-glance) ·
[Architecture](#architecture) ·
[Key flows](#key-flows) ·
[Data model](#data-model) ·
[Design decisions](#design-decisions) ·
[Run it locally](#run-it-locally) ·
[Development](#development)

## At a glance

### What people can do

| Teachers                                                | Students                                         |
| ------------------------------------------------------- | ------------------------------------------------ |
| Create, edit, archive, and restore classes              | Ask to join a class with its code                |
| Approve or reject join requests, and remove members     | See their classes, or leave one                  |
| Post announcements with files, links, and YouTube videos | Read announcements and download attachments      |
| Pin up to three important posts per class               | Discuss posts in the comments                    |
| Upload, replace, and organize study materials           | Search and download study materials              |

### What the project demonstrates

- **Full-stack design:** a separate web app and API that communicate through a
  versioned interface.
- **Security:** private files, permission checks on the server, and login
  sessions that page scripts cannot read.
- **Reliability:** safe handling of simultaneous actions, such as approving and
  rejecting the same request at once.
- **Quality:** automated tests in both repositories, with linting, type checks,
  and dependency audits on every pull request.

### Technology

| Area             | Tools                                                    |
| ---------------- | -------------------------------------------------------- |
| Web application  | Next.js 16 (App Router), React 19, TypeScript 5          |
| Interface        | Tailwind CSS 4, shadcn/ui, Radix primitives              |
| Data and state   | TanStack Query, Zustand, Axios, Zod                      |
| API              | Node.js 24, Express 4, Zod                               |
| Storage          | MongoDB with Mongoose, MinIO (S3-compatible) for files   |
| Testing          | Vitest and React Testing Library, Jest and Supertest     |
| Local setup      | Docker Compose                                           |

## Architecture

The browser talks to the API for all data and permission checks. Files are the
exception: once the API approves a transfer, the browser sends or downloads the
file directly from storage, so large files never pass through the API.

```mermaid
flowchart LR
    U["Teacher or student<br/>in a browser"]

    subgraph FE["Frontend repository"]
        W["Next.js web app"]
    end

    subgraph BE["Backend repository"]
        A["Express API<br/>/api/v1"]
    end

    subgraph DATA["Data services"]
        M[("MongoDB<br/>accounts, classes, posts")]
        S[("MinIO or S3<br/>private files")]
    end

    E["Email provider<br/>password reset codes"]

    U -->|"opens pages"| W
    U -->|"JSON requests with<br/>secure cookies"| A
    A -->|"reads and writes"| M
    A -->|"signs links and<br/>checks uploads"| S
    A -->|"sends codes"| E
    U <-->|"transfers files with<br/>short-lived links"| S
```

### Inside the web app and API

Each side is divided into layers with one job each. In the web app, components
never call the API directly. In the API, business rules and class permissions
live in services rather than in routes.

```mermaid
flowchart TB
    subgraph CLIENT["Web app"]
        direction TB
        P["Pages<br/>app/"] --> C["Components<br/>features/*/components"]
        C --> H["Hooks: loading, caching, refreshing<br/>features/*/hooks"]
        H --> F["API modules and mappers<br/>features/*/api"]
        F --> X["Shared HTTP client<br/>shared/api/axiosClient.ts"]
    end

    subgraph SERVER["API"]
        direction TB
        R["Routes"] --> MW["Middleware: login, role,<br/>rate limits, validation"]
        MW --> CT["Controllers: HTTP only"]
        CT --> SV["Services and guards:<br/>rules and class permissions"]
        SV --> MD["Mongoose models"]
    end

    CLIENT ==>|"HTTP + JSON"| SERVER
    MD --> DB[("MongoDB")]
```

- **TanStack Query** holds data that comes from the API.
- **Zustand** holds only the current session: who is logged in and whether that
  has been checked.
- **Mappers** turn API responses into the types the interface uses, so a change
  in the API stays in one place.

## Key flows

### Joining a class

A class code alone does not give access. The class teacher approves each
student.

```mermaid
sequenceDiagram
    actor S as Student
    participant A as API
    participant D as MongoDB
    actor T as Teacher

    S->>A: Ask to join with a class code
    A->>D: Save a pending request
    Note over D: Only one pending request<br/>per student and class
    A-->>S: Request sent

    T->>A: Approve or reject
    A->>A: Check that this teacher owns the class
    A->>D: Resolve the request only if still pending

    alt Approved
        A->>D: Activate class membership
        A-->>T: Student added
    else Rejected
        A-->>T: Request rejected
    else Already resolved
        A-->>T: 409 Conflict
    end
```

### Staying logged in

Logging in sets two cookies that JavaScript cannot read: an access token that
lasts 15 minutes and a refresh token that lasts 7 days. When the access token
expires, the web app renews it once and repeats the original requests, so the
user does not notice.

```mermaid
sequenceDiagram
    participant W as Web app
    participant A as API

    W->>A: Log in
    A-->>W: Access and refresh cookies

    Note over W,A: More than 15 minutes later
    W->>A: Several requests at once
    A-->>W: 401 Unauthorized
    W->>A: One shared refresh request
    alt Session is valid
        A-->>W: New access cookie
        W->>A: Repeat the original requests
        A-->>W: Data
    else Session has ended
        A-->>W: 401 Unauthorized
        W->>W: Clear the session and show login
    end
```

Changing a password ends every older session on all devices.

### Uploading a file

```mermaid
sequenceDiagram
    participant W as Browser
    participant A as API
    participant S as File storage
    participant D as MongoDB

    W->>A: Ask to upload (name, type, size)
    A->>A: Check class owner, file type, and 25 MB limit
    A-->>W: Upload link, valid for 5 minutes
    W->>S: Send the file directly
    W->>A: Confirm the upload
    A->>S: Check that the file exists
    A->>D: Save the file details
    A-->>W: File is available to the class
```

Downloads work the same way in reverse. The API checks class membership each
time before it creates a short-lived download link.

## Data model

```mermaid
erDiagram
    USERS ||--o{ CLASSES : "owns (teacher)"
    USERS ||--o{ CLASS_MEMBERS : "joins as (student)"
    CLASSES ||--o{ CLASS_MEMBERS : "has"
    USERS ||--o{ JOIN_REQUESTS : "sends"
    CLASSES ||--o{ JOIN_REQUESTS : "receives"
    CLASSES ||--o{ POSTS : "contains"
    POSTS ||--o{ ATTACHMENTS : "embeds"
    POSTS ||--o{ COMMENTS : "has"
    CLASSES ||--o{ MATERIALS : "contains"
    USERS ||--o{ POSTS : "writes"
    USERS ||--o{ COMMENTS : "writes"
    USERS ||--o{ MATERIALS : "uploads"
```

The [backend README](https://github.com/subaspanta/himvidhya-backend#data-model)
lists the main fields and the rules the database enforces.

## Design decisions

| Decision                                       | Why                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| Login tokens in HTTP-only cookies              | Scripts on the page cannot read them, which limits the damage of a script injection.  |
| Files go straight between browser and storage  | The API stays responsive, and files stay private because each link expires.           |
| Permissions enforced in the API                | The web app hides actions for convenience, but the API makes the final decision.      |
| Memberships stored separately from classes     | A student who leaves or is removed loses access while the record is kept.             |
| Code grouped by feature                        | Everything for a feature, such as posts or materials, is in one folder.               |
| Archived classes are read-only                 | Past course content remains available without accidental changes.                      |

**Outside the current scope:** assignments, grading, attendance, real-time
updates, notifications, and an administrator role.

## Run it locally

You need Node.js 24, npm 11, and Docker. Place the two repositories next to each
other:

```bash
git clone https://github.com/subaspanta/himvidhya-backend.git server
git clone https://github.com/subaspanta/himvidhya-frontend.git client
```

**1. Start the API.** This also starts MongoDB and MinIO in Docker.

```bash
cd server
npm ci
cp .env.example .env    # then fill in the values described in the backend README
docker compose up -d mongo minio minio-init
npm run dev
```

**2. Start the web app** in a second terminal. Create `client/.env.local` with:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
```

```bash
cd client
npm ci
npm run dev
```

Open `http://localhost:3000`.

To run everything in Docker instead, create `server/.env` as above, then run
this from `server/` without either `npm run dev` command:

```bash
docker compose --profile fullstack up -d
```

### Demo accounts

Fill the project with sample data from the `server/` folder:

```bash
npm run seed:demo
```

| Role    | Email                        | Password          |
| ------- | ---------------------------- | ----------------- |
| Teacher | `demo.teacher@himvidhya.app` | `DemoTeacher123!` |
| Student | `demo.student@himvidhya.app` | `DemoStudent123!` |

The login form can fill in either account for you. The sample data includes an
active class, an archived class, announcements, comments, downloadable
materials, and a join request waiting for the teacher.

**A quick tour:** log in as the teacher, approve the waiting request, and post
an announcement with a file. Then log in as the student to comment on it and
download a material.

## Development

### Project structure

```text
app/            Routes and layouts, split into (public) and (protected)
components/     Shared interface components
config/         Application constants
features/       One folder per domain: auth, classes, comments, landing, materials, posts
providers/      Application-wide providers
shared/         HTTP client, shared types, and utilities
tests/          Vitest unit and component tests
```

### Scripts

| Command               | Purpose                                           |
| --------------------- | ------------------------------------------------- |
| `npm run dev`         | Start the development server                      |
| `npm run build`       | Create a production build                         |
| `npm start`           | Serve the production build                        |
| `npm test`            | Run the tests                                     |
| `npm run lint`        | Run ESLint                                        |
| `npm run typecheck`   | Check TypeScript types                            |
| `npm run health:deps` | Audit dependencies and list outdated ones         |
| `npm run health:all`  | Run lint, type check, build, and dependency checks |

Before opening a pull request, run:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```
