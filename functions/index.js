const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// Cloud Function triggered on new registration in Firestore
exports.onRegistrationCreated = functions.firestore
    .document("registrations/{docId}")
    .onCreate(async (snap, context) => {
        const newValue = snap.data();
        const email = newValue.email;
        const name = newValue.name;

        // Perform backend logic here:
        // 1. Send confirmation email via SendGrid, Mailchimp, or Nodemailer
        // 2. Validate data server-side
        // 3. Integrate with payment gateway if not done earlier

        console.log(`New registration confirmed for: ${name} (${email})`);

        // Example: Add a validation flag back to the document
        return snap.ref.set({
            backendProcessedAt: admin.firestore.FieldValue.serverTimestamp(),
            welcomeEmailStatus: "pending"
        }, { merge: true });
    });
