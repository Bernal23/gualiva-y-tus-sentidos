document.addEventListener("DOMContentLoaded", function() {
    var registroForm = document.getElementById("registroForm");
    var loginForm = document.getElementById("loginForm");

    if (registroForm) {
        registroForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Evitar que se envíe el formulario

            var correo = registroForm.querySelector("#correo_registro").value;
            var contrasena = registroForm.querySelector("#contrasena_registro").value;

            enviarDatos("guardar_datos.php", "registro", correo, contrasena, function(response) {
                alert(response);
            });
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Evitar que se envíe el formulario

            var correo = loginForm.querySelector("#correo_login").value;
            var contrasena = loginForm.querySelector("#contrasena_login").value;

            enviarDatos("guardar_datos.php", "login", correo, contrasena, function(response) {
                if (response === "Inicio de sesión exitoso") {
                    alert(response);
                } else {
                    alert("Error al iniciar sesión");
                }
            });
        });
    }

    function enviarDatos(url, tipo, correo, contrasena, callback) {
        var xhr = new XMLHttpRequest();
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.onreadystatechange = function() {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    callback(xhr.responseText);
                } else {
                    callback("Error al enviar los datos");
                }
            }
        };
        var params = "tipo=" + tipo + "&correo=" + encodeURIComponent(correo) + "&contrasena=" + encodeURIComponent(contrasena);
        xhr.send(params);
    }
});
