-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 28-05-2026 a las 18:12:11
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `animalia`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cita`
--

CREATE TABLE `cita` (
  `id_cita` int(11) NOT NULL,
  `fecha` date DEFAULT NULL,
  `hora` time DEFAULT NULL,
  `motivo` text DEFAULT NULL,
  `id_mascota` int(11) DEFAULT NULL,
  `id_cliente` int(11) DEFAULT NULL,
  `id_veterinario` int(11) DEFAULT NULL,
  `estado` enum('pendiente','completada','cancelada') DEFAULT 'pendiente'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `cita`
--

INSERT INTO `cita` (`id_cita`, `fecha`, `hora`, `motivo`, `id_mascota`, `id_cliente`, `id_veterinario`, `estado`) VALUES
(1, '2025-11-25', '10:00:00', 'Chequeo general', NULL, 1, 3, 'pendiente'),
(2, '2025-11-26', '11:00:00', 'Chequeo de vacunación', NULL, 2, 4, 'pendiente'),
(5, '2026-04-20', '18:02:00', 'Bimbo: Le duele la pata ', NULL, 12, 16, 'pendiente'),
(6, '2026-04-21', '16:03:00', 'Bimbo: Pata', NULL, 12, 3, 'pendiente'),
(7, '2026-04-22', '14:00:00', 'Bimbo: Pelo', NULL, 12, 3, 'pendiente'),
(8, '2026-04-21', '17:11:00', 'undefined: Cuello ', NULL, 12, 16, 'pendiente'),
(9, '2026-04-21', '13:41:00', 'undefined: Pata', NULL, 12, 16, 'pendiente'),
(10, '2026-04-29', '16:49:00', 'Pata', 4, 12, 16, 'completada'),
(11, '2026-04-19', '13:07:00', 'Oreja', 3, 12, 16, 'completada'),
(12, '2026-04-28', '00:19:00', '', 3, 12, 16, 'completada'),
(13, '2026-04-29', '18:00:00', 'Pata', 3, 12, 16, 'completada'),
(14, '2026-04-29', '17:30:00', 'Le duele una oreja ', 3, 12, 16, 'completada'),
(15, '2026-04-28', '19:30:00', 'Esta malo con la barriga', 5, 17, 16, 'completada'),
(16, '2026-04-29', '17:30:00', 'Cabeza', 3, 12, 16, 'completada'),
(17, '2026-04-29', '18:00:00', 'Cabeza', 3, 12, 16, 'completada'),
(18, '2026-04-30', '18:00:00', 'cabeza', 3, 12, 16, 'completada'),
(19, '2026-04-29', '17:30:00', 'Barriga', 10, 12, 16, 'completada'),
(20, '2026-04-29', '16:30:00', 'Pata', 10, 12, 16, 'pendiente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `id_cliente` int(11) NOT NULL,
  `nombre_usuario` varchar(255) NOT NULL,
  `direccion_cliente` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `cliente`
--

INSERT INTO `cliente` (`id_cliente`, `nombre_usuario`, `direccion_cliente`) VALUES
(1, 'Juan Pérez', 'Calle Ficticia 123'),
(2, 'Ana Gómez', 'Avenida Principal 456'),
(12, 'Jose', 'Dirección pendiente'),
(17, 'estrella', '');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `contactos`
--

CREATE TABLE `contactos` (
  `id_contacto` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `asunto` varchar(150) DEFAULT NULL,
  `mensaje` text NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `estado` enum('pendiente','leido','respondido') DEFAULT 'pendiente',
  `destino` varchar(10) DEFAULT 'admin'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `contactos`
--

INSERT INTO `contactos` (`id_contacto`, `nombre`, `email`, `asunto`, `mensaje`, `fecha`, `estado`, `destino`) VALUES
(2, 'Estrella', 'estrellachamorroreal@gmail.com', 'Producto', 'Pienso', '2026-04-22 08:52:01', 'pendiente', 'admin');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `historial`
--

CREATE TABLE `historial` (
  `id_historial` int(11) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `observaciones` text DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `id_mascota` int(11) DEFAULT NULL,
  `id_veterinario` int(11) DEFAULT NULL,
  `id_cita` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `historial`
--

INSERT INTO `historial` (`id_historial`, `descripcion`, `observaciones`, `fecha`, `id_mascota`, `id_veterinario`, `id_cita`) VALUES
(1, 'Consulta general', 'Todo en orden', '2025-11-20', 1, NULL, NULL),
(2, 'Vacunación', 'Vacuna aplicada correctamente', '2025-11-21', 2, NULL, NULL),
(3, 'Consulta general', 'Todo en orden', '2025-11-20', 1, NULL, NULL),
(4, 'Vacunación', 'Vacuna aplicada correctamente', '2025-11-21', 2, NULL, NULL),
(43, 'Le duele la pata ', 'revision', '2026-04-21', 3, 16, NULL),
(44, 'Vacunacion ', 'venir a la semana ', '2026-04-22', 10, 16, NULL),
(45, 'jdjdj', 'jdjdjd', '2026-04-22', 10, 16, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mascotas`
--

