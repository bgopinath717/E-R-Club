# Embedded & Robotics Club (E&R Club) - SRM Ramapuram

Official website for the **Embedded & Robotics Club (E&R Club)**, Department of Electronics and Communication Engineering (ECE), SRM Institute of Science and Technology, Ramapuram Campus, Chennai.

---

## 📌 Features & Architecture

- **Motto:** INNOVATE • DESIGN • AUTOMATE
- **Public Portal:** View Vision, Mission, Objectives, Leadership, Teams, Roadmap, Completed Events (Idea Sprint, UI/UX Design Webinar), Locked Activities, and Photo Gallery.
- **Member Features:** Student Sign Up (Email/Password), Email Verification, Password Recovery, Profile Records, and Official Instagram & WhatsApp links.
- **Authority Portal:** Secure Administrator Dashboard with Leadership editing, Team division management, Member allocation, Vision & Mission editor, Event Roadmap release scheduler & locking/unlocking, Gallery uploader, Sub-Authority Account creation, and immutable Audit Change Logs.
- **₹0 Hosting Cost Architecture:** Uses Firebase Free Tier (Authentication Email/Password, Firestore, Firebase Hosting, and Firebase Storage) without requiring paid APIs, SMS, phone OTPs, or paid custom domains.

---

## 🚀 Deployment Guide (Step-by-Step)

### STEP 1: Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and name it `srm-er-club`.
3. Choose the standard free **Spark Plan**.

### STEP 2: Enable Email/Password Authentication
1. Go to **Authentication** > **Get Started**.
2. Under **Sign-in method**, select **Email/Password**.
3. Enable **Email/Password** provider and save.

### STEP 3: Enable Email Verification & Password Reset
1. Under Authentication settings, configure **Templates** for **Email Address Verification** and **Password Reset**.
2. Customize sender name as `Embedded & Robotics Club - SRM Ramapuram`.

### STEP 4: Create Firestore Database
1. Go to **Firestore Database** > **Create Database**.
2. Select **Start in production mode** and pick your region (e.g. `asia-south1`).

### STEP 5: Configure Security Rules
1. Copy the contents of `firestore.rules` from this repository.
2. Go to **Firestore Database** > **Rules** tab, paste the rules, and click **Publish**.

### STEP 6: Configure Storage (Optional for photo uploads)
1. Go to **Storage** > **Get Started**.
2. Enable default bucket in production mode with standard read/write rules for authenticated Authority users.

### STEP 7: Configure Application Settings
1. In Firebase Console, go to **Project Settings** > **General** > **Your apps** > Add **Web App**.
2. Copy the Firebase Configuration object.
3. Add environment variables to `.env` or set them in your deployment environment:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=srm-er-club.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=srm-er-club
   VITE_FIREBASE_STORAGE_BUCKET=srm-er-club.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### STEP 8 & 9: Create Initial Authority Account
1. Open the website and click **CONTINUE AS AUTHORITY**.
2. Perform the secure **First-Time Initial System Administrator Setup**.
3. Register the primary Authority Email and Password.
4. Verify the email. Public setup will lock permanently, and subsequent Authority accounts can be managed via the Authority Dashboard.

### STEP 10: Local Development
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```

### STEP 11: Testing Checklist
- [x] Portal Entry selection (User vs Authority)
- [x] User Signup with Email Verification
- [x] User Login & Password Recovery
- [x] Member Connection (Instagram & WhatsApp links)
- [x] Authority Login & Dashboard
- [x] Leadership & Team Division Editing
- [x] Event Roadmap Locking & Unlocking
- [x] Audit Log Record verification

### STEP 12 & 13: Production Build & Firebase Hosting Deployment
```bash
# Build the production bundle
npm run build

# Install Firebase CLI if not installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase Hosting in project root
firebase init hosting
# - Public directory: dist
# - Single-page app: Yes
# - Overwrite index.html: No

# Deploy to free Firebase Hosting URL
firebase deploy --only hosting
```

Your website will be live at: `https://<your-project-id>.web.app` or `https://<your-project-id>.firebaseapp.com` **without requiring a paid custom domain!**

---

&copy; 2026 Embedded &amp; Robotics Club, SRM Institute of Science and Technology, Ramapuram Campus, Chennai.
