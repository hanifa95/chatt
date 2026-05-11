// Firebase core
import { initializeApp } from "firebase/app";

// Auth
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Analytics (опционально)
import { getAnalytics } from "firebase/analytics";

// Конфигурация Firebase
// const firebaseConfig = {
//   apiKey: "AIzaSyCd2HOj6wNoZpi_tEKacbyN374ug0vPNlw",
//   authDomain: "first-bd55e.firebaseapp.com",
//   projectId: "first-bd55e",
//   storageBucket: "first-bd55e.firebasestorage.app",
//   messagingSenderId: "306228559688",
//   appId: "1:306228559688:web:8eb42a7e55f83d97f23d7d",
//   measurementId: "G-8DTRG41LYT"
// };

const firebaseConfig = {
  apiKey: "AIzaSyArbFjlAE5t69BlqfgAW1aj7j0fQ9gWlgY",
  authDomain: "chat-e7328.firebaseapp.com",
  projectId: "chat-e7328",
  storageBucket: "chat-e7328.firebasestorage.app",
  messagingSenderId: "800549188817",
  appId: "1:800549188817:web:d69de0abec9a61a65a41f0",
  measurementId: "G-WTNBR9BEJD"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Инициализация сервисов
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Analytics (можно удалить, если не нужен)
export const analytics = getAnalytics(app);