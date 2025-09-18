import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault()
    // Si usas serviceAccount.json, lo cargas aquí
  });
}

export const db = admin.firestore();

