import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import {
  getFirestore,
  Firestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  serverTimestamp,
  query,
  where,
} from 'firebase/firestore';
import { firebaseConfig, COLLECTIONS, APP_SLUG } from './config';

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

function getFirebaseApp(): FirebaseApp {
  if (!app) {
    const existingApps = getApps();
    app = existingApps.length > 0 ? existingApps[0] : initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    auth = getAuth(getFirebaseApp());
  }
  return auth;
}

export function getFirebaseDb(): Firestore {
  if (!db) {
    db = getFirestore(getFirebaseApp());
  }
  return db;
}

export interface UserInfo {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export function getCurrentUser(): UserInfo | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('user_info');
    if (!raw) return null;
    return JSON.parse(raw) as UserInfo;
  } catch {
    return null;
  }
}

export async function trackLogin(uid: string): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const loginRef = doc(firestore, COLLECTIONS.logins, `${APP_SLUG}_${uid}`);
    await setDoc(loginRef, {
      uid,
      app: APP_SLUG,
      lastLogin: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (err) {
    console.error('trackLogin error:', err);
  }
}

export async function getAppUser(uid: string): Promise<Record<string, unknown> | null> {
  try {
    const firestore = getFirebaseDb();
    const userRef = doc(firestore, COLLECTIONS.appUsers, uid);
    const snap = await getDoc(userRef);
    return snap.exists() ? snap.data() as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export async function setAppUser(uid: string, data: Record<string, unknown>): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const userRef = doc(firestore, COLLECTIONS.appUsers, uid);
    await setDoc(userRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.error('setAppUser error:', err);
  }
}

export async function writeFunnelData(uid: string, funnelId: string, data: Record<string, unknown>): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const funnelRef = doc(firestore, COLLECTIONS.funnels, `${uid}_${funnelId}`);
    await setDoc(funnelRef, { ...data, uid, funnelId, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.error('writeFunnelData error:', err);
  }
}

export async function getFunnels(uid: string): Promise<Record<string, unknown>[]> {
  try {
    const firestore = getFirebaseDb();
    const funnelsCol = collection(firestore, COLLECTIONS.funnels);
    const q = query(funnelsCol, where('uid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data() as Record<string, unknown>);
  } catch {
    return [];
  }
}

export async function writeLeadData(uid: string, leadId: string, data: Record<string, unknown>): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const leadRef = doc(firestore, COLLECTIONS.leads, `${uid}_${leadId}`);
    await setDoc(leadRef, { ...data, uid, leadId, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.error('writeLeadData error:', err);
  }
}

export async function getLeads(uid: string): Promise<Record<string, unknown>[]> {
  try {
    const firestore = getFirebaseDb();
    const leadsCol = collection(firestore, COLLECTIONS.leads);
    const q = query(leadsCol, where('uid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data() as Record<string, unknown>);
  } catch {
    return [];
  }
}

export async function writeChallengeData(uid: string, data: Record<string, unknown>): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, COLLECTIONS.challenges, uid);
    await setDoc(ref, { ...data, uid, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.error('writeChallengeData error:', err);
  }
}

export async function getChallengeData(uid: string): Promise<Record<string, unknown> | null> {
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, COLLECTIONS.challenges, uid);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export async function writeSubscription(uid: string, data: Record<string, unknown>): Promise<void> {
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, COLLECTIONS.subscriptions, uid);
    await setDoc(ref, { ...data, uid, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.error('writeSubscription error:', err);
  }
}

export async function getSubscription(uid: string): Promise<Record<string, unknown> | null> {
  try {
    const firestore = getFirebaseDb();
    const ref = doc(firestore, COLLECTIONS.subscriptions, uid);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() as Record<string, unknown> : null;
  } catch {
    return null;
  }
}
