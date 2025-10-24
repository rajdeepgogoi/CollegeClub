import { firestore, auth } from './firebaseClient';
import { collection, addDoc, getDocs, query, where, updateDoc, doc } from 'firebase/firestore';

export async function getApprovedEvents(){
  const q = query(collection(firestore,'events'), where('status','==','approved'));
  const snap = await getDocs(q);
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}

export async function createClub(name:string, description:string){
  await addDoc(collection(firestore,'clubs'), {
    name, description, status:'pending',
    createdBy: auth.currentUser?.uid,
    createdAt: Date.now()
  });
}

export async function createEvent(title:string, location:string, date:string){
  await addDoc(collection(firestore,'events'), {
    title, location, date, status:'pending',
    createdBy: auth.currentUser?.uid,
    createdAt: Date.now()
  });
}

export async function rsvpEvent(eventId:string){
  const docRef = doc(firestore,'events',eventId);
  await updateDoc(docRef, {
    [`rsvps.${auth.currentUser?.uid}`]: true
  });
}
