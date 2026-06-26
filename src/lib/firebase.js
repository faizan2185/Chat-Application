import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBOiuQDCHvQiMtnx0BX0KRHuwhGHwrctqY",
  authDomain: "mychat-c60ea.firebaseapp.com",
  projectId: "mychat-c60ea",
  storageBucket: "mychat-c60ea.appspot.com",
  messagingSenderId: "657630526896",
  appId: "1:657630526896:web:11532b97999b47dce56a75"
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);


//  src/lib/firebase.js

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// // ✅ Correct Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyBOiuQDCHvQiMtnx0BX0KRHuwhGHwrctqY",
//   authDomain: "mychat-c60ea.firebaseapp.com",
//   projectId: "mychat-c60ea",
//   storageBucket: "mychat-c60ea.appspot.com", // ✅ MUST be .appspot.com
//   messagingSenderId: "657630526896",
//   appId: "1:657630526896:web:11532b97999b47dce56a75"
// };

// // ✅ Initialize Firebase app
// const app = initializeApp(firebaseConfig);

// // ✅ Export initialized services
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export const storage = getStorage(app);
