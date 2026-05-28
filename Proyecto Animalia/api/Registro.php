<?php
session_start();
include 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = $conn->real_escape_string($_POST['name']);
    $email = $conn->real_escape_string($_POST['email']);
    $password = $_POST['password'];
    $confirmPassword = $_POST['confirm-password'];

    if ($password !== $confirmPassword) {
        echo "<script>alert('Las contraseñas no coinciden'); window.location='../index.php#registro';</script>";
        exit();
    }

    $sql_check = "SELECT * FROM persona WHERE nombre_usuario='$nombre' OR email='$email'";
    $result = $conn->query($sql_check);

    if ($result->num_rows > 0) {
        echo "<script>alert('El usuario o el email ya existen'); window.location='../index.php#registro';</script>";
        exit();
    }

    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    $sql_insert = "INSERT INTO persona (nombre_usuario, contrasena, email) VALUES ('$nombre', '$passwordHash', '$email')";

    if ($conn->query($sql_insert) === TRUE) {
        
        $nuevo_id = $conn->insert_id;

       
        $sql_cliente = "INSERT INTO cliente (id_cliente, nombre_usuario) VALUES ('$nuevo_id', '$nombre')";
        
        if ($conn->query($sql_cliente) === TRUE) {
            $_SESSION['id_persona'] = $nuevo_id;
            $_SESSION['nombre_usuario'] = $nombre;
            $_SESSION['rol'] = 'cliente';
            header("Location: ../index.php#inicio");
            exit();
        } else {
            echo "Error al crear perfil de cliente: " . $conn->error;
        }
    } else {
        echo "Error: " . $conn->error;
    }
}
?>