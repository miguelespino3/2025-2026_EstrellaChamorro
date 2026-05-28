<?php
error_reporting(0); 
include 'config.php'; 

header('Content-Type: application/json');

$sql = "SELECT * FROM contactos ORDER BY fecha DESC"; 
$result = $conn->query($sql);

$data = [];
if ($result) {
    while($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode(["success" => true, "data" => $data]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}