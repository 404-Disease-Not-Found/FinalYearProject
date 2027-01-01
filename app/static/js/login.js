document.addEventListener('DOMContentLoaded', () => {
    const authPage = document.querySelector('.auth-page');
    const getStarted = document.getElementById('getStarted');
    const toLanding = document.getElementById('toLanding');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // apply navigation from landing page to login/register and vice versa
    if (getStarted && authPage) {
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
    

    // default to login form on page load
    switchForm('login');

});