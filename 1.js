function validarUsuario() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    const usuarios = [
        {
            nombre: "Alejandro",
            email: "Alejandro@samayoa.com",
            password: "6767"
        },
        {
            nombre: "Maria",
            email: "Maria@samayoa.com",
            password: "1234"
        },
        {
            nombre: "Juan",
            email: "Juan@samayoa.com",
            password: "5678"
        }
    ];

    for (let usuario of usuarios) {
        if (
            name === usuario.nombre &&
            email === usuario.email &&
            password === usuario.password
        ) {
            alert("Usuario validado correctamente");
            return true;
        }
    }

    alert("Usuario o contraseña incorrectos");
    return false;
}