// ===== Класс с инкапсуляцией =====
class User {
    #login;
    #password;

    constructor(login, password) {
        this.#login = login;
        this.#password = password;
    }

    // публичный метод
    checkAuth(login, password) {
        return this.#login === login && this.#password === password;
    }
}

// создаём пользователя
const user = new User("Жылдыз", "1234");

function login() {
    const loginInput = document.getElementById("login").value;
    const passwordInput = document.getElementById("password").value;
    const result = document.getElementById("result");

    if (user.checkAuth(loginInput, passwordInput)) {
        result.textContent = "Вход выполнен успешно";
        result.style.color = "green";
    } else {
        result.textContent = "Неверный логин или пароль";
        result.style.color = "red";
    }
}