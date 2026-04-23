document.addEventListener('submit', (e) => {
    e.preventDefault();

    const formId = e.target.id;
    
    if (formId === 'loginForm') {
        alert('Welcome Back! Logging you in...');
    } else if (formId === 'signupForm') {
        alert('Account Created Successfully!');
        window.location.href = "log_in.html";
    }
});