const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const showPassword = document.getElementById('showPassword');
const submitBtn = document.getElementById('submitBtn');

const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Регулярні вирази для перевірок
const nameRegex = /^[А-ЯA-Z][а-щА-ЩЬьЮюЯяЇїІіЄєҐґA-Za-z'’`-]+$/u;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRules = [
    {regex: /[A-ZА-ЯЄЇІҐ]/, message: "Має містити хоча б одну велику літеру"},
    {regex: /[a-zа-щьюяіїєґ]/, message: "Має містити хоча б одну маленьку літеру"},
    {regex: /[0-9]/, message: "Має містити хоча б одну цифру"},
    {regex: /[!@#$%^&*]/, message: "Має містити хоча б один спецсимвол (!@#$%^&*)"}
];

// Функція для перевірки імені/прізвища
function validateName(name) {
    if (!name) return "Поле обов'язкове";
    if (!nameRegex.test(name)) return "Допускаються лише українські чи англійські літери, починаючи з великої";
    if (name[0] !== name[0].toUpperCase()) return "Має починатися з великої літери";
    return "";
}

// Валідація email
function validateEmail(val) {
    if (!val) return "Поле обов'язкове";
    if (!emailRegex.test(val)) return "Невірний формат e-mail";
    return "";
}

// Валідація пароля
function validatePassword(val) {
    if (!val) return "Поле обов'язкове";
    if (val.length < 8) return "Пароль має бути не менше 8 символів";
    for (let rule of passwordRules) {
        if (!rule.regex.test(val)) return rule.message;
    }
    return "";
}

// Жива валідація
function liveValidate() {
    // Ім'я
    const fnError = validateName(firstName.value.trim());
    setValidation(firstName, firstNameError, fnError);

    // Прізвище
    const lnError = validateName(lastName.value.trim());
    setValidation(lastName, lastNameError, lnError);

    // Email
    const emError = validateEmail(email.value.trim());
    setValidation(email, emailError, emError);

    // Пароль
    const pError = validatePassword(password.value);
    setValidation(password, passwordError, pError);

    // Активація кнопки
    submitBtn.disabled = fnError || lnError || emError || pError;
}

// Функція для стилю і повідомлення
function setValidation(input, errorElem, errorMsg) {
    if (errorMsg) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElem.textContent = errorMsg;
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElem.textContent = "";
    }
}

// Для показу/приховування пароля
showPassword.addEventListener('change', function() {
    password.type = this.checked ? 'text' : 'password';
});

[firstName, lastName, email, password].forEach(el => {
    el.addEventListener('input', liveValidate);
});
window.addEventListener('DOMContentLoaded', liveValidate);

// Обробка submits
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    liveValidate();
    if (!submitBtn.disabled) {
        const result = {
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            password: password.value
        };
        alert(JSON.stringify(result, null, 2));
        console.log(result);
    }
});
