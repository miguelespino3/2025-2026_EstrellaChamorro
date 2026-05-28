<?php
// api/get_contactos.php
header('Content-Type: application/json');
include 'config.php';


$sql = "SELECT * FROM contactos ORDER BY fecha DESC";
$resultado = $conn->query($sql);

$contactos = [];
while ($fila = $resultado->fetch_assoc()) {
    $contactos[] = $fila;
}

echo json_encode($contactos);
?>