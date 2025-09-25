 
  

 
    // 🔹 Replace with your Firebase config
  // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAxsmjC7r3yR-6HpQnVwXQrSAexIldvdl0",
  authDomain: "login-6eb0b.firebaseapp.com",
  projectId: "login-6eb0b",
  storageBucket: "login-6eb0b.firebasestorage.app",
  messagingSenderId: "1029250057410",
  appId: "1:1029250057410:web:da4c5c8d545d2c543ae75b",
  measurementId: "G-DB6D7S7WZY"
};

// Initialize Firebase
  const app = firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();

   

    let isLogin = true;

    function toggleForm() {
      const formTitle = document.getElementById("formTitle");
      const submitBtn = document.getElementById("submitBtn");
      const toggleLink = document.querySelector(".toggle-link");

      if (isLogin) {
        formTitle.textContent = "Sign Up";
        submitBtn.textContent = "Sign Up";
        toggleLink.textContent = "Already have an account? Login";
      } else {
        formTitle.textContent = "Login";
        submitBtn.textContent = "Login";
        toggleLink.textContent = "Don’t have an account? Sign Up";
      }
      isLogin = !isLogin;
    }

    // 🔹 Email/Password Signup & Login
    document.getElementById("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        let userCredential;
        if (isLogin) {
          userCredential = await auth.signInWithEmailAndPassword(email, password);
        } else {
          userCredential = await auth.createUserWithEmailAndPassword(email, password);
        }
        document.getElementById("userInfo").textContent = "✅ Welcome " + userCredential.user.email;
      } catch (error) {
        document.getElementById("userInfo").textContent = "❌ " + error.message;
      }
    });

    // 🔹 Google Login
    document.getElementById("googleLogin").addEventListener("click", async () => {
      const provider = new firebase.auth.GoogleAuthProvider();
      try {
        const result = await auth.signInWithPopup(provider);
        document.getElementById("userInfo").textContent = "✅ Welcome " + result.user.displayName;
      } catch (error) {
        document.getElementById("userInfo").textContent = "❌ " + error.message;
      }
    });
