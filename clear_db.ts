import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, terminate } from 'firebase/firestore';
import fs from 'fs';

async function main() {
  const rawConfig = fs.readFileSync('./firebase-applet-config.json', 'utf8');
  const firebaseConfig = JSON.parse(rawConfig);
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');

  const productsRef = collection(db, 'products');
  const snapshot = await getDocs(productsRef);

  console.log(`Deleting ${snapshot.size} products...`);
  
  for (const doc of snapshot.docs) {
    await deleteDoc(doc.ref);
  }

  console.log('All products deleted.');
  
  await terminate(db);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
