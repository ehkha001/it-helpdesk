import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Dette er den unike konfigurasjonen for å koble til databasen vår i Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB-d9qcgGKwTrL4jXFYr4bZ4ayfCeu_srw",
  authDomain: "it-helpdesk-cccca.firebaseapp.com",
  projectId: "it-helpdesk-cccca",
  storageBucket: "it-helpdesk-cccca.firebasestorage.app",
  messagingSenderId: "401760614910",
  appId: "1:401760614910:web:0dbb5fff879a0d7590e8af"
};

// Initialiserer Firebase-applikasjonen
const app = initializeApp(firebaseConfig);

// Initialiserer Firestore-databasen og eksporterer den for bruk i andre komponenter
export const db = getFirestore(app);