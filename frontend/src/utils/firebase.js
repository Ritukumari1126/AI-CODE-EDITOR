// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth"
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: "deployx-demo-91fb6.firebaseapp.com",
//   projectId: "deployx-demo-91fb6",
//   storageBucket: "deployx-demo-91fb6.firebasestorage.app",
//   messagingSenderId: "255107743199",
//   appId: "1:255107743199:web:4f130edb5f3186a903586a"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export const auth=getAuth(app)
// export const googleProvider=new GoogleAuthProvider()

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "aicode-bc240.firebaseapp.com",
  projectId: "aicode-bc240",
  storageBucket: "aicode-bc240.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();