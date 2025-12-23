const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

document.addEventListener("DOMContentLoaded", function () {
    const signUpForm = document.querySelector(".form-container.sign-up form");
    const signInForm = document.querySelector(".form-container.sign-in form");

    signUpForm.addEventListener("submit", function (e) {
        e.preventDefault(); 
        const firstName = signUpForm.querySelector("input[placeholder='First name']").value;
        const secondName = signUpForm.querySelector("input[placeholder='secound name']").value;

        alert(`Welcome, ${firstName} ${secondName}! Thanks for signing up ❤🥰`);
        signUpForm.reset(); 
    });

    signInForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = signInForm.querySelector("input[placeholder='Email']").value;

        alert(`Welcome back! We're glad to see you again, ${email}. 😊`);
        signInForm.reset(); 
    });
});




