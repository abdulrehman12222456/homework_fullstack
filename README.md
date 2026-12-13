# Home-Work

Home-Work connects homes in Lahore with trusted local professionals: electricians, plumbers, carpenters, painters, AC technicians and home cleaners. The website is built from the Home-Work Figma design.

* **frontend/** React (Vite), built from small reusable components
* **backend/** Node.js, Express and MongoDB API

## What you need

1. **Node.js 18 or newer** from https://nodejs.org (check with `node -v`)
2. **MongoDB**, one of these:
   * MongoDB Community Server on your computer (with MongoDB Compass), or
   * a free MongoDB Atlas cluster at https://www.mongodb.com/atlas

## Run the project (two terminals)

### Terminal 1: backend

```bash
cd backend
npm install
cp .env.example .env        # on Windows: copy .env.example .env
```

Open `backend/.env` and set:

* `MONGODB_URI` to your MongoDB address (local default already works with MongoDB installed on your computer)
* `JWT_SECRET` to a long random text. You can make one with:
  `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

Then fill the database with the sample data from the design and start the API:

```bash
npm run seed
npm run dev
```

The API runs on http://localhost:5000. Check it at http://localhost:5000/api/health

### Terminal 2: frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Sample logins (created by `npm run seed`)

Password for every sample account: `HomeWork@123`

| Account type | Email | Phone |
|---|---|---|
| Customer | ahmed@example.com | 0300 1234567 |
| Customer | maria@example.com | 0321 7654321 |
| Professional (Hasan, Electrician) | hasan@homework.pk | 0300 2345678 |
| Professional (Bilal, Plumber) | bilal@homework.pk | 0322 4567890 |
| Professional (Usman, Carpenter) | usman@homework.pk | 0311 1234567 |
| Professional (Imran, Painter) | imran@homework.pk | 0333 1234567 |
| Professional (Fahad, AC Technician) | fahad@homework.pk | 0345 1234567 |
| Professional (Sana, Home Cleaner) | sana@homework.pk | 0306 1234567 |

On the login page, choose **Customer** or **Professional** first. Running `npm run seed` again resets all data.

## Pages

| Address | Page |
|---|---|
| `/` | Home: hero and search box |
| `/services` | All six services with live professional counts |
| `/find-workers` | Search, filter by area and service, sort |
| `/professionals/:id` | Professional profile, rates and reviews |
| `/book/:id` | Booking form (date, time, address, job details) |
| `/login` | Log in as customer or professional |
| `/signup` | Create a customer account |
| `/join` | Create a professional profile |
| `/dashboard` | Customer: upcoming visits, history, cancel |
| `/pro/dashboard` | Professional: accept or decline requests, upcoming jobs, availability |

## Folder structure

```
home-work/
├── backend/
│   ├── .env.example
│   └── src/
│       ├── server.js            starts the API after connecting to MongoDB
│       ├── app.js               Express app and security middleware
│       ├── config/              environment, database, shared lists (areas, time slots)
│       ├── models/              User, Professional, Service, Booking, Review
│       ├── controllers/         auth, catalog (services and professionals), bookings
│       ├── routes/index.js      every API route in one place
│       ├── middleware/          login check, roles, validation, rate limits, errors
│       ├── validators/          input rules for every form
│       └── seed/                sample data from the Figma design
└── frontend/
    ├── public/avatars/          professional photos
    └── src/
        ├── api/client.js        all calls to the backend
        ├── context/             logged in user, services and areas
        ├── hooks/useForm.js     form values, errors and submit state
        ├── components/
        │   ├── layout/          Navbar, Footer, Layout, ProtectedRoute
        │   ├── ui/              Button, Modal, PageHeader, InfoBox, Avatar, CheckList, Alert, Loader
        │   ├── form/            Field, Input, Select, Textarea
        │   ├── home/ services/ workers/ profile/ booking/ auth/ dashboard/
        └── pages/               one file per page
```

## API

| Method | Route | Who |
|---|---|---|
| GET | `/api/meta` | Everyone: services, areas, time slots, counts |
| GET | `/api/professionals?q=&service=&area=&sort=` | Everyone |
| GET | `/api/professionals/:id` | Everyone |
| POST | `/api/auth/register/customer` | Visitors |
| POST | `/api/auth/register/professional` | Visitors |
| POST | `/api/auth/login` | Visitors |
| POST | `/api/auth/logout` | Logged in |
| GET | `/api/auth/me` | Everyone (user is null when logged out) |
| POST | `/api/bookings` | Customers |
| GET | `/api/bookings/mine` | Logged in |
| PATCH | `/api/bookings/:id/cancel` | Customer who made the booking |
| PATCH | `/api/bookings/:id/accept`, `/decline`, `/complete` | Professional who was booked |
| PATCH | `/api/professionals/me/availability` | Professionals |

## Security in this project

* Passwords are hashed with bcrypt (12 rounds) and never sent back to the browser.
* Login uses a JWT inside an **httpOnly cookie**, so page scripts cannot read it.
* Role checks: only customers can book, only the booked professional can accept or decline, and each user sees only their own bookings.
* Every form is checked twice: in the browser and again on the server (express-validator).
* `express-mongo-sanitize` blocks MongoDB operator injection, and `helmet` adds security headers.
* Rate limits slow down password guessing (20 login or signup attempts per 15 minutes per IP).
* CORS only allows the frontend address in `CLIENT_URL`.
* Privacy: a professional sees the customer's full address and phone number only after accepting the request; the customer sees the professional's phone only after acceptance.
* The same time slot cannot be booked twice for one professional.

## Changing things

* **Areas and time slots:** `backend/src/config/constants.js`
* **Services:** `backend/src/seed/data.js`, then run `npm run seed`
* **Colors and fonts:** `frontend/src/styles/global.css` (all design colors are at the top)
* **Professional photos:** `frontend/public/avatars/`

## Going live (later)

1. Build the frontend with `npm run build` inside `frontend/`. Upload the `dist/` folder to any static host.
2. Run the backend on a Node host with `NODE_ENV=production`, a real `JWT_SECRET` and your Atlas `MONGODB_URI`.
3. If the website and API are on different domains, set `CLIENT_URL` to the website address, `COOKIE_SAME_SITE=none` (both sites need HTTPS), and build the frontend with `VITE_API_URL=https://your-api-address/api`.
