<?php
ob_clean();
header('Content-Type: application/json');
include 'config.php'; 

try {
    $conn->begin_transaction(); 

  
    $nombre_u = $_POST['usuario'];
    $pass     = password_hash($_POST['password'], PASSWORD_DEFAULT); 
    $tel      = $_POST['telefono'];
    $email    = $_POST['email'] ?: NULL;
    $rol      = 'veterinario';

    $sql1 = "INSERT INTO persona (nombre_usuario, contrasena, telefono, email, rol) VALUES (?, ?, ?, ?, ?)";
    $stmt1 = $conn->prepare($sql1);
    $stmt1->bind_param("sssss", $nombre_u, $pass, $tel, $email, $rol);
    $stmt1->execute();

  
    $id_persona = $conn->insert_id;

  
    $nombre_real = $_POST['nombre']; 
    $espec       = $_POST['especialidad'];
    $bio         = $_POST['biografia'];
    $foto        = $_POST['foto'] ?: 'img/default-vete.jpg';

  
    $sql2 = "INSERT INTO veterinario (id_veterinario, nombre_usuario, telefono, especialidad, biografia, foto) 
            VALUES (?, ?, ?, ?, ?, ?)";
    $stmt2 = $conn->prepare($sql2);
    $stmt2->bind_param("isssss", $id_persona, $nombre_real, $tel, $espec, $bio, $foto);
    $stmt2->execute();

    $conn->commit(); 
    echo json_encode(["success" => true]);

} catch (Exception $e) {
    $conn->rollback(); 
    echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
}