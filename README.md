# 🔐 Firebase Authentication System

A secure and user-friendly **Authentication System** built using **React.js** and **Firebase Authentication**.
This application enables users to register, log in, and manage their profiles with modern authentication methods and real-time state handling.

---

## 🚀 Features

### 📝 User Registration

* Sign up using:

  * Email & Password
  * Google / Facebook / GitHub *(Social Login)*
* Optional email verification

---

### 🔑 User Login

* Secure login with:

  * Email & Password
  * Social providers
* Persistent login sessions

---

### 🔄 Password Management

* Forgot password via email reset
* Change password while logged in

---

### 🔒 Protected Routes / Dashboard

* Restrict access to authenticated users only
* Auto redirect for unauthorized users

---

### 👤 User Profile Management

* Update display name
* Upload profile picture
* Manage user details

---

### 🔄 Real-Time Authentication State

* UI updates instantly based on login/logout
* Smooth user experience across devices

---

## 🧠 Use Case

Perfect for:

* 🌐 Web Applications
* ☁️ SaaS Platforms
* 📱 User-based Systems

### Example:

* Users register/login securely
* Access personalized dashboard
* Manage profile and account settings

---

## 🛠️ Tech Stack

| Technology                               | Description            |
| ---------------------------------------- | ---------------------- |
| ⚛️ React.js                              | Frontend UI            |
| 🔐 Firebase Auth                         | Authentication Backend |
| 🗄️ Firestore / Realtime DB *(Optional)* | User Data Storage      |
| 📦 Firebase SDK                          | Integration            |
| 🎨 Tailwind CSS / Material UI            | Styling                |
| 🚀 Firebase Hosting / Vercel             | Deployment             |

---

## 📂 Project Structure

```id="auth123"
src/
├── components/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Dashboard.jsx
│   └── Profile.jsx
├── firebase/
│   └── firebaseConfig.js
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash id="clone123"
git clone https://github.com/your-username/firebase-auth-system.git
cd firebase-auth-system
```

### 2️⃣ Install Dependencies

```bash id="install123"
npm install
```

---

### 3️⃣ Firebase Setup

* Go to Firebase Console
* Create a new project
* Enable **Authentication**
* Enable providers:

  * Email/Password
  * Google (recommended)

Create file:

```id="file123"
src/firebase/firebaseConfig.js
```

Add your config:

```js id="config123"
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

---

### 4️⃣ Run Project

```bash id="run123"
npm run dev
```

---

## 🔐 Authentication Flow

* User registers/logs in
* Firebase verifies credentials
* Auth state updates in real-time
* Protected routes allow/deny access

---

## 📸 Screenshots

<img width="1920" height="1020" alt="Screenshot 2026-03-17 085959" src="https://github.com/user-attachments/assets/b710d6ed-3048-4b67-9d33-acfb14adf74d" />
<img width="1920" height="1020" alt="Screenshot 2026-03-17 091259" src="https://github.com/user-attachments/assets/378a9e89-e4f6-4bef-8ff8-bfea2b1c2bff" />
<img width="1920" height="1020" alt="Screenshot 2026-03-17 091319" src="https://github.com/user-attachments/assets/6b4aa1a2-f09d-4854-a85a-a6ea4faa2f4d" />



---

## 🌐 Deployment

Deploy easily using:

* **Firebase Hosting**
* **Vercel**

---

## 📝 Project Evaluation

| Criteria                   | Marks     |
| -------------------------- | --------- |
| Functionality & Features   | 3/3       |
| UI/UX Design               | 2/2       |
| Code Quality               | 2/2       |
| Security & Real-Time Auth  | 2/2       |
| Deployment & Documentation | 1/1       |
| **Total**                  | **10/10** |

---

## 🤝 Contributing

Feel free to fork and improve this project.

---

## 📄 License

This project is open-source under the **MIT License**.

---

## 💡 Author

**Prayag Patel**

---

🔥 *If you like this project, give it a ⭐ on GitHub!*
