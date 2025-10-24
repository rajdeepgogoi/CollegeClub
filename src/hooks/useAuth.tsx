// src/hooks/useAuth.tsx
import create from 'zustand';
import { onAuthStateChanged, auth, signOut } from '../api/firebaseClient';
import { doc, getDoc } from 'firebase/firestore';
import { firestore } from '../api/firebaseClient';
import React, { useEffect } from 'react';
import { User as AppUser } from '../types';

type AuthState = {
  user: AppUser | null;
  loading: boolean;
  setUser: (u: AppUser | null)=>void;
  logout: ()=>Promise<void>;
};

export const useAuthStore = create<AuthState>((set)=>({
  user: null,
  loading: true,
  setUser: (u)=>set({user:u, loading:false}),
  logout: async ()=>{ await signOut(); set({user:null}); }
}));

export function useInitAuth(){
  const setUser = useAuthStore(s=>s.setUser);
  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (fbUser)=>{
      if(!fbUser){ setUser(null); return; }
      try{
        const ref = doc(firestore, 'users', fbUser.uid);
        const snap = await getDoc(ref);
        if(snap.exists()){
          setUser(snap.data() as AppUser);
        } else {
          setUser({ uid: fbUser.uid, name: fbUser.displayName || '', email: fbUser.email || '', role: 'member' });
        }
      }catch(err){
        console.error('fetch user doc failed', err);
        setUser(null);
      }
    });
    return ()=>unsub();
  }, [setUser]);
}
