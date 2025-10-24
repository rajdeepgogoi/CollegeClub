# Deployment & Testing Checklist

## Local setup
1. Copy `.env.example` -> `.env` and fill values.
2. Run `npm install` at project root and `cd functions && npm install`.
3. Initialize Firebase: `firebase login` then `firebase use --add` to select the project.
4. Set functions config (secure):
   ```bash
   firebase functions:config:set mail.user="you@example.com" mail.pass="yourpass"
   ```

## Local testing
1. Start emulators: `firebase emulators:start --only firestore,functions,auth`.
2. Run the app on simulator: `expo start` -> open iOS/Android.
3. Test OTP flow by calling `sendOtp` (use emulator UI or call via app).

## Deploy
1. Deploy functions: `firebase deploy --only functions`.
2. Deploy firestore rules + other: `firebase deploy`.
3. Build mobile apps: use `expo build:android` / `expo build:ios` or `eas build` for managed Expo.

## Post-deploy checks
1. Create an Admin account and confirm Unique College Key generation.
2. Create a Member account using the Unique College Key.
3. Submit club & event requests; verify Admin receives pending items and approval flow works.
4. Verify OTP emails are delivered (check spam folder) and that emails are not leaking credentials.

## Security
- Confirm Firestore rules restrict writes properly.
- Rotate mail credentials periodically and store them in a secret manager.
