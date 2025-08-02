// scripts/login.js
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Verificar si ya está autenticado
    checkAuthState().then(user => {
        if (user) {
            window.location.href = 'contenidopremiun.html';
        }
    });

    // Manejar envío del formulario
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Limpiar errores previos
        clearErrors();

        // Validaciones básicas
        if (!validateForm(email, password)) {
            return;
        }

        // Mostrar estado de carga
        setLoadingState(true);

        try {
            // Intentar iniciar sesión con Firebase
            await signInWithEmail(email, password);
            
            // Si el checkbox está marcado, establecer persistencia
            if (rememberMeCheckbox.checked) {
                await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
            } else {
                await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
            }

            // Redireccionar al contenido premium
            window.location.href = 'contenidopremiun.html';

        } catch (error) {
            console.error('Error de autenticación:', error);
            handleAuthError(error);
        } finally {
            setLoadingState(false);
        }
    });

    // Validación en tiempo real
    emailInput.addEventListener('blur', function() {
        validateEmail(this.value);
    });

    passwordInput.addEventListener('blur', function() {
        validatePassword(this.value);
    });

    // Efecto visual en los inputs
    const inputs = [emailInput, passwordInput];
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.style.transform = 'scale(1.02)';
            this.style.borderColor = '#667eea';
        });

        input.addEventListener('blur', function() {
            this.parentNode.style.transform = 'scale(1)';
            if (!this.value) {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });

    // Animación de entrada
    animateLoginCard();
});

// Función para validar el formulario
function validateForm(email, password) {
    let isValid = true;

    if (!validateEmail(email)) {
        isValid = false;
    }

    if (!validatePassword(password)) {
        isValid = false;
    }

    return isValid;
}

// Función para validar email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailError = document.getElementById('emailError');

    if (!email) {
        showError(emailError, 'El email es requerido');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError(emailError, 'Ingresa un email válido');
        return false;
    }

    hideError(emailError);
    return true;
}

// Función para validar contraseña
function validatePassword(password) {
    const passwordError = document.getElementById('passwordError');

    if (!password) {
        showError(passwordError, 'La contraseña es requerida');
        return false;
    }

    if (password.length < 6) {
        showError(passwordError, 'La contraseña debe tener al menos 6 caracteres');
        return false;
    }

    hideError(passwordError);
    return true;
}

// Función para mostrar errores
function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    errorElement.style.animation = 'shake 0.5s ease-in-out';
}

// Función para ocultar errores
function hideError(errorElement) {
    errorElement.classList.remove('show');
}

// Función para limpiar todos los errores
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        hideError(element);
    });
}

// Función para manejar errores de autenticación
function handleAuthError(error) {
    const generalError = document.getElementById('generalError');
    let message = 'Error al iniciar sesión. Verifica tus credenciales.';

    switch (error.code) {
        case 'auth/user-not-found':
            message = 'Usuario no encontrado. Verifica tu email.';
            break;
        case 'auth/wrong-password':
            message = 'Contraseña incorrecta.';
            break;
        case 'auth/invalid-email':
            message = 'Email inválido.';
            break;
        case 'auth/user-disabled':
            message = 'Esta cuenta ha sido deshabilitada.';
            break;
        case 'auth/too-many-requests':
            message = 'Demasiados intentos fallidos. Intenta más tarde.';
            break;
        case 'auth/network-request-failed':
            message = 'Error de conexión. Verifica tu internet.';
            break;
        default:
            message = 'Error inesperado. Intenta nuevamente.';
    }

    showError(generalError, message);
}

// Función para manejar estado de carga
function setLoadingState(isLoading) {
    const loginBtn = document.getElementById('loginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoading = loginBtn.querySelector('.btn-loading');

    if (isLoading) {
        loginBtn.disabled = true;
        loginBtn.classList.add('loading');
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
    } else {
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// Función para animar la tarjeta de login
function animateLoginCard() {
    const loginCard = document.querySelector('.login-card');
    const loginBenefits = document.querySelector('.login-benefits');

    if (loginCard) {
        loginCard.style.opacity = '0';
        loginCard.style.transform = 'translateY(30px)';
        loginCard.style.transition = 'all 0.8s ease';

        setTimeout(() => {
            loginCard.style.opacity = '1';
            loginCard.style.transform = 'translateY(0)';
        }, 100);
    }

    if (loginBenefits) {
        loginBenefits.style.opacity = '0';
        loginBenefits.style.transform = 'translateX(30px)';
        loginBenefits.style.transition = 'all 0.8s ease';

        setTimeout(() => {
            loginBenefits.style.opacity = '1';
            loginBenefits.style.transform = 'translateX(0)';
        }, 300);
    }

    // Animar los beneficios uno por uno
    const benefitItems = document.querySelectorAll('.login-benefits li');
    benefitItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        item.style.transition = 'all 0.5s ease';

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 500 + (index * 100));
    });

    // Agregar animación CSS para shake
    if (!document.querySelector('#login-animations')) {
        const style = document.createElement('style');
        style.id = 'login-animations';
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    }
}