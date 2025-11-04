1. Authentication Page (Public Route)

Users can switch between Sign In and Sign Up tabs.
Both modes include input validation for email and password.
After successful authentication, the user is redirected to the configuration page.

2. Configuration Page (Protected Route)

Only authenticated users can access this screen.
Users must paste a configuration key that is between 100 and 1000 characters.
Once a valid key is saved, the user is allowed to enter the dashboard.

3. Dashboard Page (Private Route)

The dashboard is not accessible unless:

The user is authenticated

A valid configuration key has been saved

The dashboard displays a simple heading (“Dashboard Page”) and some basic information such as key length and session details.

✅ Tech Stack

React (Vite)

React Router

Tailwind CSS

Ant Design (UI Components)

LocalStorage (session persistence)

✅ Features Implemented

Full login → configuration → dashboard flow

Route protection using higher-order components

Validation for all forms

Tailwind + Ant Design for a clean UI

LocalStorage-based session storage

Redirect handling for unauthorized access

Friendly error messages and smooth UX

Clear project structure for easy understanding

✅ How to Run the Project

Clone the repository:

git clone <your-repo-url>


Navigate into the folder:

cd stackguard


Install dependencies:

npm install


Start the development server:

npm run dev


Open the app in your browser:

http://localhost:5173/

✅ Deployment

The project is deployed on Vercel.
You can access the live version here:

👉 Add your Vercel link here after deployment

✅ Folder Structure
stackguard/
 ├── src/
 │   ├── app/
 │   │   ├── auth-context.jsx
 │   │   └── guards.jsx
 │   ├── components/
 │   │   └── Header.jsx
 │   ├── pages/
 │   │   ├── Auth.jsx
 │   │   ├── Config.jsx
 │   │   └── Dashboard.jsx
 │   ├── App.jsx
 │   ├── main.jsx
 │   └── index.css
 ├── index.html
 ├── package.json
 ├── tailwind.config.js
 ├── postcss.config.js
 └── README.md

✅ What This Project Demonstrates

Understanding of protected/private routes

Clean code structure and reusable components

Ability to interpret Figma designs

Writing readable, maintainable frontend code

Hands-on experience in Vite, React Router, Tailwind, and Ant Design

Practical UI/UX thinking with proper validation and error handling