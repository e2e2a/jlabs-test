# JLabs IP & Auth Project

A full-stack Next.js 14 application with authentication, user management, IP geolocation lookup, and map visualization.

---

## Features

### Authentication

- Email/password login using NextAuth.js with Credentials Provider.
- Passwords hashed using bcrypt.
- Session handling with JWT.
- Custom NextAuth callbacks for user sessions.

### Users

- User CRUD operations.
- Seeder to prepopulate initial users.
- Password hashing on creation.

### IP & Geolocation Lookup

- Automatically fetches the client’s IP and geolocation on page load.
- Allows searching any IP address.
- Displays IP information: city, region, country, postal code, timezone, location, and organization.
- Keeps a history of searched IPs with delete option.
- Interactive map using Leaflet to visualize IP location.

### Frontend

- React 18 + Next.js 14 App Router.
- ShadCN UI components for inputs, buttons, and combobox (history search).
- Responsive design.
- Toast notifications for errors and success.

---

## Tech Stack

- **Frontend:** React, Next.js 14 (App Router), ShadCN UI, React-Leaflet
- **Backend:** Next.js API routes, NextAuth.js, MongoDB (Mongoose)
- **Validation:** Zod
- **Utilities:** bcrypt for password hashing, react-hot-toast
- **External API:** [ipinfo.io](https://ipinfo.io)

---

## Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd jlabs-test
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file in the root:

```ini
MONGO_URI="mongodb://localhost:27017/testdb"
JWT_SECRET="supersecret777"

NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXTAUTH_SECRET=someVeryStrongRandomString

IPINFO_TOKEN="your-token"

```

4. Database Seeding
```
npm run seed
```

Default seeded users:
| Email                                             | Password    |
| ------------------------------------------------- | ----------- |
| [alice@example.com](mailto:alice@example.com)     | password123 |
| [bob@example.com](mailto:bob@example.com)         | secret123   |
| [charlie@example.com](mailto:charlie@example.com) | mypassword  |

NPM Scripts
| Command                        | Description                                 |
| ------------------------------ | ------------------------------------------- |
| `npm run dev`                  | Start development server (`localhost:3000`) |
| `npm run build`                | Build the Next.js app for production        |
| `npm start`                    | Start production server                     |
| `npx ts-node seeders/index.ts` | Seed the database with default users        |
