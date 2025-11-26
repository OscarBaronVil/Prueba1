const contraseña = "Hola1234"
const usuario = "Oscar"
const UsuarioIntroducido = document.getElementById("Usuario")
const ContraseñaIntroducida = document.getElementById("Contraseña")
const boton = document.getElementById("acceso")
const mensaje = document.getElementById("mensaje")

function verificar() {
    function verificarUsuario(){

        if(UsuarioIntroducido.value != usuario || ContraseñaIntroducida.value != contraseña){

            mensaje.innerText = "Credenciales incorrectas"
            return false

        }else if (UsuarioIntroducido.value === usuario && ContraseñaIntroducida.value === contraseña){}

            mensaje.innerText= "Credenciales correcta"
            return true
        
    }

    const VerificarContraseña = verificarUsuario()

    if(VerificarContraseña){

        window.location.href = "pagina.html"

    }

    
}

boton.addEventListener("click", verificar)