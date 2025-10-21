<?php
// Configuración de la conexión a la base de datos MySQL
$servername = "localhost"; 
$username = "root"; 
$password = ""; 
$dbname = "login"; 

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar la conexión
if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

// Verificar el tipo de solicitud (registro o inicio de sesión)
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if ($_POST["tipo"] == "registro") {
        // Procesar solicitud de registro
        $correo = $_POST["correo"];
        $contrasena = $_POST["contrasena"];
        
        // Insertar datos en la base de datos
        $sql = "INSERT INTO usuarios (correo, contrasena) VALUES ('$correo', '$contrasena')";
        if ($conn->query($sql) === TRUE) {
            echo "Registro exitoso";
        } else {
            echo "Error al registrar: " . $conn->error;
        }
    } elseif ($_POST["tipo"] == "login") {
        // Procesar solicitud de inicio de sesión
        $correo = $_POST["correo"];
        $contrasena = $_POST["contrasena"];
        
        // Verificar las credenciales en la base de datos
        $sql = "SELECT * FROM usuarios WHERE correo='$correo' AND contrasena='$contrasena'";
        $result = $conn->query($sql);
        if ($result->num_rows > 0) {
            echo "Inicio de sesión exitoso";
        } else {
            echo "Correo o contraseña incorrectos";
        }
    } else {
        // Tipo de solicitud no válido
        echo "Tipo de solicitud no válido";
    }
} else {
    // Método de solicitud no válido
    echo "Método de solicitud no válido";
}

$conn->close();
?>