CREATE TABLE `mascotas` (
  `id_mascota` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `especie` varchar(100) DEFAULT NULL,
  `raza` varchar(100) DEFAULT NULL,
  `edad` int(11) DEFAULT NULL,
  `id_cliente` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `mascotas`
--

INSERT INTO `mascotas` (`id_mascota`, `nombre`, `especie`, `raza`, `edad`, `id_cliente`) VALUES
(1, 'Firulais', 'Perro', 'Labrador', 5, 1),
(2, 'Miau', 'Gato', 'Persa', 3, 2),
(3, 'Bimbo', 'Perro', 'Teckel', 2, 12),
(4, 'Bimbo', 'Perro', 'Teckel', 2, 12),
(5, 'Luna', 'Perro', 'Caniche', 2, 17),
(6, '', '', '', 0, 12),
(7, '', '', '', 0, 12),
(8, '', '', '', 0, 12),
(9, '', '', '', 0, 12),
(10, 'Fuet', 'Perro', 'Salchicha', 4, 12);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido`
--

CREATE TABLE `pedido` (
  `id_pedido` int(11) NOT NULL,
  `metodo_pago` varchar(100) DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `total` decimal(10,2) DEFAULT NULL,
  `id_cliente` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `pedido`
--

INSERT INTO `pedido` (`id_pedido`, `metodo_pago`, `fecha`, `total`, `id_cliente`) VALUES
(1, 'Tarjeta', '2025-11-21', 200.50, 1),
(2, 'Efectivo', '2025-11-22', 150.00, 2),
(3, 'Tarjeta', '2026-04-14', 57.00, 12),
(4, 'Tarjeta', '2026-04-14', 15.00, 12),
(5, 'Tarjeta', '2026-04-14', 15.00, 12),
(6, 'Tarjeta', '2026-04-14', 15.00, 12),
(7, 'Tarjeta', '2026-04-14', 19.00, 12),
(8, 'Tarjeta', '2026-04-14', 19.00, 12),
(9, 'Tarjeta', '2026-04-14', 30.00, 12),
(10, 'Tarjeta', '2026-04-14', 15.00, 12),
(11, 'Tarjeta', '2026-04-14', 15.00, 12),
(13, 'Tarjeta', '2026-04-21', 45.00, 12),
(14, 'Tarjeta', '2026-05-24', 7.00, 12);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido_producto`
--

CREATE TABLE `pedido_producto` (
  `id_pedido` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `pedido_producto`
--

INSERT INTO `pedido_producto` (`id_pedido`, `id_producto`) VALUES
(11, 15),
(13, 15),
(13, 16),
(14, 18);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `persona`
--

CREATE TABLE `persona` (
  `id_persona` int(11) NOT NULL,
  `nombre_usuario` varchar(255) NOT NULL,
  `contrasena` varchar(255) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `rol` varchar(20) DEFAULT 'cliente'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `persona`
--

INSERT INTO `persona` (`id_persona`, `nombre_usuario`, `contrasena`, `telefono`, `email`, `rol`) VALUES
(1, 'juanperez', '$2y$10$f66r7yG1Y9m9lH2J1K3L4OuU8G9H0I1J2K3L4M5N6O7P8Q9R0S1T2', NULL, NULL, 'cliente'),
(2, 'anagomez', 'mypassword456', NULL, NULL, 'cliente'),
(3, 'RobertoGarcia', '$2y$10$aMUz.QI5N6JwT8tUmyCw0.hRgFZQW8iW4mpTn4wFHNg3DUcWN8VSK', '123-456-7890', NULL, 'veterinario'),
(4, 'LauraFernandez', '$2y$10$aMUz.QI5N6JwT8tUmyCw0.hRgFZQW8iW4mpTn4wFHNg3DUcWN8VSK', '098-765-4321', NULL, 'veterinario'),
(12, 'Jose ', '$2y$10$Fw/EvFvSLRI//Ew9FXsUZeBjmabknERgVr/hGeC6M8j9X7UFP/1ji', NULL, 'josechamorroreal@gmail.com', 'cliente'),
(14, 'CarlosSanchez', '$2y$10$aMUz.QI5N6JwT8tUmyCw0.hRgFZQW8iW4mpTn4wFHNg3DUcWN8VSK', NULL, 'carlos@animalia.com', 'veterinario'),
(16, 'EvaReal', '$2y$10$aMUz.QI5N6JwT8tUmyCw0.hRgFZQW8iW4mpTn4wFHNg3DUcWN8VSK', '630-111-222', 'eva.real@animalia.com', 'veterinario'),
(17, 'estrella', '$2y$10$IdvzOtpaYD2uv8zK3hLKYe2PFlkVOz50fkwyx/djYoRY.m2uCankK', NULL, 'estrellachamorroreal@gmail.com', 'admin'),
(18, 'adriangordillo', '$2y$10$I.uXw/rCDzxUpXfsb.IKNOtnfYX4BJ4CEhFin7M51OGQzb7RaKb2e', '954875625', 'adrian@gmail.com', 'veterinario');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id_producto` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `categoria` varchar(50) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `precio` decimal(10,2) DEFAULT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `id_proveedor` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id_producto`, `nombre`, `descripcion`, `categoria`, `stock`, `precio`, `imagen`, `id_proveedor`) VALUES
(15, 'Pienso de Pollo Ultima', 'Para perros senior', 'alimentacion', 1, 15.00, 'img/pienso pollo.jpg', 1),
(16, 'MaxCota Cachorros', 'Fase de crecimiento', 'alimentacion', 1, 30.00, 'img/piensocachorros.jpg', 1),
(17, 'Pienso para Gatos Ultima', 'Adulto', 'alimentacion', 1, 12.00, 'img/piensogatos.jpg', 1),
(18, 'Paté para gatos', 'Baby, Royal Canin', 'alimentacion', 0, 7.00, 'img/pategatos.jpg', 1),
(19, 'Paté para perros', 'Adulto, Royal Canin', 'alimentacion', 1, 7.00, 'img/pateperros.webp', 1),
(20, 'Snacks para perros', 'Friskies', 'alimentacion', 1, 4.00, 'img/chuchesperros.jpg', 1),
(21, 'Snacks para gatos', 'Crispy crunch', 'alimentacion', 1, 4.00, 'img/chuchesgatos.jpg', 1),
(22, 'Pienso para conejos', 'pio-pa', 'alimentacion', 1, 10.00, 'img/pienso conejos.jpg', 1),
(23, 'Comida para tortugas', 'Gammarus', 'alimentacion', 1, 5.00, 'img/comidatortugas.jpg', 1),
(24, 'Snack para pajaros', 'Cunipic', 'alimentacion', 1, 5.00, 'img/snackpajaros.jpg', 1),
(25, 'Comida para peces', 'Goldgish', 'alimentacion', 1, 6.00, 'img/comidapeces.jpg', 1),
(26, 'Mezcla de semillas sin cáscara', 'Grana', 'alimentacion', 1, 4.00, 'img/comidapajaros.jpg', 1),
(27, 'Nayeco Iglú', 'Pelito suave', 'descanso', 1, 35.00, 'img/camapelito.jpg', 1),
(28, 'Nayeco Cuna Luxe', 'Acolchada', 'descanso', 1, 19.00, 'img/camamarron.webp', 1),
(29, 'Colti Set', 'Dos colores', 'descanso', 1, 12.00, 'img/camaconcojin.webp', 1),
(30, 'Árbol rascador', 'Mediano', 'descanso', 1, 18.00, 'img/camagatos.jpg', 1),
(31, 'Cesto con pelito', 'Circular', 'descanso', 1, 16.00, 'img/cestogatos.jpg', 1),
(32, 'Jaula negra', 'Mediana', 'descanso', 1, 14.00, 'img/jaula.jpg', 1),
(33, 'Pecera Mediana', 'Cristal resistente', 'descanso', 1, 12.00, 'img/peceramediana.jpg', 1),
(34, 'Pecera Pequeña', 'Cristal resistente', 'descanso', 1, 6.00, 'img/pecerachica.jpg', 1),
(35, 'Acuario tortugas', 'Para tortugas de agua', 'descanso', 1, 8.00, 'img/acuario de totugas.avif', 1),
(36, 'Mantas', 'Suaves y térmicas', 'descanso', 1, 6.00, 'img/mantas.jpg', 1),
(37, 'Cama adulto', 'Color beige', 'descanso', 1, 14.00, 'img/camaadulto.jpg', 1),
(38, 'Jaula pequeña', 'Para aves pequeñas', 'descanso', 1, 10.00, 'img/jaulapequeña.jpg', 1),
(39, 'Champú para perros y gatos', 'Antiparasitario', 'higiene', 1, 10.00, 'img/champu.jpg', 1),
(40, 'Champú antilágrimas aloe vera', 'PetSan', 'higiene', 1, 14.00, 'img/champualoevera.jpg', 1),
(41, 'Champú seco para perros', 'Indorina', 'higiene', 1, 12.00, 'img/champúseco.webp', 1),
(42, 'Champú-acondicionador de fresa', 'Para perros y gatos', 'higiene', 1, 12.00, 'img/champuacondicionador.jpg', 1),
(43, 'Champú 4-1 aloe vera', 'PetSan especial', 'higiene', 1, 14.00, 'img/champu4-1.jpg', 1),
(44, 'Colonia para perros y gatos', 'Caanitex fragancia suave', 'higiene', 1, 6.00, 'img/colonia.jpg', 1),
(45, 'Cepillo para perros y gatos', 'Autolimpiante', 'higiene', 1, 8.00, 'img/cepillo.jpg', 1),
(46, 'Cepillo para lavado de mascotas', 'AnimalCare, Pack 2 esponjas', 'higiene', 1, 6.00, 'img/cepillo agua.jpg', 1),
(47, 'Pelotas', 'Varios colores', 'juguetes', 1, 3.00, 'img/pelotas.jpg', 1),
(48, 'Hueso de plástico fuerte', 'Muy resistente', 'juguetes', 1, 4.00, 'img/hueso.jpg', 1),
(49, 'Peluches de varios colores', 'Para perros y gatos', 'juguetes', 1, 6.00, 'img/peluches.jpg', 1),
(50, 'Mordedor para perros', 'Goma natural', 'juguetes', 1, 5.00, 'img/mordedor.png', 1),
(51, 'Gallo con sonido', 'Tamaño mediano', 'juguetes', 1, 5.00, 'img/gallo.webp', 1),
(52, 'Ratón de peluche', 'Con sonido para gatos', 'juguetes', 1, 5.00, 'img/raton.jpg', 1),
(53, 'Pluma para gatos', 'Varios colores con palo', 'juguetes', 1, 12.00, 'img/pluma.jpg', 1),
(54, 'Columpio para pajaros', 'Forma circular', 'juguetes', 1, 6.00, 'img/balancinpajaro.jpg', 1),
(55, 'Cuerda para perros', 'Material muy fuerte', 'juguetes', 1, 8.00, 'img/cuerdaperros.jpg', 1),
(56, 'Pelota de goma', 'Multicolor saltarina', 'juguetes', 1, 4.00, 'img/pelotascolores.jpg', 1),
(57, 'Pelota interactiva', 'Funciona a pilas', 'juguetes', 1, 6.50, 'img/pelotapilas.jpg', 1),
(58, 'Pelota con alimento dentro', 'Nivel experto', 'juguetes', 1, 6.00, 'img/pelotaconcomida.jpg', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedores`
--

CREATE TABLE `proveedores` (
  `id_proveedor` int(11) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `proveedores`
--

INSERT INTO `proveedores` (`id_proveedor`, `nombre`, `telefono`) VALUES
(1, 'Proveedor General Animalia', '600000000');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `vacunacion`
--

CREATE TABLE `vacunacion` (
  `id_vacunacion` int(11) NOT NULL,
  `id_mascota` int(11) NOT NULL,
  `nombre_vacuna` varchar(100) NOT NULL,
  `fecha_aplicacion` date NOT NULL,
  `proxima_dosis` date DEFAULT NULL,
  `observaciones` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `veterinario`
--

CREATE TABLE `veterinario` (
  `id_veterinario` int(11) NOT NULL,
  `nombre_usuario` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `especialidad` varchar(100) DEFAULT 'Medicina General',
  `biografia` text DEFAULT NULL,
  `foto` varchar(255) DEFAULT 'img/default-vete.png'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `veterinario`
--

INSERT INTO `veterinario` (`id_veterinario`, `nombre_usuario`, `telefono`, `especialidad`, `biografia`, `foto`) VALUES
(3, 'Dr. Roberto García', '698-987-586', 'Cirugía Avanzada', 'Especialista con más de 10 años de experiencia en clínica de pequeños animales.', 'img/RobertoGarcia.avif'),
(4, 'Dra. Laura Fernández', '630-744-296', 'Medicina General', 'Especialista con mas de 8 años de experiencia en medicina', 'img/LauraFernandez.jpg'),
(14, 'Dr. Carlos Sanchez', '600-111-222', 'Cardiología Canina', 'Especialista en salud cardiovascular con 15 años de experiencia.', 'img/CarlosSanchez.jpg'),
(16, 'Dra. Eva Real', '630-111-222', 'Medicina General', 'Especialista en medicina preventiva y comportamiento felino con amplia experiencia en clínica general.', 'img/EvaReal.jpg'),
(18, 'Adrian Gordillo ', '954875625', 'Peluquero Canino ', '9 años de experiencia en peluqueria', 'AdrianGordillo.webp');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `veterinario_cita`
--

CREATE TABLE `veterinario_cita` (
  `id_veterinario` int(11) NOT NULL,
  `id_cita` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `veterinario_cita`
--

INSERT INTO `veterinario_cita` (`id_veterinario`, `id_cita`) VALUES
(3, 1),
(4, 2);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cita`
--
ALTER TABLE `cita`
  ADD PRIMARY KEY (`id_cita`),
  ADD KEY `id_cliente` (`id_cliente`) USING BTREE,
  ADD KEY `cita_ibfk_5` (`id_veterinario`);

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`id_cliente`);

--
-- Indices de la tabla `contactos`
--
ALTER TABLE `contactos`
  ADD PRIMARY KEY (`id_contacto`);

--
-- Indices de la tabla `historial`
--
ALTER TABLE `historial`
  ADD PRIMARY KEY (`id_historial`),
  ADD KEY `id_mascota` (`id_mascota`);

--
-- Indices de la tabla `mascotas`
--
ALTER TABLE `mascotas`
  ADD PRIMARY KEY (`id_mascota`),
  ADD KEY `id_cliente` (`id_cliente`);

--
-- Indices de la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD PRIMARY KEY (`id_pedido`),
  ADD KEY `id_cliente` (`id_cliente`);

--
-- Indices de la tabla `pedido_producto`
--
ALTER TABLE `pedido_producto`
  ADD PRIMARY KEY (`id_pedido`,`id_producto`),
  ADD KEY `id_producto` (`id_producto`);

--
-- Indices de la tabla `persona`
--
ALTER TABLE `persona`
  ADD PRIMARY KEY (`id_persona`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id_producto`),
  ADD KEY `fk_producto_proveedor` (`id_proveedor`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`id_proveedor`);

--
-- Indices de la tabla `vacunacion`
--
ALTER TABLE `vacunacion`
  ADD PRIMARY KEY (`id_vacunacion`),
  ADD KEY `fk_vacunacion_mascota` (`id_mascota`);

--
-- Indices de la tabla `veterinario`
--
ALTER TABLE `veterinario`
  ADD PRIMARY KEY (`id_veterinario`);

--
-- Indices de la tabla `veterinario_cita`
--
ALTER TABLE `veterinario_cita`
  ADD PRIMARY KEY (`id_veterinario`,`id_cita`),
  ADD KEY `id_cita` (`id_cita`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cita`
--
ALTER TABLE `cita`
  MODIFY `id_cita` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT de la tabla `contactos`
--
ALTER TABLE `contactos`
  MODIFY `id_contacto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `historial`
--
ALTER TABLE `historial`
  MODIFY `id_historial` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT de la tabla `mascotas`
--
ALTER TABLE `mascotas`
  MODIFY `id_mascota` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `pedido`
--
ALTER TABLE `pedido`
  MODIFY `id_pedido` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `persona`
--
ALTER TABLE `persona`
  MODIFY `id_persona` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id_producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  MODIFY `id_proveedor` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `vacunacion`
--
ALTER TABLE `vacunacion`
  MODIFY `id_vacunacion` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `veterinario`
--
ALTER TABLE `veterinario`
  MODIFY `id_veterinario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cita`
--
ALTER TABLE `cita`
  ADD CONSTRAINT `cita_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`),
  ADD CONSTRAINT `cita_ibfk_5` FOREIGN KEY (`id_veterinario`) REFERENCES `veterinario` (`id_veterinario`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD CONSTRAINT `fk_cliente_persona` FOREIGN KEY (`id_cliente`) REFERENCES `persona` (`id_persona`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `historial`
--
ALTER TABLE `historial`
  ADD CONSTRAINT `historial_ibfk_1` FOREIGN KEY (`id_mascota`) REFERENCES `mascotas` (`id_mascota`);

--
-- Filtros para la tabla `mascotas`
--
ALTER TABLE `mascotas`
  ADD CONSTRAINT `mascotas_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`);

--
-- Filtros para la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD CONSTRAINT `pedido_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`);

--
-- Filtros para la tabla `pedido_producto`
--
ALTER TABLE `pedido_producto`
  ADD CONSTRAINT `pedido_producto_ibfk_1` FOREIGN KEY (`id_pedido`) REFERENCES `pedido` (`id_pedido`),
  ADD CONSTRAINT `pedido_producto_ibfk_2` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`);

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `fk_producto_proveedor` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedores` (`id_proveedor`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `vacunacion`
--
ALTER TABLE `vacunacion`
  ADD CONSTRAINT `fk_vacunacion_mascota` FOREIGN KEY (`id_mascota`) REFERENCES `mascotas` (`id_mascota`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `veterinario`
--
ALTER TABLE `veterinario`
  ADD CONSTRAINT `fk_veterinario_persona` FOREIGN KEY (`id_veterinario`) REFERENCES `persona` (`id_persona`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `veterinario_cita`
--
ALTER TABLE `veterinario_cita`
  ADD CONSTRAINT `veterinario_cita_ibfk_2` FOREIGN KEY (`id_cita`) REFERENCES `cita` (`id_cita`),
  ADD CONSTRAINT `veterinario_cita_ibfk_5` FOREIGN KEY (`id_veterinario`) REFERENCES `veterinario` (`id_veterinario`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
