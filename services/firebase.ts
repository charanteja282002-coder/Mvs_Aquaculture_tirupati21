
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy, setDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY", // Replace with actual key for live production
  authDomain: "mvs-aqua.firebaseapp.com",
  projectId: "mvs-aqua",
  storageBucket: "mvs-aqua.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

const isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY";

export const subscribeToCollection = (collectionName: string, callback: (data: any[]) => void) => {
  if (!isFirebaseConfigured) {
    const updateLocal = () => {
      const stored = localStorage.getItem(`mvs_${collectionName}`);
      const data = stored ? JSON.parse(stored) : [];
      callback(data);
    };
    updateLocal();
    // Use a custom event to trigger updates across the app in local mode
    window.addEventListener('mvs_db_update', updateLocal);
    return () => window.removeEventListener('mvs_db_update', updateLocal);
  }
  const q = query(collection(db, collectionName), orderBy('timestamp', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });
};

export const addDocument = async (collectionName: string, data: any) => {
  const timestamp = Date.now();
  const docData = { ...data, timestamp };
  if (!isFirebaseConfigured) {
    const existing = JSON.parse(localStorage.getItem(`mvs_${collectionName}`) || '[]');
    const newDoc = { id: timestamp.toString(), ...docData };
    localStorage.setItem(`mvs_${collectionName}`, JSON.stringify([newDoc, ...existing]));
    // Dispatch custom event for real-time reactivity in mock mode
    window.dispatchEvent(new Event('mvs_db_update'));
    return newDoc;
  }
  return await addDoc(collection(db, collectionName), docData);
};

export const uploadProductImage = async (file: File) => {
  if (!isFirebaseConfigured) {
    // Return a dummy URL for demo if Firebase is not connected
    return URL.createObjectURL(file);
  }
  const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  return await getDownloadURL(snapshot.ref);
};
