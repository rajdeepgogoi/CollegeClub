// src/utils/session.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../api/firebaseClient';
import { onAuthStateChanged } from 'firebase/auth';

const USER_KEY = '@collegeclub_user';

export async function persistUser(user:any){
  try{
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  }catch(err){ console.warn('persistUser failed',err); }
}

export async function loadPersistedUser(){
  try{
    const raw = await AsyncStorage.getItem(USER_KEY);
    if(!raw) return null;
    return JSON.parse(raw);
  }catch(err){ console.warn('loadPersistedUser failed',err); return null; }
}

export function initAutoLogin(onChange: (user:any)=>void){
  const unsub = onAuthStateChanged(auth, (fbUser)=>{
    if(!fbUser){
      AsyncStorage.removeItem(USER_KEY);
      onChange(null);
      return;
    }
    const minimal = { uid: fbUser.uid, email: fbUser.email, name: fbUser.displayName };
    persistUser(minimal);
    onChange(minimal);
  });
  return unsub;
}
