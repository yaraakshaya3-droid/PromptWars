import fs from 'node:fs';
import path from 'node:path';
import admin from 'firebase-admin';

let adminAuth = null;
let adminDb = null;
let isFirebaseAdminConfigured = false;

export function initFirebaseAdmin() {
  if (isFirebaseAdminConfigured) {
    return { adminAuth, adminDb, isFirebaseAdminConfigured };
  }

  try {
    let credential = null;
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

    if (serviceAccountPath) {
      const resolved = path.resolve(process.cwd(), serviceAccountPath);
      if (fs.existsSync(resolved)) {
        const serviceAccount = JSON.parse(fs.readFileSync(resolved, 'utf8'));
        credential = admin.credential.cert(serviceAccount);
      }
    } else if (
      process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
    ) {
      credential = admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      });
    }

    if (credential) {
      const app = admin.apps.length ? admin.apps[0] : admin.initializeApp({ credential });
      adminAuth = admin.auth(app);
      adminDb = admin.firestore(app);
      isFirebaseAdminConfigured = true;
    }
  } catch (error) {
    console.warn('CareerOS: Firebase Admin initialization skipped:', error.message);
  }

  return { adminAuth, adminDb, isFirebaseAdminConfigured };
}

export { adminAuth, adminDb, isFirebaseAdminConfigured };
