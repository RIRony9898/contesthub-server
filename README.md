# 🏆 ContestHub Server

This is the backend API server for **ContestHub**, a platform for contests and creators. It provides authentication, creator management, and secure API endpoints using **Node.js**, **Express**, **MongoDB**, **JWT**, and **Stripe** integration.

## 🚀 Tech Stack

- **Node.js + Express** (ES Modules)
- **MongoDB** (Native Driver)
- **JWT Authentication**
- **Stripe** (Payment Integration)
- **Cloudinary** (File Uploads)
- **CORS, Helmet, Rate Limiting**
- **Validator, XSS Protection**

## 📁 Folder Structure

```
contesthub-server/
├── config/
│   └── security.config.mjs
├── middlewares/
│   ├── auth.middleware.mjs
│   ├── error.middleware.mjs
│   ├── rateLimit.middleware.mjs
│   └── validate.middleware.mjs
├── modules/
│   ├── admin/
│   │   ├── admin.controller.mjs
│   │   ├── admin.route.mjs
│   │   ├── admin.rules.validation.mjs
│   │   └── admin.service.mjs
│   ├── auth/
│   │   ├── login.mjs
│   │   └── logout.mjs
│   └── creator/
│       ├── creator.controller.mjs
│       ├── creator.route.mjs
│       ├── creator.rules.validation.mjs
│       └── creator.service.mjs
├── utils/
│   ├── CreateUserRole.mjs
│   ├── dangerous.mjs
│   ├── filecheck.mjs
│   ├── Rolecheck.mjs
│   ├── sanitizer.mjs
│   ├── uploadConfig.mjs
│   ├── validation.mjs
│   └── CDN/
│       └── cloudinaryUpload.mjs
├── .env
├── .gitignore
├── index.mjs
├── MongoDB.mjs
├── package.json
├── package-lock.json
├── README.md
└── vercel.json
```

## 🔐 Authentication & Authorization

- JWT-based authentication with custom middlewares
- Role-based access control (Admin, Creator, User)
- Secure routes for auth and creator modules

## 📮 API Routes

| Method | Route            | Description               |
| ------ | ---------------- | ------------------------- |
| GET    | /                | Welcome message           |
| POST   | /api/auth/login  | User login                |
| POST   | /api/auth/logout | User logout               |
| \*     | /api/creator/\*  | Creator-related endpoints |
| \*     | /api/admin/\*    | Admin-related endpoints   |

## 🛠️ Getting Started

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd contesthub-server
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret-key
STRIPE_SECRET_KEY=your-stripe-secret
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

### 3. Run the Server

```bash
npm run dev
```

The server will run on `http://localhost:5000` (or the port specified in `.env`).

## 📦 Deployment

This project is configured for deployment on **Vercel**. The `vercel.json` file handles the deployment settings.

- Use MongoDB Atlas for the database
- Set environment variables in Vercel dashboard
- Deploy using `vercel` CLI or Git integration

## 📄 License

This project is licensed under the ISC License.

---

Developed with ❤️ for ContestHub platform.
