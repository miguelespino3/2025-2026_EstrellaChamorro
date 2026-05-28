<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$host = "localhost";       
$usuario = "root";         
$password = "";            
$basededatos = "animalia";  

$conn = new mysqli($host, $usuario, $password, $basededatos);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}
$conn->set_charset("utf8");
?>
