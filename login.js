document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');

    // Check if already logged in
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
    }

    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // Clear previous error
        errorMessage.textContent = '';

        // Simple validation (in real app, this would be server-side)
        if (username === 'admin' && password === 'admin123') {
            // Successful login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);

            if (rememberCheckbox.checked) {
                localStorage.setItem('rememberMe', 'true');
            }

            // Show success message
            errorMessage.style.color = '#27ae60';
            errorMessage.textContent = '로그인 성공! 리다이렉트 중...';

            // Redirect to admin panel
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            // Failed login
            errorMessage.style.color = '#e74c3c';
            errorMessage.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';

            // Shake animation
            loginForm.style.animation = 'shake 0.5s';
            setTimeout(function() {
                loginForm.style.animation = '';
            }, 500);
        }
    });

    // Forgot password link
    document.querySelector('.forgot-password').addEventListener('click', function(e) {
        e.preventDefault();
        alert('비밀번호 재설정 링크가 이메일로 전송되었습니다.\n(데모 버전에서는 실제로 전송되지 않습니다)');
    });
});

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
