<?php
session_start();
session_unset();
session_destroy();

// Redirigimos al index principal
header("Location: ../index.php");
exit();
?>