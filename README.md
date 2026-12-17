# MindSpace – Personal Productivity & Task Management App

MindSpace is a personal productivity web application designed to help users organize daily tasks, manage notes, track schedules, and improve focus through a clean and simple interface.

## Features

- **User Authentication** – Secure signup and login using Firebase Authentication.
- **Dashboard** – View and manage daily productivity activities.
- **Task Management** – Create, update, complete, delete, and reschedule tasks.
- **Journal / Notes** – Write, edit, search, and delete personal notes.
- **Calendar** – View scheduled tasks based on their due dates.
- **Focus Timer** – Use a timer to improve concentration and productivity.
- **Real-time Data** – Store and synchronize tasks and notes using Cloud Firestore.
- **Responsive Design** – Access the application across desktop and mobile devices.

## Tech Stack

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

**Backend & Database**
- Firebase Authentication
- Cloud Firestore

**Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone git clone https://github.com/Baskarsarathi0755/MindSpace.git
   ```

2. Navigate to the project folder:

   ```bash
   cd mindspace
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your Firebase project in `src/firebase.js` using your Firebase web configuration.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## Production Build

To create an optimized production build:

```bash
npm run build
```

## Security

- Firebase Authentication is used for user login and registration.
- Firestore security rules restrict users to their own data.
- Task and note fields are validated through Firestore rules.
- Environment files and local dependencies are excluded using `.gitignore`.

## Future Improvements

- Task reminders and notifications.
- Productivity analytics.
- Additional focus and time-management features.

## Project Purpose

MindSpace was developed as a personal learning project to improve practical development skills, gain hands-on experience with React and Firebase, and build a portfolio project.