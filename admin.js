document.addEventListener('DOMContentLoaded', function() {
    cargarUsuarios();
});

function cargarUsuarios() {
    const listaBody = document.getElementById('listaUsuariosBody');
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Limpiar tabla antes de cargar
    listaBody.innerHTML = '';

    if (usuarios.length === 0) {
        listaBody.innerHTML = '<tr><td colspan="3" style="padding: 20px;">No hay usuarios registrados aún.</td></tr>';
        return;
    }

    usuarios.forEach((usuario, index) => {
        const fila = document.createElement('tr');
        fila.style.borderBottom = "1px solid #F8F7F3";

        fila.innerHTML = `
            <td style="padding: 15px;">${usuario.username}</td>
            <td style="padding: 15px;">${usuario.email}</td>
            <td style="padding: 15px;">
                <button onclick="eliminarUsuario(${index})" style="background: none; border: 1px solid #D4AF37; color: #6B4423; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Eliminar</button>
            </td>
        `;
        listaBody.appendChild(fila);
    });
}

function eliminarUsuario(index) {
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    if (confirm(`¿Estás seguro de eliminar a ${usuarios[index].username}?`)) {
        usuarios.splice(index, 1); // Quitar el usuario del arreglo
        localStorage.setItem('usuarios', JSON.stringify(usuarios)); // Guardar cambios
        cargarUsuarios(); // Recargar tabla
    }
}

function borrarTodo() {
    if (confirm("¡ATENCIÓN! Esto borrará a TODOS los usuarios. ¿Continuar?")) {
        localStorage.removeItem('usuarios');
        cargarUsuarios();
    }
}