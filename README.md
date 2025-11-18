# Family Butchery POS

1. Create Firebase project, enable Firestore and Auth (email/password).
2. Add `.env.local` from `.env.example` with your Firebase config.
3. Create an admin user in Firebase Auth and copy their UID into `users` collection (or run seed script with service account).
4. Install deps: `npm install`.
5. Run locally: `npm run dev`.
6. Deploy to Vercel: push repo, import into Vercel, set environment variables, deploy.
