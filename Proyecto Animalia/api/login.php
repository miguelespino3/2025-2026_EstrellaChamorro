<?php
session_start();
include 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuarioInput = $conn->real_escape_string(trim($_POST['usuario']));
    $passwordInput = trim($_POST['password']);

    $sql = "SELECT * FROM persona WHERE nombre_usuario='$usuarioInput' OR email='$usuarioInput'";
    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        
        if (password_verify($passwordInput, $row['contrasena'])) {
            $_SESSION['id_persona'] = $row['id_persona'];
            $_SESSION['nombre_usuario'] = $row['nombre_usuario'];

            $id = $row['id_persona'];
            $rolBD = $row['rol']; 

            
            if ($rolBD === 'admin') {
                $_SESSION['rol'] = 'admin';
                header("Location: ../index.php#panel-admin");
            } 
            else {
                
                $sql_vet = "SELECT id_veterinario FROM veterinario WHERE id_veterinario = '$id'";
                $res_vet = $conn->query($sql_vet);

                if ($res_vet && $res_vet->num_rows > 0) {
                    $_SESSION['rol'] = 'veterinario';
                    header("Location: ../index.php#panel-vete");
                } else {
                    
                    $_SESSION['rol'] = 'cliente';
                    header("Location: ../index.php#inicio");
                }
            }
            exit();
        } else {
            echo "<script>alert('Contraseña incorrecta'); window.location='../index.php#login';</script>";
        }
    } else {
        echo "<script>alert('Usuario no encontrado'); window.location='../index.php#login';</script>";
    }
}
?>