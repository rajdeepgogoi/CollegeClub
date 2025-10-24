export type Role = 'admin' | 'member' | 'clubHead';
export interface User {
  uid: string;
  name: string;
  email: string;
  role: Role;
  collegeId?: string;
  photoURL?: string;
}
export interface EventDoc {
  id?: string;
  title: string;
  description?: string;
  clubId?: string;
  collegeId?: string;
  location?: string;
  startAt?: string;
  date?: string;
  endAt?: string;
  expectedParticipants?: number;
  status?: 'pending'|'approved'|'rejected'|'cancelled';
  rsvps?: any;
}
