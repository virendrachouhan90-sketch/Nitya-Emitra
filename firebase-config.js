// Firebase Console > Project settings > Your apps > Web app se values yahan paste karein.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Admin banane ke liye Firebase Authentication me admin ka email add karein,
// phir Firestore /admins/{uid} document me { role: "admin" } save karein.
export const SHOP = {
  name: "NITYA E-MITRA",
  phone: "9636614735",
  whatsapp: "919636614735",
  address: "Balad Road, Panchmukhi Balaji Mandir ke paas, Beawar"
};
