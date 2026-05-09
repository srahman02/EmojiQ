import { initializeApp, getApps } from 'firebase/app';
import { getDatabase, ref, get } from 'firebase/database';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function getApp() {
  if (getApps().length === 0) {
    return initializeApp(firebaseConfig);
  }
  return getApps()[0];
}

export async function getFinalScores(roomCode: string) {
  try {
    const db = getDatabase(getApp());
    const snap = await get(ref(db, `rooms/${roomCode}/finalScores`));
    return snap.val() as Record<string, { name: string; score: number }> | null;
  } catch {
    return null;
  }
}

export async function getRoomHistory(roomCode: string) {
  try {
    const db = getDatabase(getApp());
    const snap = await get(ref(db, `rooms/${roomCode}/history`));
    return snap.val();
  } catch {
    return null;
  }
}
