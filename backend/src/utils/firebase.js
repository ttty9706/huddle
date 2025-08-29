import admin from 'firebase-admin';
import { env } from '../config/env.js';

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    storageBucket: env.FIREBASE_STORAGE_BUCKET,
    projectId: env.FIREBASE_PROJECT_ID
  });
}

export default admin;
