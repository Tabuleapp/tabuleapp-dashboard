import { initializeApp, getApps } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDqKuxlYIWWZLhaQeYH9ApQReKP6zKbZqg",
  authDomain: "tabuleapp.firebaseapp.com",
  projectId: "tabuleapp",
  storageBucket: "tabuleapp.firebasestorage.app",
  messagingSenderId: "894731422052",
  appId: "1:894731422052:web:e03029be85e9f1d0b69271",
  measurementId: "G-E1SPC4710C",
}

// Initialize Firebase only if it hasn't been initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

export { app, auth, googleProvider }
