export const APP_SLUG = 'gym-website-fixer';

export const firebaseConfig = {
  apiKey: "AIzaSyCK1B8BE5OO98oJrlvpb-Oexlu-Bsq_I5g",
  authDomain: "therobots-io.firebaseapp.com",
  projectId: "therobots-io",
  storageBucket: "therobots-io.firebasestorage.app",
  messagingSenderId: "1021953424823",
  appId: "1:1021953424823:web:f27e79fea31a341d9f10f1"
};

export const COLLECTIONS = {
  logins: 'logins',
  users: 'users',
  ratings: 'ratings',
  feedback: 'feedback',
  appUsers: `apps/${APP_SLUG}/users`,
  funnels: `apps/${APP_SLUG}/funnels`,
  leads: `apps/${APP_SLUG}/leads`,
  conversations: `apps/${APP_SLUG}/conversations`,
  playbooks: `apps/${APP_SLUG}/playbooks`,
  challenges: `apps/${APP_SLUG}/challenges`,
  subscriptions: `apps/${APP_SLUG}/subscriptions`,
};
