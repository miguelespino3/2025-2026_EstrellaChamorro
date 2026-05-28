<?php
session_start();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animalia - Clínica Veterinaria & PetShop</title>
    <link rel="stylesheet" href="css/miestilo.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">

    <style>
       
        #carrito-sidebar.active {
            right: 0 !important;
        }

        #cart-overlay.active {
            display: block !important;
        }
    </style>
</head>
<body>

    <div id="nav-placeholder"></div>

    <div id="main-content">
        <div class="loader">Cargando Animalia...</div>
    </div>

    <div id="footer-placeholder"></div>

    <script>
        const USER_SESSION = {
            logeado: <?php echo isset($_SESSION['id_persona']) ? 'true' : 'false'; ?>,
            nombre: <?php echo json_encode($_SESSION['nombre_usuario'] ?? ''); ?>,
            rol: <?php echo json_encode($_SESSION['rol'] ?? 'cliente'); ?>
        };
    </script>

    <div id="cart-overlay" class="overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 9998; display: none;"></div>

    <div id="carrito-sidebar" class="sidebar-cart" style="position: fixed; top: 0; right: -400px; width: 350px; height: 100%; background: white; box-shadow: -5px 0 15px rgba(0,0,0,0.5); z-index: 9999; transition: right 0.4s ease; display: flex; flex-direction: column; padding: 20px;">
        
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 10px;">
            <h2 style="margin: 0; color: #333;">Tu Carrito 🛒</h2>
            <button id="close-cart" style="background: none; border: none; font-size: 30px; cursor: pointer;">&times;</button>
        </div>

        <div id="carrito-items" style="flex-grow: 1; overflow-y: auto; padding: 15px 0;">
            </div>

        <div style="border-top: 2px solid #eee; padding-top: 15px;">
            <h3 id="cart-total" style="text-align: right; margin-bottom: 15px; color: #333;">Total: 0.00€</h3>
            <button onclick="finalizarCompra()" style="width: 100%; background: #07831b; color: white; border: none; padding: 15px; border-radius: 5px; cursor: pointer; font-size: 1.1rem; font-weight: bold;">
                Finalizar Compra
            </button>
        </div>
    </div>

    <script src="JS/miscript.js"></script> 
</body>
</html>