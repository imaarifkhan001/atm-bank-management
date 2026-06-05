# Apex Bank ATM banking Management System

Apex Bank is a production-quality, fully responsive ATM and NetBanking web application built with React, Vite, and Firebase. It features a high-end, glassmorphic UI/UX design supporting automatic Light/Dark mode toggling, interactive virtual keypad login, visual financial analytics, and atomic transaction validation using Firestore ledger transactions.

---

## 🚀 Live Demo & Screenshots

> [!NOTE]
> **Deployment Ready**: The project is configured for one-click deployment on GitHub and Vercel. 

---

## ✨ Features

### 1. Onboarding & Registration
- **Two-Step Onboarding Form**:
  - **Step 1**: Personal demographics (name, dob, contact details, residence pincode).
  - **Step 2**: Professional demographics (occupation, annual income bracket, category, senior citizen determination).
- **Credentials Generation**: Automatically generates a unique 10-digit account number and a 4-digit security PIN.
- **Onboarding Slip**: Provides an interactive onboarding slip. Users can copy details, print, or save the slip as a PDF.
- **Opening Deposit**: Automatically credits ₹5,000.00 as a welcome opening balance for demonstration purposes.

### 2. Login & Terminal Security
- **ATM Keypad Integration**: Provides an interactive on-screen numeric keypad mimicking physical ATMs.
- **Firebase Auth mapping**: Maps Account Numbers and PINs under the hood to Firebase Authentication credentials (`{accNumber}@apexbank.com` & `pin_{pin}`), maintaining ATM realism while using state-of-the-art secure password hashing.
- **Inactivity Auto-Logout**: Monitored activity listeners automatically terminate sessions and trigger a secure logout if the system is left idle. The duration limit is fully customizable in the settings page.

### 3. Banking Modules
- **Deposit**: Validated credits instantly posted to the account ledger.
- **Withdrawal**: Balance pre-flight checks to prevent overdrafts. Cash dispensing limit capped at ₹20,000 per transaction.
- **Fast Cash**: One-click rapid withdrawal selections (₹500, ₹1000, ₹2000, ₹5000, ₹10000).
- **Fund Transfer**: Secure peer-to-peer transfers. Automatically queries and verifies recipient name in real-time. Deductions and credits are encapsulated inside Firestore Transactions to guarantee ledger consistency.
- **Mini Statement**: Displays full transaction records. Features real-time term searches, transaction-type filtering (Credits vs Debits), and sorting (Date or Amount).
- **Balance Enquiry**: Displays card holder name, account number, and balance inside a realistic 3D hovering credit/debit card.
- **Change PIN**: Safely validates current PIN before updating the auth credential.

### 4. Interactive Analytics
- **Visual Trends**: Charts powered by `Chart.js` via `react-chartjs-2`.
- **Monthly Balance Tracker**: Graph showing the historical value trends.
- **Monthly Inflow/Outflow Comparison**: High-contrast bar graphs displaying Deposits vs Withdrawals.

---

## 🛠️ Tech Stack

- **Frontend Core**: React JS (initialized with Vite for fast HMR)
- **Routing**: React Router DOM (v6)
- **State Management**: React Context API
- **Styling**: Vanilla CSS3 Custom Properties (CSS variables) - No Tailwind. Responsive grids, flexbox, glassmorphic filters, and transitions.
- **Icons**: React Icons (Material Design `react-icons/md`)
- **Animations**: Framer Motion
- **Database & Authentication**: Firebase Auth & Firestore DB
- **Analytics**: Chart.js & React-Chartjs-2
- **Alerts**: React Toastify

---

## 📁 Folder Structure

