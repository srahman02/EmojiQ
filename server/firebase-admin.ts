import admin from 'firebase-admin';

let initialized = false;

export function initFirebaseAdmin() {
  if (initialized || admin.apps.length > 0) return;

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const databaseURL = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL;

  if (!projectId || !clientEmail || !privateKey || !databaseURL) {
    console.warn('[Firebase Admin] Missing env vars — DB persistence disabled');
    return;
  }

  try {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      databaseURL,
    });
    initialized = true;
    console.log('[Firebase Admin] Connected ✓');
  } catch (e) {
    console.warn('[Firebase Admin] Init failed — check FIREBASE_ADMIN_PRIVATE_KEY format:', (e as Error).message);
  }
}

export function getDB() {
  if (!initialized && admin.apps.length === 0) return null;
  return admin.database();
}
