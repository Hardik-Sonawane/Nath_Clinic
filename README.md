<a name="readme-top"></a>

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0ea5e9,100:14b8a6&height=180&section=header&text=Nath%20Dental%20Care&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Book%20smarter.%20Smile%20brighter.&descSize=18&descAlignY=60" alt="Nath Dental Care banner" width="100%"/>

**A full-stack clinic website for Nath Dental Care in Shevgaon, Maharashtra.**<br/>
Patients browse services and book appointments online. Staff manage content from a dedicated admin panel.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_Website-0ea5e9?style=for-the-badge)](https://nathclinicfront.vercel.app/)
[![Frontend](https://img.shields.io/badge/Frontend-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://nathclinicfront.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](#-deployment)

<br/>

<a href="#-screenshots">Screenshots</a> ·
<a href="#-features">Features</a> ·
<a href="#-architecture">Architecture</a> ·
<a href="#-project-structure">Structure</a> ·
<a href="#-api-overview">API</a> ·
<a href="#-getting-started">Get Started</a> ·
<a href="#-deployment">Deployment</a>

</div>

<details>
<summary>📑 Table of contents</summary>

1. [About](#-about)
2. [Screenshots](#-screenshots)
3. [Features](#-features)
4. [Tech stack](#-tech-stack)
5. [Architecture](#-architecture)
6. [Project structure](#-project-structure)
7. [API overview](#-api-overview)
8. [Getting started](#-getting-started)
9. [Deployment](#-deployment)
10. [Author](#-author)

</details>

---

## 💡 About

Nath Dental Care is a single codebase with three apps: a patient-facing website, an admin dashboard, and a REST API. The website and the admin panel both read and write through the same backend, so content changes made by staff show up on the live site.

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 📸 Screenshots

<div align="center">

| 🏠 Home | 🦷 Services |
|:---:|:---:|
| <img src="docs/screenshots/home.png" alt="Home page" width="480"/> | <img src="docs/screenshots/services.png" alt="Services section" width="480"/> |

| 🖼️ Gallery and stats | 📅 Booking (login required) |
|:---:|:---:|
| <img src="docs/screenshots/gallery.png" alt="Gallery section" width="480"/> | <img src="docs/screenshots/booking.png" alt="Appointment booking" width="480"/> |

| 🔐 Patient sign in |
|:---:|
| <img src="docs/screenshots/auth.png" alt="Sign in page" width="480"/> |

</div>

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## ✨ Features

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🌐 Patient website</h3>
      One-page site with Hero, About, Services, Gallery, Results, Testimonials, Why Us, FAQ, Promotions and Contact sections.
    </td>
    <td width="33%" valign="top">
      <h3>📅 Online booking</h3>
      Appointment section with a date picker and time slots.
    </td>
    <td width="33%" valign="top">
      <h3>👤 Accounts</h3>
      Sign in / sign up page and a profile menu in the navbar.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>🛠️ Admin panel</h3>
      Separate React dashboard for managing site content.
    </td>
    <td valign="top">
      <h3>🔐 Secure admin login</h3>
      Email and password, followed by a one-time code sent by email. JWT-protected admin routes.
    </td>
    <td valign="top">
      <h3>☁️ Cloud data</h3>
      MongoDB Atlas storage. Empty collections are filled with default content on startup.
    </td>
  </tr>
</table>

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 🛠️ Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=nextjs,react,ts,vite,nodejs,express,mongodb,vercel&perline=8" alt="Tech stack icons"/>

</div>

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 14, React 18, TypeScript, Framer Motion, react-datepicker, react-scroll, react-icons |
| **Admin panel** | React 18, Vite, TypeScript, React Router |
| **Backend** | Node.js, Express, Mongoose, JWT, bcryptjs, Nodemailer, Multer |
| **Database** | MongoDB Atlas |
| **Hosting** | Vercel (frontend), Render (backend) |

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 🧱 Architecture

```mermaid
flowchart LR
    P([👤 Patient]) --> W["🌐 Website<br/>Next.js · Vercel"]
    S([🧑‍⚕️ Clinic staff]) --> D["🛠️ Admin Panel<br/>React + Vite"]
    W -->|REST /api| B["⚙️ Backend API<br/>Express · Render"]
    D -->|REST /api| B
    B --> M[("🍃 MongoDB Atlas")]
```

**Admin login flow**

```mermaid
sequenceDiagram
    participant A as Admin
    participant B as Backend
    A->>B: POST /api/auth/request-otp (email, password)
    B-->>A: One-time code sent by email
    A->>B: POST /api/auth/verify-otp (email, code)
    B-->>A: JWT for admin requests
```

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 📁 Project structure

```
Dentist_web1/
├── frontend/                      # Next.js patient website (port 3000)
│   ├── public/
│   │   └── assets/
│   │       ├── gallery/           # clinic photos
│   │       └── results/           # treatment result photos
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx           # home page, assembles all sections
│   │   │   ├── globals.css
│   │   │   ├── auth/
│   │   │   │   ├── page.tsx       # sign in / sign up
│   │   │   │   └── auth.module.css
│   │   │   └── api/
│   │   │       └── content/
│   │   │           └── route.ts
│   │   ├── components/            # each has a matching *.module.css
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── BookAppointment.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── Results.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── WhyUs.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── Promotions.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── UserProfile.tsx
│   │   │   ├── ProfileModal.tsx
│   │   │   ├── RecordsModal.tsx
│   │   │   └── CustomCursor.tsx
│   │   └── context/
│   │       └── AuthContext.tsx
│   ├── next.config.js
│   ├── tsconfig.json
│   ├── vercel.json
│   ├── package.json
│   ├── START_WEBSITE.bat          # Windows helper scripts
│   ├── install.bat
│   ├── run_install.js
│   ├── setup.ps1
│   └── make_zip.ps1
│
├── admin_panel/                   # Vite + React admin dashboard (port 5174)
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── api/
│       │   ├── authApi.ts
│       │   ├── backendApi.ts
│       │   ├── contentApi.ts
│       │   └── syncApi.ts
│       ├── components/
│       │   ├── PageShared.tsx
│       │   └── ProtectedRoute.tsx
│       ├── config/
│       │   ├── permissions.ts
│       │   └── users.ts
│       ├── context/
│       │   ├── AuthContext.tsx
│       │   └── ContentContext.tsx
│       ├── layouts/
│       │   └── DashboardLayout.tsx
│       ├── lib/
│       │   ├── id.ts
│       │   └── storage.ts
│       ├── pages/
│       │   ├── LoginPage.tsx
│       │   ├── DashboardHome.tsx
│       │   ├── AppointmentsPage.tsx
│       │   ├── AboutPage.tsx
│       │   ├── ServicesPage.tsx
│       │   ├── GalleryPage.tsx
│       │   ├── ResultsPage.tsx
│       │   ├── TestimonialsPage.tsx
│       │   ├── OffersPage.tsx
│       │   └── GetInTouchPage.tsx
│       ├── styles/
│       │   ├── global.css
│       │   ├── pageShared.ts
│       │   └── theme.ts
│       └── types/
│           ├── auth.ts
│           └── content.ts
│
└── backend/                       # Express API (port 5001)
    ├── package.json
    ├── data/
    │   └── content.json
    ├── START_BACKEND.bat
    ├── INSTALL_MONGODB_DEPS.bat
    ├── test_mongo.js
    └── src/
        ├── index.js               # server entry, routes, CORS
        ├── lib/
        │   ├── db.js              # MongoDB connection
        │   ├── seed.js            # default content on first run
        │   ├── otp.js             # email one-time codes
        │   ├── users.js
        │   └── store.js
        ├── middleware/
        │   └── auth.js            # JWT check
        ├── models/                # Mongoose schemas
        │   ├── Appointment.js
        │   ├── BookingConfig.js
        │   ├── Contact.js
        │   ├── Doctor.js
        │   ├── Faq.js
        │   ├── Gallery.js
        │   ├── GalleryStat.js
        │   ├── Offer.js
        │   ├── Result.js
        │   ├── Service.js
        │   └── Testimonial.js
        └── routes/
            ├── appointments.js
            ├── auth.js
            ├── bookingConfig.js
            ├── contact.js
            ├── doctors.js
            ├── faq.js
            ├── gallery.js
            ├── offers.js
            ├── results.js
            ├── services.js
            ├── stats.js
            └── testimonials.js
```

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 🔌 API overview

Base URL (local): `http://localhost:5001`

| Endpoint | Purpose |
|---|---|
| `/api/health` | Health check |
| `/api/auth` | Admin login (email OTP) |
| `/api/appointments` | Appointment bookings |
| `/api/booking-config` | Booking settings |
| `/api/doctors` | Doctors |
| `/api/services` | Services |
| `/api/gallery` | Gallery images |
| `/api/results` | Treatment results |
| `/api/testimonials` | Testimonials |
| `/api/faq` | FAQ entries |
| `/api/offers` | Promotions / offers |
| `/api/stats` | Site stats |
| `/api/contact` | Contact messages |

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## 🚀 Getting started

**Requirements:** Node.js and a MongoDB Atlas database. Start the backend first.

<details open>
<summary><b>1️⃣ Backend</b> (port 5001)</summary>

```bash
cd Dentist_web1/backend
npm install
npm run dev      # or: npm start
```

Check it: `GET http://localhost:5001/api/health`

</details>

<details>
<summary><b>2️⃣ Frontend</b> (port 3000)</summary>

```bash
cd Dentist_web1/frontend
npm install
npm run dev
```

Open http://localhost:3000

</details>

<details>
<summary><b>3️⃣ Admin panel</b> (port 5174)</summary>

```bash
cd Dentist_web1/admin_panel
npm install
npm run dev
```

Open http://localhost:5174

</details>

<details>
<summary><b>🔑 Environment variables</b></summary>

Set these for each app in your local environment or hosting dashboard. Use your own values and never commit secrets.

**Backend** (`Dentist_web1/backend`)

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string (required) |
| `PORT` | API port, defaults to `5001` |
| `JWT_SECRET` | Secret used to sign auth tokens. Set your own value. |
| `GMAIL_USER` | Gmail address that sends the admin login code |
| `GMAIL_APP_PASSWORD` | Gmail app password for that account |
| `FRONTEND_URL` | Deployed website URL, added to the CORS allow list |
| `ADMIN_URL` | Deployed admin panel URL, added to the CORS allow list |
| `DEVELOPER_EMAIL` | Email for the developer admin account |
| `DOCTOR_EMAIL` | Email for the doctor admin account |

**Frontend** (`Dentist_web1/frontend`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend base URL, e.g. `http://localhost:5001` locally. |

**Admin panel** (`Dentist_web1/admin_panel`)

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL. Defaults to `http://localhost:5001` if unset. |

</details>

<details>
<summary><b>📜 Available scripts</b></summary>

| Folder | Command | Description |
|---|---|---|
| frontend | `npm run dev` / `build` / `start` / `lint` | Dev server, production build, serve, lint |
| admin_panel | `npm run dev` / `build` / `preview` / `lint` | Dev server, build, preview, lint |
| backend | `npm run dev` / `start` | Run with nodemon / run with node |

</details>

<p align="right"><a href="#readme-top">⬆ back to top</a></p>

## ☁️ Deployment

| Part | Platform |
|---|---|
| Frontend | [Vercel](https://nathclinicfront.vercel.app/) |
| Backend | Render |
| Database | MongoDB Atlas |

## 👨‍💻 Author

**Hardik Sonawane**

[![GitHub](https://img.shields.io/badge/GitHub-Hardik--Sonawane-181717?style=for-the-badge&logo=github)](https://github.com/Hardik-Sonawane)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hardik--so-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/hardik-so)

<div align="center">

⭐ If this project helped you, consider giving it a star.

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0ea5e9,100:14b8a6&height=100&section=footer" alt="" width="100%"/>

</div>
