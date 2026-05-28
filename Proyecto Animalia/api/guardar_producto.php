<?php
header('Content-Type: application/json');
include 'config.php'; 

try {
  
    $nombre    = $_POST['nombre'];
     $desc      = $_POST['descripcion'];
    $precio    = $_POST['precio'];
    $categoria = strtolower($_POST['categoria']); 
    $imagen    = $_POST['imagen'];

    if (empty($imagen)) { $imagen = 'img/pienso pollo.jpg'; }

  
$sql = "INSERT INTO productos (nombre, descripcion, categoria, stock, precio, imagen, id_proveedor) 
        VALUES (?, ?, ?, 0, ?, ?, 1)";

$stmt = $conn->prepare($sql);
if (!$stmt) {
    throw new Exception("Error en preparación: " . $conn->error);
}


$stmt->bind_param("sssds", $nombre, $desc, $categoria, $precio, $imagen);

if ($stmt->execute()) {
       
        $nuevo_id = $conn->insert_id; 
        echo json_encode([
            "success" => true, 
            "message" => "Insertado correctamente", 
            "id_creado" => $nuevo_id
        ]);
    } else {
        throw new Exception("Error al ejecutar: " . $stmt->error);
    }

} catch (Exception $e) {
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>