document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const inputs = {
        nombre: document.getElementById('nombre'),
        email: document.getElementById('email'),
        rol: document.getElementById('rol'),
        terminos: document.getElementById('terminos')
    };
    const mensajeExito = document.getElementById('mensajeExito');

    // Expresión regular básica para validar email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Función para marcar error
    const marcarError = (inputElement, tieneError) => {
        const grupo = document.getElementById(`grupo-${inputElement.id}`);
        if (tieneError) {
            grupo.classList.add('is-invalid');
        } else {
            grupo.classList.remove('is-invalid');
        }
    };

    
    const validarNombre = () => {
        const valor = inputs.nombre.value.trim();
        const esInvalido = valor.length < 3;
        marcarError(inputs.nombre, esInvalido);
        return !esInvalido;
    };

    const validarEmail = () => {
        const valor = inputs.email.value.trim();
        const esInvalido = !regexEmail.test(valor);
        marcarError(inputs.email, esInvalido);
        return !esInvalido;
    };

    const validarRol = () => {
        const esInvalido = inputs.rol.value === '';
        marcarError(inputs.rol, esInvalido);
        return !esInvalido;
    };

    const validarTerminos = () => {
        const esInvalido = !inputs.terminos.checked;
        marcarError(inputs.terminos, esInvalido);
        return !esInvalido;
    };

   
    inputs.nombre.addEventListener('input', validarNombre);
    inputs.email.addEventListener('input', validarEmail);
    inputs.rol.addEventListener('change', validarRol);
    inputs.terminos.addEventListener('change', validarTerminos);

    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita recargar la página
        
        mensajeExito.style.display = 'none';

      
        const nombreValido = validarNombre();
        const emailValido = validarEmail();
        const rolValido = validarRol();
        const terminosValidos = validarTerminos();

      
        if (nombreValido && emailValido && rolValido && terminosValidos) {
            // Aquí conectarías con tu backend/API
            console.log('Datos enviados:', {
                nombre: inputs.nombre.value,
                email: inputs.email.value,
                rol: inputs.rol.value,
                terminosAceptados: inputs.terminos.checked
            });

            
            mensajeExito.style.display = 'block';
            form.reset();
            
            
            document.activeElement.blur();
        }
    });
});
