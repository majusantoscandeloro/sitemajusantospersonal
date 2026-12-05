import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

// Configuração do Firebase
// IMPORTANTE: Substitua essas variáveis pelas suas credenciais do Firebase
// Você pode criar um arquivo .env.local e usar import.meta.env.VITE_FIREBASE_*
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'your-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'your-project.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'your-project-id',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'your-project.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '123456789',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'your-app-id',
};

/**
 * Firebase só inicializa no browser. O prerender roda em Node e não pode
 * chamar getAuth/getFirestore durante o import.
 */
const firebase =
  typeof window === 'undefined'
    ? null
    : (() => {
        const app = initializeApp(firebaseConfig);
        return { app, auth: getAuth(app), db: getFirestore(app) };
      })();

export const auth = (firebase?.auth ?? null) as Auth | null;

export function getDb(): Firestore {
  if (!firebase?.db) {
    throw new Error('Firestore indisponível fora do browser.');
  }
  return firebase.db;
}

export default (firebase?.app ?? null) as FirebaseApp | null;
