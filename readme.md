# RetailFlow – Retail Operations System

A full-stack retail operations management system designed for a clothing business with multiple outlets and a central warehouse.

RetailFlow helps manage products, size and color variants, inventory across locations, stock adjustments, and user access based on roles. It is designed to reduce stock mismatches, prevent negative inventory, and provide centralized visibility for business owners.

## Project Overview

This project was developed as part of the Full Stack Developer technical assessment for CoreCraft Solutions.

### Business Requirements

The system is designed around the following business requirements:

- Manage three retail outlets and one central warehouse.
- Manage clothing products with different sizes and colors.
- Track inventory separately for each product variant and location.
- Prevent selling or adjusting stock below the available quantity.
- Track stock movements between warehouse and outlets.
- Restrict outlet managers to their assigned outlet.
- Allow the owner to access information across all locations.
- Support customer returns and exchanges within seven days.
- Track daily sales and cash closing.
- Provide an owner dashboard with useful business reports.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand
- TanStack Query
- Axios
- Lucide React
- Sonner

### Backend

- Node.js
- Express.js
- JavaScript (ES Modules)
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Zod

### Authentication and Security

- Access token authentication
- Refresh token rotation
- HTTP-only cookies
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- Helmet security middleware
- CORS configuration
- Rate limiting

## User Roles

### 1. Owner

The owner has access to the entire business.

Permissions include:

- View all outlets and warehouse locations.
- Create and manage outlets.
- Create and manage outlet managers.
- Create and manage products and variants.
- View inventory across all locations.
- Add stock and view stock movements.
- Access business-wide operational information.

### 2. Outlet Manager

An outlet manager has access only to their assigned outlet.

Permissions include:

- View inventory for their assigned outlet.
- Access outlet-specific operational information.
- Perform permitted outlet operations.

Managers cannot access owner-only management features or another outlet's data.

## Core Modules

| Module | Purpose |
|---|---|
| Authentication | Login, logout, access and refresh token handling |
| Dashboard | Business overview and operational statistics |
| Outlets | Create and manage outlets |
| Users | Create and manage outlet managers |
| Products | Manage products and their variants |
| Inventory | Track stock by product variant and location |
| Stock Movements | Maintain a history of inventory changes |
| Transfers | Manage warehouse-to-outlet stock transfers |
| Sales | Record customer sales |
| Returns | Process eligible customer returns and exchanges |
| Cash Closing | Compare expected cash with counted cash |
| Reports | Review business and outlet performance |

## Data Model and Business Decisions

### 1. Products and Variants

A product is stored separately from its variants.

For example:

**Product:** Premium Cotton T-Shirt

| SKU | Color | Size |
|---|---|---|
| TS-BLK-M | Black | M |
| TS-BLK-L | Black | L |
| TS-WHT-M | White | M |

Each variant has its own:

- Unique SKU
- Color
- Size
- Cost price
- Selling price
- Reorder level

This allows inventory to be tracked accurately for every size and color combination.

### 2. Location-Based Inventory

Inventory is maintained separately for each product variant and location.

An inventory record contains:

- Product ID
- Variant ID
- Location ID
- On-hand quantity
- Reserved quantity

Available stock is calculated as:

`Available = On-hand - Reserved`

This prevents stock at one outlet from being incorrectly counted as available at another outlet.

### 3. Stock Movements

Stock adjustments are recorded as stock movement records.

Each movement stores:

- Product and variant
- Location
- Movement type
- Quantity
- Reference information
- User who performed the operation
- Note
- Creation date

This creates an audit trail for inventory changes.

### 4. Stock Transfers

**Business decision:** A stock transfer should have three stages:

1. Request – The destination outlet requests stock.
2. Dispatch – The warehouse sends the stock.
3. Receive – The destination outlet confirms the received quantity.

Dispatched stock should not be treated as available at the destination until it is received.

**Handling missing stock:** If fewer items arrive than were dispatched, the system should record the actual received quantity and the discrepancy. The missing quantity should remain traceable rather than silently disappearing.

### 5. Returns and Exchanges

**Business decision:** Customers can return or exchange eligible items within seven days of the original sale.

Returned products should be inspected before being added back to inventory.

- Sellable items can be restocked.
- Damaged or unsellable items should not increase available stock.
- The original sale should be referenced when processing a return.
- Exchanges should account for differences in product prices.

### 6. Preventing Negative Stock

Inventory operations must not allow available stock to become negative.

The backend should validate stock changes at the database level rather than relying only on frontend validation.

Inventory adjustments use atomic database operations and transaction handling to protect stock consistency.

### 7. Authentication and Authorization

- Passwords are hashed using bcrypt.
- Access tokens are short-lived.
- Refresh tokens are stored as hashes in the database.
- Refresh tokens are rotated when sessions are renewed.
- Authentication uses HTTP-only cookies.
- Protected routes validate user roles.
- Outlet managers are restricted to their assigned outlet.

