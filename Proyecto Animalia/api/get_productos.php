<?php

header('Content-Type: application/json');

include 'config.php';


$conn->set_charset("utf8");


$categoria = isset($_GET['categoria']) ? $_GET['categoria'] : '';


if ($categoria != '') {
    
    $stmt = $conn->prepare("SELECT * FROM productos WHERE categoria = ?");
    $stmt->bind_param("s", $categoria);
    $stmt->execute();
    $result = $stmt->get_result();
} else {
    $result = $conn->query("SELECT * FROM productos");
}

$productos = [];

if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $productos[] = $row;
    }
}

echo json_encode($productos);

if (isset($stmt)) { $stmt->close(); }
$conn->close();
?>