// Configuración de Firebase
// IMPORTANTE: Reemplaza estos valores con tu configuración real de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBGntoRip37Eqy8i3BGazO5U0l7jO61NW4",
  authDomain: "blogpremiun-5299e.firebaseapp.com",
  projectId: "blogpremiun-5299e",
  storageBucket: "blogpremiun-5299e.firebasestorage.app",
  messagingSenderId: "861657417903",
  appId: "1:861657417903:web:3182dd1c4c1fd8ff1eac5a",
  measurementId: "G-BM8WQ52F1T"
};


// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Obtener referencia de autenticación
const auth = firebase.auth();

// Función para verificar el estado de autenticación
function checkAuthState() {
    return new Promise((resolve) => {
        auth.onAuthStateChanged((user) => {
            resolve(user);
        });
    });
}

// Función para cerrar sesión
function signOut() {
    return auth.signOut();
}

// Función para iniciar sesión con email y contraseña
function signInWithEmail(email, password) {
    return auth.signInWithEmailAndPassword(email, password);
}

// Función para verificar si el usuario está autenticado
async function requireAuth() {
    const user = await checkAuthState();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}