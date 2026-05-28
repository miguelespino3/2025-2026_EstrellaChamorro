<?php

include 'config.php'; 
header('Content-Type: application/json');


$data = json_decode(file_get_contents('php://input'), true);


if(isset($data['id_cita']) && isset($data['estado'])){
    $id = intval($data['id_cita']);
    $estado = $conn->real_escape_string($data['estado']);
    
   
    if(!isset($_SESSION['id_persona'])){
        echo json_encode(['success' => false, 'message' => 'Sesion no activa']);
        exit;
    }

    $sql = "UPDATE cita SET estado = '$estado' WHERE id_cita = $id";
    
    if($conn->query($sql)){
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => $conn->error]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Datos incompletos']);
}
?>