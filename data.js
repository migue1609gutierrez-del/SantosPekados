document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // 1. Obtener los valores de los inputs
    const username = document.getElementById('newUsername').value;
    const email = document.getElementById('newEmail').value;
    const password = document.getElementById('newPassword').value;
    const mensajeDiv = document.getElementById('mensajeRegistro');

    // 2. Crear el objeto del nuevo "pecador" (usuario)
    const nuevoUsuario = {
        username: username,
        email: email,
        password: password // En un proyecto real, esto debería ir encriptado
    };

    // 3. Obtener usuarios existentes de LocalStorage o crear un arreglo vacío si no hay ninguno
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // 4. Verificar si el correo ya existe
    const existe = usuarios.find(user => user.email === email);

    if (existe) {
        mensajeDiv.style.color = "#6B4423"; // Tu color marrón
        mensajeDiv.textContent = "Este correo ya está registrado. ¡Intenta con otro!";
    } else {
        // 5. Agregar el nuevo usuario al arreglo y guardar en LocalStorage
        usuarios.push(nuevoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        // 6. Mostrar mensaje de éxito
        mensajeDiv.style.color = "#D4AF37"; // Tu color Oro
        mensajeDiv.textContent = "¡Registro celestial exitoso! Bienvenido a Santos Pekados.";

        // 7. Limpiar el formulario
        document.getElementById('registroForm').reset();

        // Opcional: Redirigir al menú después de 2 segundos
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 2000);
    }
});


// Función para cambiar entre pestañas
function showTab(tab) {
    const loginSec = document.getElementById('section-login');
    const registroSec = document.getElementById('section-registro');
    const tabL = document.getElementById('tabLogin');
    const tabR = document.getElementById('tabRegistro');

    if (tab === 'login') {
        loginSec.style.display = 'block';
        registroSec.style.display = 'none';
        tabL.classList.add('active');
        tabR.classList.remove('active');
    } else {
        loginSec.style.display = 'none';
        registroSec.style.display = 'block';
        tabL.classList.remove('active');
        tabR.classList.add('active');
    }
}

// LÓGICA DE REGISTRO
document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('newUsername').value;
    const email = document.getElementById('newEmail').value;
    const password = document.getElementById('newPassword').value;
    const mensaje = document.getElementById('mensajeRegistro');

    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (usuarios.find(u => u.email === email)) {
        mensaje.innerHTML = `<span style="color: red;">El correo ya existe.</span>`;
    } else {
        usuarios.push({ username, email, password });
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        mensaje.innerHTML = `<span style="color: green;">¡Registro exitoso! Ya puedes entrar.</span>`;
        setTimeout(() => showTab('login'), 1500); // Lo mueve al login automáticamente
    }
});

// LÓGICA DE LOGIN
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const mensaje = document.getElementById('mensajeLogin');

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(u => u.email === email && u.password === password);

    if (usuario) {
        mensaje.innerHTML = `<span style="color: green;">¡Bienvenido ${usuario.username}!</span>`;
        localStorage.setItem('sesionActiva', JSON.stringify(usuario));
        setTimeout(() => window.location.href = "menu.html", 1000);
    } else {
        mensaje.innerHTML = `<span style="color: red;">Correo o contraseña incorrectos.</span>`;
    }
});