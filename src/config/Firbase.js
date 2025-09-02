import { initializeApp } from "firebase/app";
import { getAuth  } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAhvJ4L1F-XWnrbQEgxyLwlv01ZbKwdlW8",
  authDomain: "ibrahimsubscribers.firebaseapp.com",
  projectId: "ibrahimsubscribers",
  storageBucket: "ibrahimsubscribers.firebasestorage.app",
  messagingSenderId: "254840566428",
  appId: "1:254840566428:web:b6cce0dab81cae2f5d3359",
  measurementId: "G-M9R0JLK13D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
