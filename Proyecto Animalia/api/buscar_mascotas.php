<?php
// Limpiamos cualquier salida previa para evitar errores de formato
ob_clean();
include 'config.php';
header('Content-Type: application/json');

// Desactivamos errores en pantalla para que no ensucien el JSON
ini_set('display_errors', 0);

$q = isset($_GET['query']) ? $_GET['query'] : '';

try {
  
    $sql = "SELECT 
                M.id_mascota, 
                M.nombre, 
                M.especie, 
                M.raza, 
                C.nombre_usuario AS nombre_dueño 
            FROM mascotas M
            INNER JOIN cliente C ON M.id_cliente = C.id_cliente
            WHERE M.nombre LIKE ? 
            LIMIT 10";

    $stmt = $conn->prepare($sql);
    $search = "%$q%";
    $stmt->bind_param("s", $search);
    $stmt->execute();
    $result = $stmt->get_result();

    $data = [];
    while($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);

} catch (Exception $e) {
    // Si algo falla, enviamos el error como JSON
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
exit;