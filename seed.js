// seed.js (template) - requires firebase-admin and service account key
// const admin = require('firebase-admin');
// const serviceAccount = require('./serviceAccountKey.json');
// admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
// const db = admin.firestore();
// async function seed(){
//   await db.collection('users').doc('ADMIN_UID').set({ email: 'owner@example.com', displayName: 'Owner', role: 'admin', createdAt: Date.now() });
//   const products = [ { name: 'Boerewors (per kg)', price: 120 }, { name: 'Mince (per kg)', price: 80 }, { name: 'Chicken portions', price: 60 }, { name: 'Soup pack', price: 25 } ];
//   for(const p of products){ await db.collection('products').add({ ...p, createdAt: Date.now() }); }
//   console.log('Seed done');
// }
// seed().catch(console.error);
