// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3QegzMPlHEio0QVsrSUBygdgC0v5GgcE",
  authDomain: "physical-event-experienc-c563f.firebaseapp.com",
  projectId: "physical-event-experienc-c563f",
  storageBucket: "physical-event-experienc-c563f.firebasestorage.app",
  messagingSenderId: "361579220359",
  appId: "1:361579220359:web:a9d5d5c95568aa1a1ad722",
  measurementId: "G-C92X7CRMK1"
};

// Initialize Firebase (Compat SDK - loaded via CDN in index.html)
let db = null;
try {
    if (typeof firebase !== 'undefined') {
        firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        if (typeof firebase.analytics === 'function') {
            firebase.analytics();
        }
        console.log("✅ Firebase initialized successfully");
    } else {
        console.warn("⚠️ Firebase SDK not found. Running in mock mode.");
    }
} catch (e) {
    console.error("❌ Firebase Initialization Error:", e);
}

const firebaseRef = window.firebase || null;
export { db, firebaseRef as firebase };
