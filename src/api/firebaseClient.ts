// src/api/firebaseClient.ts
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithCredential, onAuthStateChanged as fbOnAuthStateChanged, signOut as fbSignOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'FIREBASE_API_KEY',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'PROJECT.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'PROJECT_ID',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'PROJECT.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || 'SENDER_ID',
  appId: process.env.FIREBASE_APP_ID || 'APP_ID',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const onAuthStateChanged = fbOnAuthStateChanged;
export const signOut = async ()=> await fbSignOut(auth);
export const firestore = getFirestore(app);
export const storage = getStorage(app);

export async function signInWithGoogleCredential(idToken: string){
  const credential = GoogleAuthProvider.credential(idToken);
  return await signInWithCredential(auth, credential);
}
