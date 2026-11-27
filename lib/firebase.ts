
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCsOIFTB6gaMoo2msakFYFy9cJt6vn6K3Y",
  authDomain: "movie-explorer-cf8f0.firebaseapp.com",
  projectId: "movie-explorer-cf8f0",
  storageBucket: "movie-explorer-cf8f0.firebasestorage.app",
  messagingSenderId: "738443771887",
  appId: "1:738443771887:web:e36affbe5346308c8f801a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
