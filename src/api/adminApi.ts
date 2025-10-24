import { firestore } from './firebaseClient';
import { collection, getDocs, query, where, updateDoc, doc } from 'firebase/firestore';

export async function getPendingClubs(){
  const q = query(collection(firestore,'clubs'), where('status','==','pending'));
  const snap = await getDocs(q);
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}

export async function getPendingEvents(){
  const q = query(collection(firestore,'events'), where('status','==','pending'));
  const snap = await getDocs(q);
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}

export async function approveClub(id:string){
  await updateDoc(doc(firestore,'clubs',id), { status:'approved' });
}

export async function rejectClub(id:string){
  await updateDoc(doc(firestore,'clubs',id), { status:'rejected' });
}

export async function approveEvent(id:string){
  await updateDoc(doc(firestore,'events',id), { status:'approved' });
}

export async function rejectEvent(id:string){
  await updateDoc(doc(firestore,'events',id), { status:'rejected' });
}
