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
        const showLogin = formType === 'login';

        loginTab.classList.toggle('active', showLogin);
        registerTab.classList.toggle('active', !showLogin);

        loginTab.setAttribute('aria-selected', String(showLogin));
        registerTab.setAttribute('aria-selected', String(!showLogin));

        loginForm.hidden = !showLogin;
        registerForm.hidden = showLogin;

        loginForm.classList.toggle('active', showLogin);
        registerForm.classList.toggle('active', !showLogin);
    }

    loginTab.addEventListener('click', () => switchForm('login'));
    registerTab.addEventListener('click', () => switchForm('register'));

});