// Publishes firestore.rules to the Firebase project named in the service account key.
// Firebase checks the rules first, so a typo fails here and the live rules stay as they were.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(new URL("./node_modules/", import.meta.url));
const admin = require("firebase-admin");

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) { console.error("Missing the FIREBASE_SERVICE_ACCOUNT secret. Add it under Settings > Secrets and variables > Actions."); process.exit(1); }
let key;
try { key = JSON.parse(raw); } catch { console.error("FIREBASE_SERVICE_ACCOUNT isn't valid JSON. Paste the whole key file, braces included."); process.exit(1); }

admin.initializeApp({ credential: admin.credential.cert(key), projectId: key.project_id });
const source = readFileSync("firestore.rules", "utf8");
try {
  const ruleset = await admin.securityRules().releaseFirestoreRulesetFromSource(source);
  console.log(`Published firestore.rules to ${key.project_id} (${ruleset.name}).`);
} catch (e) {
  console.error("Firebase refused the rules:", e.message);
  process.exit(1);
}
