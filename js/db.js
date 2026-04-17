import { db, firebase } from './firebase-config.js';

// In-memory fallback if Firebase is not connected
let mockRegistrations = [
    { name: "Alice Johnson", email: "alice@example.com", phone: "555-0001", ticket: "vip", timestamp: new Date() },
    { name: "Bob Smith", email: "bob@example.com", phone: "555-0002", ticket: "general", timestamp: new Date() },
    { name: "Charlie Davis", email: "charlie@example.com", phone: "555-0003", ticket: "vip", timestamp: new Date() }
];
let listeners = [];

export const submitRegistration = async (data) => {
    if (db) {
        // Use genuine Firestore
        return await db.collection("registrations").add({
            ...data,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
    } else {
        // Mock fallback
        console.log("Mock Registration Sent:", data);
        return new Promise((resolve) => {
            setTimeout(() => {
                mockRegistrations.unshift(data);
                listeners.forEach(cb => cb([...mockRegistrations]));
                resolve({ id: "mock-id-" + Math.random().toString(36).substr(2, 9) });
            }, 800);
        });
    }
};

export const getRegistrations = (callback) => {
    if (db) {
        // Realtime Firestore Listener
        return db.collection("registrations")
            .orderBy("timestamp", "desc")
            .onSnapshot((snapshot) => {
                const regs = [];
                snapshot.forEach((doc) => regs.push({ id: doc.id, ...doc.data() }));
                callback(regs);
            });
    } else {
        // Mock fallback
        console.log("Using Mock Dashboard Data");
        listeners.push(callback);
        // initial trigger
        setTimeout(() => callback([...mockRegistrations]), 100);
        
        // return unsubscribe mock
        return () => {
            listeners = listeners.filter(cb => cb !== callback);
        };
    }
};
