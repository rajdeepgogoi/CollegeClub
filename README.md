# College Club App

A React Native app built with Expo for managing college clubs and events.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Configuration
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication (Google Sign-in)
3. Enable Firestore Database
4. Create a `.env` file in the root directory with your Firebase config:

```env
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

### 3. Run the App
```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

## Project Structure

```
src/
├── api/           # Firebase and API configurations
├── components/    # Reusable UI components
├── hooks/         # Custom React hooks
├── navigation/    # Navigation configuration
├── screens/       # App screens organized by user type
├── theme/         # App theming and colors
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## Features

- **Authentication**: Google Sign-in with role-based access
- **User Roles**: Admin, Member, Club Head
- **Club Management**: Create and manage clubs
- **Event Management**: Create and manage events
- **Admin Dashboard**: Approve clubs and events

## Issues Fixed

- ✅ Added missing App.tsx entry point
- ✅ Added missing index.js registration
- ✅ Updated package.json with required dependencies
- ✅ Fixed Firebase authentication configuration
- ✅ Updated app.json with proper configuration
- ✅ Created assets directory structure