## Project Structure

### Frontend

```text
client/
└── src/
    ├── api/
    ├── components/
    │   ├── inventory/
    │   └── ui/
    ├── hooks/
    │   ├── auth/
    │   ├── inventory/
    │   ├── outlets/
    │   └── users/
    ├── layouts/
    ├── pages/
    │   ├── Auth/
    │   ├── Dashboard/
    │   ├── Inventory/
    │   ├── Products/
    │   ├── Transfers/
    │   ├── Sales/
    │   ├── Returns/
    │   ├── Outlets/
    │   ├── Users/
    │   ├── CashClosing/
    │   └── Reports/
    ├── store/
    ├── types/
    └── utils/
```

### Backend

```text
server/
└── src/
    ├── config/
    ├── models/
    ├── controllers/
    ├── services/
    ├── middlewares/
    ├── routes/
    ├── utils/
    ├── scripts/
    ├── app.js
    └── server.js
```

The backend follows a controller-service architecture:

- **Routes:** Define API endpoints and middleware.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Contain business logic and database operations.
- **Models:** Define MongoDB schemas.
- **Middlewares:** Handle authentication and authorization.

## Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd retail-operations-system
```

Replace the repository URL with your actual public GitHub repository URL.

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb://127.0.0.1:27017/retailflow

CLIENT_URL=http://localhost:5173

JWT_ACCESS_SECRET=replace_with_a_long_random_secret

ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_DAYS=7

BCRYPT_ROUNDS=12
```

Make sure MongoDB is running and the connection string is correct.

**Important:** Inventory adjustments use MongoDB transactions. A local MongoDB installation must run as a replica set, or you can use MongoDB Atlas.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Seed the Owner Account

Open another terminal:

```bash
cd server
npm run seed:owner
```

This creates the initial owner account and the default locations if they do not already exist.

### 4. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Demo Login Credentials

### Owner Account

| Field | Value |
|---|---|
| Email | admin@gmail.com |
| Password | admin123 |
| Role | Owner |

The initial owner account is created through the backend seed script.

**Security note:** These are development/demo credentials. Change the password before deploying the application publicly.

### Outlet Manager

Create an outlet manager through the owner account.

The manager requires:

- Full name
- Email
- Password
- Optional outlet assignment

An outlet can also be assigned later by the owner.

## API Overview

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout |
| GET | `/auth/me` | Get current user |

### Outlets

| Method | Endpoint | Description |
|---|---|---|
| POST | `/outlets` | Create outlet |
| GET | `/outlets` | Get outlets |
| GET | `/outlets/stats` | Get outlet statistics |
| PATCH | `/outlets/:id/status` | Update outlet status |

### Users

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Create outlet manager |
| GET | `/users` | Get managers |
| PATCH | `/users/:id/status` | Update manager status |
| PATCH | `/users/:id/outlet` | Assign manager to outlet |

### Products

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create product |
| GET | `/products` | Get products |
| GET | `/products/:id` | Get product details |
| PATCH | `/products/:id` | Update product |
| PATCH | `/products/:id/status` | Update product status |

### Inventory

| Method | Endpoint | Description |
|---|---|---|
| GET | `/inventory` | Get inventory |
| GET | `/inventory/stats` | Get inventory statistics |
| GET | `/inventory/low-stock` | Get low-stock items |
| GET | `/inventory/movements` | Get stock movements |
| GET | `/inventory/:id` | Get inventory details |
| POST | `/inventory/adjust` | Adjust inventory |

Owner-only endpoints are protected by role-based authorization where appropriate.

## Assumptions and Improvements

### Key Assumptions

1. Each product variant has a unique SKU.
2. Inventory is tracked independently for every variant and location.
3. The owner has access to all locations.
4. Each outlet manager is assigned to one outlet.
5. Product creation does not automatically create stock.
6. Stock must be explicitly received or adjusted before it becomes available.
7. Returns require validation against the original sale.
8. Stock discrepancies during transfers must be recorded and investigated.

### What I Would Improve With More Time

- Complete and thoroughly test all transfer, sales, returns, exchange, and cash-closing workflows.
- Add stronger transaction and concurrency testing for simultaneous sales.
- Add detailed audit logs and discrepancy resolution.
- Improve reporting with date-range filters and downloadable reports.
- Add automated tests for authentication, permissions, and inventory operations.
- Add pagination and optimized database queries for larger datasets.
- Add deployment monitoring, backups, and production environment configuration.

## Development Status

The project is developed incrementally. The implemented features should be verified against the current repository before treating every listed module as complete.

## Author

**Md. Naim Sheikh**

Full Stack Developer

GitHub: https://github.com/naimsheikh8020

---

Built with React, TypeScript, Node.js, Express, and MongoDB.
