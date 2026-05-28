<?php
error_reporting(0);
ini_set('display_errors', 0);
header('Content-Type: application/json');
session_start();

include 'config.php'; 

$response = ["success" => false, "message" => ""];

try {
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    if (!$data) {
        throw new Exception("No se recibieron datos válidos.");
    }

    if (!isset($_SESSION['id_persona'])) {
        throw new Exception("Sesión caducada. Por favor, logueate de nuevo.");
    }

    $id_cliente = $_SESSION['id_persona'];
    $total = $data['total'] ?? 0;
    $fecha = date("Y-m-d H:i:s");
    $metodo = "Tarjeta";

    // Iniciamos una transacción para que si algo falla, no se guarde nada a medias
    $conn->begin_transaction();

    // 1. Insertar el Pedido
    $sql_pedido = "INSERT INTO pedido (metodo_pago, fecha, total, id_cliente) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql_pedido);
    
    if (!$stmt) {
        throw new Exception("Error preparando pedido: " . $conn->error);
    }

    $stmt->bind_param("ssdi", $metodo, $fecha, $total, $id_cliente);
    
    if ($stmt->execute()) {
        $id_pedido_nuevo = $conn->insert_id;

        // 2. Preparar inserción de productos y actualización de stock
        $sql_prod = "INSERT INTO pedido_producto (id_pedido, id_producto) VALUES (?, ?)";
        $stmt_p = $conn->prepare($sql_prod);

        // SQL para restar stock (solo si es mayor a 0)
        $sql_update_stock = "UPDATE productos SET stock = stock - 1 WHERE id_producto = ? AND stock > 0";
        $stmt_stock = $conn->prepare($sql_update_stock);

        foreach ($data['carrito'] as $indice => $prod) {
            if (!isset($prod['id_producto'])) {
                throw new Exception("Producto sin ID detectado.");
            }
            
            $id_p = intval($prod['id_producto']);

            // A. Restar el stock
            $stmt_stock->bind_param("i", $id_p);
            $stmt_stock->execute();

            // Si no se afectó ninguna fila, significa que el stock ya era 0
            if ($stmt_stock->affected_rows === 0) {
                throw new Exception("Lo sentimos, el producto '" . $prod['nombre'] . "' se acaba de agotar.");
            }

            // B. Registrar en pedido_producto
            $stmt_p->bind_param("ii", $id_pedido_nuevo, $id_p);
            $stmt_p->execute();
        }

        // Si todo salió bien, confirmamos los cambios en la DB
        $conn->commit();
        $response["success"] = true;
        $response["message"] = "¡Compra realizada! El producto ya no está disponible para otros.";
    } else {
        throw new Exception("Error al ejecutar pedido.");
    }

} catch (Exception $e) {
    // Si algo falló, deshacemos cualquier cambio (rollback)
    if (isset($conn)) $conn->rollback();
    $response["message"] = $e->getMessage();
}

echo json_encode($response);