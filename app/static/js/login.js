document.addEventListener('DOMContentLoaded', () => {
    const authPage = document.querySelector('.auth-page');
    const getStarted = document.getElementById('getStarted');
    const toLanding = document.getElementById('toLanding');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // apply navigation from landing page to login/register and vice versa
    if (getStarted && authPage && toLanding) {
        getStarted.addEventListener('click', () => {
            authPage.classList.add('auth-mode');
            window.scrollTo({top: 0, behaviour: 'smooth' });
        });
    }

    if (toLanding && authPage) {
        toLanding.addEventListener('click', () => {
            authPage.classList.remove('auth-mode');
            window.scrollTo({top: 0, behaviour: 'smooth' });
        });
    }

    // implementation of tab and hence, form switching
    function switchForm(formType) {
        const showLogin = formType === 'login'; // gives boolean value

        loginTab.classList.toggle('active', showLogin); // adds or remove active class to tabs
        registerTab.classList.toggle('active', !showLogin);

        loginTab.setAttribute('aria-selected', String(showLogin)); // sets aria-selected to true or false for tabs
        registerTab.setAttribute('aria-selected', String(!showLogin));

        loginForm.hidden = !showLogin; // forms hidden when appropriate
        registerForm.hidden = showLogin;

        loginForm.classList.toggle('active', showLogin); // active class for forms added or removed accordingly
        registerForm.classList.toggle('active', !showLogin);
    }

    loginTab.addEventListener('click', () => switchForm('login')); //apply switchForm to the tabs and the forms will be sorted anyways
    registerTab.addEventListener('click', () => switchForm('register'));

    // code to allow switching tabs for switch-prompt text (refer to login.html if confused)
    document.querySelectorAll('[data-switch]').forEach(button => {
        button.addEventListener('click', () => {
            switchForm(button.dataset.switch);
        });
    });

    // toggle password visibility
    document.querySelectorAll('.password-toggle').forEach(button => {   // find all toggle buttons
        button.addEventListener('click', () => {    // listen for clicks
            const targetId = button.dataset.target;     // identify password field, loginPassword or registerPassword
            const passwordInput = document.getElementById(targetId);    // get the element of that field
            const icon = button.querySelector('i');     // get the icon as well as it will be toggled

            if (!passwordInput || !icon) return;    // if neither exist we must return

            const isPassword = passwordInput.type === 'password';   // boolean to help us determine the field type...text(visible) or password(dots)
            passwordInput.type = isPassword ? 'text' : 'password';  // if isPassword is true, change the type to text and vice versa applies

            icon.classList.toggle('fa-eye', !isPassword);   // if the type is text then fa-eye is removed
            icon.classList.toggle('fa-eye-slash', isPassword);  // if the type is password then fa-eye-slash is added
            button.setAttribute('aria-label', isPassword ? 'Hide password' : "Show Password"    // when the password is hidden, the button shows is and vice versa

            );
        });
    });

    // default to login form on page load
    switchForm('login');

});