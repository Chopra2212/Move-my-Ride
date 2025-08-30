import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

// const firebaseConfig = {
//   apiKey: process.env.APIKEY,
//   authDomain: process.env.AUTHDOMAIN,
//   projectId: process.env.PROJECTID,
//   storageBucket: process.env.STORAGEBUCKET,
//   messagingSenderId: process.env.MESSAGINGSENDERID,
//   appId: process.env.APPID,
//   measurementId: process.env.MEASUREMENTID
// };

const firebaseConfig = {
  apiKey: "AIzaSyB8CCJd6WKCBQGS80Kz2Q74HaknoI45Uqc",
  authDomain: "vehobs.firebaseapp.com",
  projectId: "vehobs",
  storageBucket: "vehobs.appspot.com",
  messagingSenderId: "908710117036",
  appId: "1:908710117036:web:6d6be9e2f7c529d1dd6909",
  measurementId: "G-QD7PVBWWXZs"
};

  const app = initializeApp(firebaseConfig);
  const storage = getStorage(app);
  
  export { storage };
