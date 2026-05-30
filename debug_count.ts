import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, terminate } from 'firebase/firestore';
import fs from 'fs';

async function main() {
  const rawConfig = fs.readFileSync('./firebase-applet-config.json', 'utf8');
  const firebaseConfig = JSON.parse(rawConfig);
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');

  const products = await getDocs(collection(db, 'products'));
  const reviews = await getDocs(collection(db, 'reviews'));

  console.log(`Current product count in DB: ${products.size}`);
  console.log(`Current review count in DB: ${reviews.size}`);
  
  await terminate(db);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