```text
atm-bank-management/
├── public/                  # Public static assets
├── src/
│   ├── assets/              # Icons and images
│   ├── components/          # Reusable layout and helper widgets
│   │   ├── DashboardLayout.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Skeleton.jsx
│   │   └── ThemeToggle.jsx
│   ├── context/             # Global Context providers
│   │   ├── AuthContext.jsx
│   │   ├── BankContext.jsx
│   │   └── ThemeContext.jsx
│   ├── firebase/            # Firebase SDK configuration
│   │   └── config.js
│   ├── hooks/               # React useContext wrappers
│   │   ├── useAuth.js
│   │   ├── useBank.js
│   │   └── useTheme.js
│   ├── pages/               # Page view components
│   │   ├── BalanceEnquiry.jsx
│   │   ├── ChangePin.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Deposit.jsx
│   │   ├── FastCash.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MiniStatement.jsx
│   │   ├── Profile.jsx
│   │   ├── Register.jsx
│   │   ├── Settings.jsx
│   │   └── Withdraw.jsx
│   ├── routes/              # Routing tables and Route guards
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   ├── services/            # Firestore ledger database transactions
│   │   └── dbService.js
│   ├── utils/               # String generators, formatters
│   │   └── helpers.js
│   ├── App.jsx              # Parent routing entrypoint
│   ├── index.css            # Central styling variables and core components
│   └── main.jsx             # React DOM loader and provider wrappers
├── .env.example             # Configuration environment variables template
├── index.html               # Main index HTML file
├── package.json             # NPM dependencies
└── vite.config.js           # Vite config
```

---

## ⚙️ Installation & Local Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Clone the repository
```bash
git clone https://github.com/your-username/atm-bank-management.git
cd atm-bank-management
```

### 2. Install dependencies
```bash
npm install --legacy-peer-deps
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and copy the variables from `.env.example`. Replace the placeholder values with your Firebase Project configurations:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

### 4. Run the Dev Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## 🔥 Firebase Setup Guide

Follow these steps to connect your own Firebase Backend:

### 1. Create a Firebase Project
- Go to the [Firebase Console](https://console.firebase.google.com/).
- Click **Add Project** and follow the onboarding setup.

### 2. Enable Authentication
- Navigate to the **Build > Authentication** tab.
- Click **Get Started**.
- Under **Sign-in method**, choose **Email/Password** and toggle it to **Enabled**. Click Save.

### 3. Create Firestore Database
- Navigate to the **Build > Firestore Database** tab.
- Click **Create Database**.
- Select a geographic location close to you, choose **Start in test mode**, and click **Create**.

### 4. Firestore Indexes Configuration
Since our transaction ledger queries require sorting by timestamp and filtering by account number, Firestore needs a composite index.
- Navigate to **Firestore Database > Indexes** tab.
- Click **Add Index (Composite)**.
- Configure the index details:
  - **Collection ID**: `transactions`
  - **Field 1**: `accountNumber` (Ascending)
  - **Field 2**: `timestamp` (Descending)
- Click **Create Index** and wait for status to change to active.

---

## 🛡️ Firestore Security Rules

Ensure your database ledger is secure. Set these rules under the **Firestore Database > Rules** tab:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // User accounts collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // Allow recipient verification searches during transfers
      allow read: if request.auth != null;
    }
    
    // User profile demographic collection
    match /profiles/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Transaction logs ledger
    match /transactions/{transactionId} {
      allow read: if request.auth != null && (
        resource.data.accountNumber == get(/databases/$(database)/documents/users/$(request.auth.uid)).data.accountNumber
      );
      // Allow posting of new transactions by active sessions
      allow create: if request.auth != null;
      // Prevent modifications to existing logs
      allow update, delete: if false;
    }
  }
}
```

---

## 🌐 Deployment

### Deploying to Vercel
1. Install Vercel CLI globally or use the Vercel Web Dashboard.
2. In the dashboard, click **Add New > Project**, and import your GitHub repository.
3. In the project settings, make sure to add all the environment variables (`VITE_FIREBASE_...`).
4. Click **Deploy**. Vercel will build and deploy the React Vite application automatically.
