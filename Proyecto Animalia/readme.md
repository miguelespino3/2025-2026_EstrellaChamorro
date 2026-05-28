<div align="center">

<img src="img/logoinstituto.png" width="120">

# IES SUÁREZ DE FIGUEROA

## PROYECTO FINAL DE CICLO

### Grado Superior en Desarrollo de Aplicaciones Web (DAW)

<br>

# 🐾 Clínica Veterinaria Animalia 🐾

<br>

<img src="img/LOGO.png" width="280" alt="Logo de la Clínica Animalia">

<br><br>

|            |                        |
| :--------- | :--------------------- |
| **Autora** | Estrella Chamorro Real |
| **Tutor**  | José Andrés Paredes    |
| **Centro** | IES Suárez de Figueroa |
| **Fecha**  | Mayo 2025              |

<br>

[![GitHub](https://img.shields.io/badge/GitHub-Repositorio-181717?style=for-the-badge&logo=github)](https://github.com/suarezfigueroa/2025-2026_EstrellaChamorro.git)

</div>

---

## 2. Índice

1. [Portada](#1-portada)
2. [Índice](#2-índice)
3. [Introducción](#3-introducción)
4. [Objetivos del proyecto](#4-objetivos-del-proyecto)
   - 4.1 [Objetivos de diseño y presencia digital](#41-objetivos-de-diseño-y-presencia-digital)
   - 4.2 [Objetivos funcionales](#42-objetivos-funcionales)
   - 4.3 [Objetivos técnicos](#43-objetivos-técnicos)
5. [Justificación del proyecto](#5-justificación-del-proyecto)
   - 5.1 [Análisis de mercado](#51-análisis-de-mercado)
   - 5.2 [Vinculación con contenidos del Ciclo Formativo](#52-vinculación-con-contenidos-del-ciclo-formativo)
6. [Recursos utilizados](#6-recursos-utilizados)
   - 6.1 [Entornos de desarrollo](#61-entornos-de-desarrollo)
   - 6.2 [Lenguajes de programación](#62-lenguajes-de-programación)
   - 6.3 [Utilidades y herramientas de diseño](#63-utilidades-y-herramientas-de-diseño)
7. [Tecnologías de desarrollo](#7-tecnologías-de-desarrollo)
   - 7.1 [Arquitectura SPA](#71-arquitectura-single-page-application-spa)
   - 7.2 [Intercambio de datos y JSON](#72-intercambio-de-datos-y-formato-json)
   - 7.3 [Persistencia y gestión del estado](#73-persistencia-y-gestión-del-estado)
   - 7.4 [Tecnologías backend y almacenamiento](#74-tecnologías-backend-y-almacenamiento)
   - 7.5 [Estándares de diseño y usabilidad](#75-estándares-de-diseño-y-usabilidad)
8. [Diseño del proyecto](#8-diseño-del-proyecto)
   - 8.1 [Diseño de la base de datos](#81-diseño-de-la-base-de-datos)
   - 8.2 [Diseño de la interfaz de usuario](#82-diseño-de-la-interfaz-de-usuario)
   - 8.3 [Roles de la aplicación](#83-roles-de-la-aplicación)
   - 8.4 [Usuarios de prueba](#84-usuarios-de-prueba)
9. [Lógica y codificación del proyecto](#9-lógica-y-codificación-del-proyecto)
   - 9.1 [Estructura del script principal](#91-estructura-del-script-principal-miscriptjs)
   - 9.2 [Carrito de la compra y PetShop](#92-lógica-del-carrito-de-la-compra-y-petshop)
   - 9.3 [Gestión de citas y validación de fechas](#93-gestión-de-citas-y-validación-de-fechas)
   - 9.4 [Seguridad y autenticación](#94-seguridad-y-autenticación)
   - 9.5 [Sistema de carpetas](#95-sistema-de-carpetas)
10. [Despliegue web del proyecto](#10-despliegue-web-del-proyecto)
    - 10.1 [Entorno de despliegue](#101-entorno-de-despliegue-servidor-local)
    - 10.2 [Plan de pruebas](#102-plan-de-pruebas)
    - 10.3 [Manual de instalación](#103-manual-de-instalación)
11. [Manual de usuario](#11-manual-de-usuario)
12. [Conclusiones y aspectos a mejorar](#12-conclusiones-y-aspectos-a-mejorar)
13. [Bibliografía](#13-bibliografía)

- [Anexos](#anexos)
  - [Anexo I: Diagrama Entidad-Relación](#anexo-i-diagrama-entidad-relación)
  - [Anexo II: Script SQL — Carga de datos inicial](#anexo-ii-script-sql--carga-de-datos-inicial)
  - [Anexo III: Glosario técnico](#anexo-iii-glosario-técnico)

---

## 3. Introducción

El presente proyecto consiste en el diseño y desarrollo de una plataforma web para la gestión de la **Clínica Veterinaria Animalia**. El objetivo principal es ofrecer una solución tecnológica que centralice todos los servicios de la clínica en una única plataforma digital, optimizando la interacción entre el personal veterinario y los propietarios de las mascotas.

El núcleo del proyecto se divide en varios módulos funcionales:

**Sistema de Vistas Dinámicas:** Gestión de rutas a través de un objeto de configuración que carga archivos HTML externos de forma asíncrona, implementando una arquitectura SPA (Single Page Application).

**Gestión de Usuarios y Roles:** Control de acceso diferenciado para Invitados, Clientes, Veterinarios y Administradores, garantizando que cada perfil visualice únicamente las herramientas que le corresponden.

**Módulo de Citas y Salud:** Lógica programada para la reserva de turnos veterinarios y el acceso a los historiales clínicos de los pacientes de forma digitalizada.

**Tienda Online (PetShop):** Sistema de comercio electrónico con filtrado por categorías, gestión de carrito de compra en el lado del cliente y persistencia de pedidos en base de datos.

Este proyecto representa la integración de tecnologías de desarrollo web _front-end_ y _back-end_ para resolver las necesidades operativas de un entorno sanitario animal, cumpliendo con los estándares de usabilidad, seguridad y eficiencia exigidos en el Ciclo Formativo de Desarrollo de Aplicaciones Web.

---

## 4. Objetivos del proyecto

El objetivo principal es el diseño y despliegue de una **plataforma web profesional para la Clínica Veterinaria Animalia**, combinando una presencia online atractiva con herramientas funcionales que faciliten la interacción entre la clínica y sus clientes.

### 4.1 Objetivos de diseño y presencia digital

**Interfaz de Usuario (UI) moderna:** Crear una web visualmente atractiva, limpia y profesional, con una paleta de colores corporativa (verdes y blancos) que transmita confianza y salud animal. Para el prototipado se utilizó Lunacy.

> [🔗 Ver prototipo de diseño en Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)

<img src="img/LUNACY.png" alt="Prototipo en Lunacy">

**Experiencia de Usuario (UX) intuitiva:** Diseñar una navegación sencilla que permita al usuario acceder a los servicios, la tienda (PetShop) y la reserva de citas en pocos clics.

**Diseño adaptativo (Responsive):** Garantizar que la web sea totalmente funcional tanto en ordenadores de escritorio como en dispositivos móviles y tabletas.

### 4.2 Objetivos funcionales

**Gestión de reservas online:** Implementar un sistema de citas previo que automatice la agenda de la clínica, evitando esperas y llamadas telefónicas innecesarias.

**Portal de comercio electrónico (PetShop):** Desarrollar una tienda online integrada donde los clientes puedan adquirir productos de alimentación, higiene y accesorios para sus mascotas.

**Área privada de clientes y mascotas:** Ofrecer un espacio seguro donde los usuarios puedan registrar a sus animales y gestionar sus datos personales.

### 4.3 Objetivos técnicos

**Navegación dinámica (SPA):** Utilizar JavaScript moderno para que la web cargue sus secciones de forma instantánea, mejorando la velocidad de carga y la experiencia de usuario.

**Sistema de roles y seguridad:** Garantizar que la información médica y los datos de contacto estén protegidos, diferenciando el acceso según los privilegios del usuario autenticado.

**Persistencia de datos:** Integrar una base de datos relacional que gestione el inventario de la tienda, las citas confirmadas y los historiales clínicos.

---

## 5. Justificación del proyecto

La creación de esta plataforma no responde únicamente a un ejercicio académico, sino a una necesidad real de digitalización en un sector que demanda inmediatez y transparencia en la comunicación entre profesional y cliente.

### 5.1 Análisis de mercado

El sector veterinario ha experimentado una transformación profunda en la última década. La humanización de las mascotas ha provocado que los propietarios demanden servicios de mayor calidad y canales de comunicación más ágiles. El desarrollo de este proyecto se justifica en los siguientes pilares:

**Necesidad de digitalización local:** En el entorno del IES Suárez de Figueroa y zonas limítrofes, muchas clínicas veterinarias pequeñas y medianas operan todavía con sistemas de gestión arcaicos o con una presencia web puramente informativa (páginas estáticas sin interacción). Animalia rompe esta barrera ofreciendo una herramienta transaccional completa con citas y tienda integradas.

**Tendencias de consumo (e-commerce):** El aumento del comercio online en España es una tendencia consolidada. Integrar una PetShop dentro de la propia web de la clínica permite fidelizar al cliente, ofreciéndole la comodidad de comprar productos recomendados por su veterinario sin salir de casa.

**Competencia y diferenciación:** Existen grandes plataformas de gestión veterinaria en el mercado, como WinVet o Panacea, pero suelen ser softwares de gestión interna pesados y costosos, con interfaces poco amigables para el cliente final. Este proyecto se diferencia al poner el foco en la **experiencia de usuario (UX)**, uniendo la gestión clínica con una interfaz web moderna y accesible para el dueño de la mascota.

**Optimización del tiempo:** La automatización de la cita previa resuelve uno de los mayores cuellos de botella en la recepción de las clínicas: la atención telefónica constante para consultas de disponibilidad, permitiendo al personal centrarse en la asistencia sanitaria.

### 5.2 Vinculación con contenidos del Ciclo Formativo

Este proyecto representa la culminación práctica de los conocimientos adquiridos durante el Grado Superior en Desarrollo de Aplicaciones Web (DAW). La arquitectura de Animalia permite aplicar de forma transversal los módulos profesionales más relevantes:

1. **Desarrollo Web en Entorno Cliente (DWEC):** Fundamental para la creación de la lógica en JavaScript. Se ha implementado una arquitectura SPA utilizando la Fetch API para la carga dinámica de contenidos y la gestión del DOM, visible en el sistema de enrutamiento y el carrito de compra de `miscript.js`.
2. **Desarrollo Web en Entorno Servidor (DWES):** La comunicación con el backend mediante archivos PHP y el procesamiento de peticiones JSON para la persistencia de citas, pedidos y datos de mascotas aplica directamente los contenidos de este módulo.
3. **Diseño de Interfaces Web (DIW):** La estética de la web, el uso de CSS para una interfaz limpia y profesional, y el enfoque en la usabilidad y accesibilidad web son reflejo de las competencias adquiridas.
4. **Bases de Datos (BD):** El diseño del modelo relacional (tablas de usuarios, mascotas, citas, productos y pedidos) y las consultas para el panel de administración y veterinario aplican los conocimientos de normalización y consultas SQL.
5. **Despliegue de Aplicaciones Web:** El uso de servidores locales (XAMPP) gestionando protocolos de transferencia y configuraciones de servidor.
6. **Empresa e Iniciativa Emprendedora (EIE):** La concepción de Animalia como un modelo de negocio viable, analizando su viabilidad en el mercado y la estructura organizativa de una clínica real.

---

## 6. Recursos utilizados

### 6.1 Entornos de desarrollo

**Visual Studio Code (VS Code):** Editor de código principal, seleccionado por su ligereza y gran ecosistema de extensiones. Se han utilizado plugins para el resaltado de sintaxis de JavaScript y PHP, validación de errores y previsualización de Markdown. Su terminal integrada ha facilitado la gestión de archivos y el control de versiones.

**XAMPP:** Para simular un entorno de servidor real en local. Permite levantar un servidor web **Apache** y un sistema de gestión de bases de datos **MySQL (MariaDB)**, posibilitando la ejecución de código PHP y las peticiones a la base de datos sin necesidad de conexión externa durante el desarrollo.

### 6.2 Lenguajes de programación

**HTML5 y CSS3:** Definen la estructura semántica de la web y su presentación visual. Se aplican técnicas de _Flexbox_ y _CSS Grid_ para lograr una interfaz adaptable a diferentes tamaños de pantalla.

**JavaScript (ES6+):** Lenguaje fundamental del proyecto. Convierte la web en una **SPA**, gestionando las rutas dinámicas, el estado del carrito en la PetShop y la lógica de validación de formularios en el cliente.

**PHP 8.x:** Utilizado en el servidor para actuar como puente entre el cliente y la base de datos. Los scripts PHP procesan el inicio de sesión, el registro de usuarios y mascotas, la inserción de citas y la gestión del panel de administración.

**SQL:** Para el diseño y consulta de la base de datos. Se han creado tablas relacionales para almacenar usuarios, mascotas, productos, citas médicas y pedidos.

### 6.3 Utilidades y herramientas de diseño

**Lunacy:** Herramienta elegida para el diseño de la interfaz de usuario (UI) y el prototipado de la experiencia de usuario (UX). Ha permitido crear el esqueleto visual de la web, definir la paleta de colores corporativos y la disposición de los menús antes de escribir código CSS.

> [🔗 Ver prototipo en Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)

**Draw.io:** Herramienta para la creación del Diagrama Entidad-Relación de la base de datos.

> [🔗 Ver diagrama en Draw.io](https://app.diagrams.net/#G13F2C_eLHx1l7WlJEJmfXctXDrZLkqZVq#%7B%22pageId%22%3A%22JsvV_ZWHaW3Wccv3vCKl%22%7D)

**Google Fonts:** Integración de fuentes tipográficas modernas (_Sans Serif_) para mejorar la legibilidad y transmitir la imagen de limpieza y confianza de un centro sanitario.

**Font Awesome / Icons8:** Para la iconografía de la web (mascotas, carrito de compra, perfiles de usuario), aportando una navegación más intuitiva y visual.

**Git y GitHub:** Sistema de control de versiones. Ha permitido mantener copias de seguridad del código en la nube y gestionar las diferentes versiones de la aplicación.

**Stitch IA:** Utilizado como apoyo en las fases de diseño visual para explorar paletas de colores, disposición de elementos y tendencias de interfaz.

**Google Gemini:** Empleado para consultas puntuales de mejoras y consejos técnicos durante el desarrollo.

---

## 7. Tecnologías de desarrollo

### 7.1 Arquitectura Single Page Application (SPA)

El núcleo técnico del proyecto es su arquitectura de **Aplicación de una Sola Página**. A diferencia de la arquitectura web tradicional, donde cada interacción fuerza una recarga completa desde el servidor, en Animalia el navegador solo descarga el marco principal una única vez.

**Motor de enrutamiento en JavaScript:** Se ha desarrollado un sistema que utiliza un objeto de configuración para mapear las rutas de la web (inicio, citas, petshop, etc.). Mediante la **Fetch API**, el script intercepta los clics en el menú y descarga de forma asíncrona únicamente el fragmento HTML necesario.

**Carga dinámica de contenidos:** Elementos comunes como la cabecera o el pie de página permanecen estáticos mientras el cuerpo de la página cambia instantáneamente, reduciendo el tráfico de red y mejorando la velocidad de navegación.

### 7.2 Intercambio de datos y formato JSON

Para que la comunicación entre el Frontend (JavaScript) y el Backend (PHP) sea eficiente, se ha estandarizado el uso de **JSON (JavaScript Object Notation)** como formato de intercambio de información.

**Peticiones asíncronas:** Cada interacción del usuario (añadir al carrito, solicitar cita, iniciar sesión) lanza una petición `fetch`. El servidor PHP procesa la solicitud y devuelve una respuesta estructurada en JSON.

**Tratamiento en cliente:** JavaScript recibe el JSON, procesa la información y actualiza la interfaz en tiempo real sin necesidad de refrescar la pantalla.

### 7.3 Persistencia y gestión del estado

**Web Storage API (LocalStorage):** Utilizado para gestionar el carrito de la compra. Los productos seleccionados persisten aunque el cliente cierre el navegador o cambie de sección, mejorando la tasa de finalización de pedidos.

**Manejo de sesiones:** La aplicación gestiona el estado de autenticación de forma dinámica, mostrando u ocultando elementos del menú (Panel de Administrador, Panel de Veterinario) según los privilegios del usuario autenticado.

### 7.4 Tecnologías backend y almacenamiento

**PHP 8.x:** Actúa como la capa de inteligencia del sistema. Valida los datos enviados por el usuario, gestiona las sesiones seguras y se comunica con la base de datos. Se implementan validaciones que evitan el procesamiento de datos maliciosos.

**MySQL / MariaDB:** Motor de base de datos relacional. Su estructura de tablas interconectadas garantiza la integridad de la información: cada historial clínico está vinculado a una mascota, que a su vez está vinculada a un propietario, cumpliendo con las reglas de normalización.

### 7.5 Estándares de diseño y usabilidad

**Responsive Web Design:** Uso de **CSS Media Queries** para garantizar que la plataforma sea accesible desde smartphones, tablets y ordenadores de escritorio.

**HTML5 semántico:** Uso de etiquetas semánticas para facilitar la lectura por parte de motores de búsqueda y tecnologías de asistencia, mejorando la accesibilidad.

---

## 8. Diseño del proyecto

### 8.1 Diseño de la base de datos

El motor de la aplicación reside en una base de datos relacional diseñada para mantener la integridad de la información. Se ha optado por un modelo normalizado para evitar la duplicidad de datos.

**Entidades principales:** `persona`, `cliente`, `veterinario`, `mascota`, `historial_clinico`, `cita`, `producto` y `pedido`.

**Relaciones clave:**

- Un **Usuario** puede tener varias **Mascotas** (1:N).
- Una **Mascota** puede tener múltiples entradas en su **Historial Clínico** (1:N).
- Una **Cita** vincula a un **Usuario**, una **Mascota** y un **Veterinario** en una fecha y hora determinadas.

**Diagrama Entidad-Relación:**

![Diagrama Entidad-Relación](img/drawio.png)

> [🔗 Ver diagrama interactivo en Draw.io](https://app.diagrams.net/#G13F2C_eLHx1l7WlJEJmfXctXDrZLkqZVq#%7B%22pageId%22%3A%22JsvV_ZWHaW3Wccv3vCKl%22%7D)

**Modelo Relacional:**

![Base de Datos — Modelo Relacional](img/bbdd.png)

> La carga de datos inicial (script DML) se encuentra en el [Anexo II](#anexo-ii-script-sql--carga-de-datos-inicial).

---

### 8.2 Diseño de la interfaz de usuario (UI)

El diseño visual se ha realizado íntegramente en **Lunacy**, buscando una estética limpia, moderna y sanitaria. Se ha seguido una línea minimalista para no saturar al usuario con información innecesaria. Adicionalmente se usó **Stitch IA** para explorar combinaciones de color y disposición de elementos.

**Paleta de colores:**

- **Verde corporativo:** Evoca naturaleza, salud y calma, ideal para el sector veterinario.
- **Blanco y grises claros:** Utilizados para fondos y áreas de lectura, transmitiendo higiene y profesionalidad.

**Tipografía:** Fuentes _Sans Serif_ de Google Fonts para garantizar la legibilidad en dispositivos móviles y pantallas de alta resolución.

**Componentes visuales:** Uso de tarjetas (_cards_) para los productos de la PetShop, formularios con validación visual inmediata y menú de navegación adaptativo con versión _hamburguesa_ en móvil.

![Diseño en Lunacy](img/LUNACY.png)

> [🔗 Acceder al prototipo en Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)

**Capturas de la interfaz:**

![Portada de la clínica](img/portada.png)

![PetShop — Tienda online](img/tienda.png)

---

### 8.3 Roles de la aplicación

Se ha implementado un sistema de permisos basado en cuatro niveles de acceso:

| Rol               | Descripción                                                                                                                                                        |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Invitado**      | Puede navegar por la Landing Page, consultar los servicios y ver el catálogo de la PetShop, pero no puede realizar compras ni solicitar citas.                     |
| **Cliente**       | Tras el registro, accede a su área privada. Puede dar de alta mascotas, solicitar y anular citas, y gestionar su carrito de compra.                                |
| **Veterinario**   | Acceso a la gestión de su agenda. Puede consultar historiales clínicos, anotar observaciones médicas, revisar las citas del día y gestionar el buzón de consultas. |
| **Administrador** | Control total de la plataforma: gestiona el inventario de la PetShop, los usuarios registrados y el alta/baja del personal veterinario.                            |

![Diagrama de sesiones y roles](img/sesiones.png)

![Vista del panel de Cliente](img/cliente.png)

![Vista del panel de Veterinario](img/vete.png)

![Vista del panel de Administrador](img/admin.png)

---

### 8.4 Usuarios de prueba

Para facilitar la evaluación del proyecto, se han habilitado las siguientes credenciales:

| Rol               | Usuario (Email) | Contraseña |
| :---------------- | :-------------- | :--------- |
| **Administrador** | `estrella`      | `estrella` |
| **Veterinario**   | `EvaReal`       | `12345`    |
| **Cliente**       | `Jose`          | `jose`     |

---

## 9. Lógica y codificación del proyecto

### 9.1 Estructura del script principal (`miscript.js`)

El comportamiento dinámico de la web está centralizado en el archivo `JS/miscript.js`. Este script actúa como el motor de la aplicación, gestionando desde la navegación SPA hasta la interacción con el carrito de compra.

#### Motor de enrutamiento (SPA)

La web funciona como una Single Page Application gracias a una función de enrutamiento que utiliza el objeto `rutas` para determinar qué contenido cargar en cada momento.

**Lógica de carga:** La función utiliza `fetch()` para obtener el archivo HTML correspondiente de la carpeta `/vistas`. Una vez recibida la respuesta, inyecta el contenido en el contenedor principal mediante `innerHTML`.

**Gestión de errores:** Se incluye un bloque `try...catch` para gestionar posibles errores de carga, redirigiendo al usuario a una vista de error controlada.

```javascript
const rutas = {
  "#inicio": "vistas/PaginaInicial.html",
  "#servicios": "vistas/Servicios.html",
  "#citas": "vistas/Citas.html",
  "#petshop": "vistas/Petshop.html",
  "#contacto": "vistas/Contacto.html",
  "#login": "vistas/InicioSesion.html",
  "#registro": "vistas/Registrate.html",
  "#panel-admin": "vistas/paneladmin.html",
  "#panel-vete": "vistas/panelveterinario.html",
};

async function cargarVista(hash) {
  const ruta = rutas[hash] || rutas["#inicio"];
  try {
    const response = await fetch(ruta);
    const html = await response.text();
    document.getElementById("main-content").innerHTML = html;
  } catch (error) {
    document.getElementById("main-content").innerHTML =
      "<p>Error al cargar la vista.</p>";
  }
}
```

![Código JavaScript — Motor SPA](img/js.png)

---

### 9.2 Lógica del carrito de la compra y PetShop

La tienda online es uno de los módulos más complejos del proyecto.

**Añadir al carrito:** La función recibe el `ID` del producto, busca en el array del carrito si ya existe y, si es así, incrementa la cantidad; si no, lo añade con cantidad 1.

**Persistencia con LocalStorage:** Para que el usuario no pierda su compra al cerrar el navegador, se utiliza `localStorage.setItem()` con `JSON.stringify()`. Al cargar la página, se recupera con `JSON.parse()`.

**Renderizado dinámico:** Cada vez que el carrito cambia, una función de renderizado actualiza el DOM para mostrar los nuevos precios, subtotales e impuestos en tiempo real.

```javascript
function añadirAlCarrito(idProducto, nombre, precio) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const index = carrito.findIndex((item) => item.id === idProducto);
  if (index !== -1) {
    carrito[index].cantidad++;
  } else {
    carrito.push({ id: idProducto, nombre, precio, cantidad: 1 });
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderizarCarrito();
}
```

![Vista del carrito de compra](img/CARRITO.png)

---

### 9.3 Gestión de citas y validación de fechas

La reserva de citas requiere coordinación entre cliente y servidor para mantener la coherencia de la agenda.

**Validación de horarios:** El sistema impide seleccionar fechas pasadas, fines de semana o días festivos. La validación se realiza tanto en el cliente (JavaScript) como en el servidor (PHP).

**Comunicación con el backend:** Mediante una petición `POST`, los datos del formulario se envían a `api/guardar_cita.php`, que verifica la disponibilidad en la base de datos MySQL antes de confirmar la reserva.

```php
// api/guardar_cita.php (fragmento)
$sql = "INSERT INTO cita (id_cliente, id_mascota, id_veterinario, fecha, hora, descripcion)
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("iiisss", $idCliente, $idMascota, $idVeterinario, $fecha, $hora, $descripcion);
$stmt->execute();
```

---

### 9.4 Seguridad y autenticación

**Cifrado de contraseñas:** Las contraseñas nunca se almacenan en texto plano. Se utiliza la función `password_hash()` de PHP en el registro y `password_verify()` en el login.

```php
// Registro — api/Registro.php
$passwordHash = password_hash($password, PASSWORD_DEFAULT);

// Login — api/login.php
if (password_verify($passwordInput, $row['contrasena'])) {
    // Sesión iniciada correctamente
}
```

**Protección de rutas:** Antes de cargar una vista privada (Panel de Administración, Panel de Veterinario), el script JavaScript comprueba el objeto de sesión `USER_SESSION`. Si el usuario no tiene los permisos adecuados, es redirigido automáticamente a la página de inicio.

**Saneamiento de entradas:** Los datos recibidos por POST en el backend pasan por `real_escape_string()` o por sentencias preparadas con `bind_param()` para prevenir inyecciones SQL.

---

### 9.5 Sistema de carpetas

La estructura de directorios del proyecto sigue una organización modular que separa claramente las responsabilidades:

```
Proyecto Animalia/
│
├── index.php              # Punto de entrada de la aplicación
│
├── api/                   # Backend — Scripts PHP (lógica de servidor)
│   ├── config.php         # Configuración de la conexión a la BBDD
│   ├── login.php          # Autenticación de usuarios
│   ├── Registro.php       # Alta de nuevos usuarios
│   ├── guardar_cita.php   # Inserción de citas en la BBDD
│   ├── guardar_pedido.php # Registro de pedidos de la PetShop
│   ├── get_mascotas_cliente.php
│   ├── guardar_historial.php
│   └── ...                # Resto de endpoints de la API
│
├── vistas/                # Frontend — Fragmentos HTML cargados dinámicamente
│   ├── PaginaInicial.html
│   ├── Servicios.html
│   ├── Citas.html
│   ├── Petshop.html
│   ├── paneladmin.html
│   ├── panelveterinario.html
│   └── ...
│
├── JS/
│   └── miscript.js        # Script principal — Motor SPA y lógica de cliente
│
├── css/
│   └── miestilo.css       # Hoja de estilos principal
│
├── nav-footer/            # Componentes reutilizables de navegación y pie
│   ├── nav.html
│   ├── nav-pet.html
│   └── fot.html
│
└── img/                   # Imágenes, logos y recursos gráficos
```

---

## 10. Despliegue web del proyecto

### 10.1 Entorno de despliegue (Servidor local)

**Requisitos hardware mínimos:**

- Procesador de doble núcleo a 1.5 GHz o superior.
- 2 GB de RAM (recomendado 4 GB).
- 500 MB de espacio en disco.
- Conexión a red local.

**Servidores utilizados:**

**Apache (incluido en XAMPP):** Servidor HTTP que procesa las peticiones web y sirve los archivos PHP. Se han configurado los permisos de lectura y escritura necesarios para que PHP pueda gestionar los archivos del proyecto.

**MariaDB (incluido en XAMPP):** Motor de base de datos que almacena toda la información de la aplicación. A través de phpMyAdmin se realizó la importación del esquema SQL y se configuraron los usuarios con los privilegios necesarios (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).

**Seguridad:**

- Las contraseñas de los usuarios se almacenan cifradas con `password_hash()`.
- Las entradas de usuario se sanean en el backend para prevenir inyecciones SQL.
- Las sesiones de servidor se destruyen correctamente al cerrar sesión.
- Las rutas privadas están protegidas en el cliente mediante verificación del objeto de sesión.

### 10.2 Plan de pruebas

#### Pruebas funcionales

- **Registro y Login:** Verificación de que el sistema diferencia correctamente entre roles y deniega el acceso con credenciales erróneas.
- **Proceso de compra:** El carrito suma correctamente los importes, gestiona el stock y permite eliminar artículos de forma individual.
- **Reserva de citas:** Validación de que no se pueden pedir citas en días no laborales o en horas ya ocupadas.
- **Historial clínico:** Comprobación de que los veterinarios pueden añadir y consultar entradas, y que los clientes no pueden modificarlas.

#### Pruebas de compatibilidad (Responsive)

- **Navegadores:** Verificación en Google Chrome, Mozilla Firefox y Microsoft Edge comprobando que el JavaScript ES6 y los estilos CSS Grid/Flexbox funcionan correctamente.
- **Dispositivos móviles:** Uso de las DevTools del navegador para simular pantallas de smartphones y tablets, verificando que el menú hamburguesa y los formularios son usables en pantallas reducidas.

#### Pruebas de seguridad

- **Inyección SQL:** Se han realizado intentos de introducir código malicioso en los formularios de login y contacto para confirmar que los scripts PHP sanean correctamente las entradas.
- **Gestión de sesiones:** Comprobación de que al cerrar sesión o la pestaña del navegador, tanto el LocalStorage como la sesión de servidor quedan limpios, impidiendo el acceso a datos privados.

### 10.3 Manual de instalación

Para ejecutar el proyecto en un entorno local:

1. Instalar **XAMPP** con PHP versión 8.0 o superior.
2. Clonar el repositorio o copiar la carpeta del proyecto en la ruta `C:/xampp/htdocs/Proyectoanimalia`.
3. Iniciar los servicios **Apache** y **MySQL** desde el panel de control de XAMPP.
4. Acceder a **phpMyAdmin** (`http://localhost/phpmyadmin`) y crear una base de datos con el nombre `animalia`.
5. Importar el archivo `animalia.sql` (disponible en el repositorio) desde la pestaña **Importar** de phpMyAdmin.
6. Verificar que el archivo `api/config.php` tiene las credenciales correctas:

```php
$host        = "localhost";
$usuario     = "root";
$password    = "";
$basededatos = "animalia";
```

7. Acceder a la aplicación desde el navegador en la ruta `http://localhost/Proyectoanimalia`.

---

## 11. Manual de usuario

El manual de usuario completo se ha elaborado en un documento independiente, organizado por roles, con instrucciones paso a paso para cada funcionalidad de la plataforma.

📄 **[Consultar el Manual de Usuario completo](manual_usuario.md)**

El manual cubre los siguientes roles:

- **Cliente:** Registro, inicio de sesión, gestión de mascotas, reserva de citas y uso de la PetShop.
- **Veterinario:** Panel del veterinario, gestión de la agenda, consulta y edición de historiales clínicos, y buzón de consultas.
- **Administrador:** Panel de administración, gestión del catálogo de productos, gestión del personal veterinario y bandeja de mensajes.

---

## 12. Conclusiones y aspectos a mejorar

### 12.1 Visión personal: el reto de empezar desde cero

Al mirar atrás y ver la aplicación Clínica Animalia totalmente operativa, la sensación es una mezcla de satisfacción y alivio. Al principio todo resultaba muy complejo: una estructura de datos con múltiples relaciones, una lógica de roles que parecía no encajar y una página en blanco que imponía bastante respeto. Hubo momentos de frustración donde el código no respondía como se esperaba.

Sin embargo, ese bloqueo inicial fue el motor del aprendizaje. Se ha comprendido que en el desarrollo web no importa tanto saberlo todo desde el primer día, sino tener la constancia para investigar, descomponer los problemas en partes manejables y no rendirse ante los errores de consola. Superar esas barreras técnicas ha sido la parte más gratificante del proceso.

### 12.2 Aprendizajes e investigación

El desarrollo de este proyecto ha obligado a investigar en áreas que hasta ahora solo se conocían de forma teórica. Entre los aprendizajes más significativos:

**Gestión de roles y seguridad:** Proteger las rutas de la aplicación para que cada usuario (Cliente, Veterinario, Administrador) acceda únicamente a sus áreas privadas ha supuesto un aprendizaje profundo sobre sesiones y autenticación.

**Integración de servicios:** Conectar la tienda PetShop con el sistema de reservas de citas, logrando que el flujo de datos sea coherente y eficiente entre todos los módulos.

**Resolución de problemas:** Se ha mejorado considerablemente la capacidad de documentarse y aplicar soluciones reales ante fallos inesperados, una competencia fundamental para el desarrollo profesional.

### 12.3 Aspectos a mejorar (visión de futuro)

Aunque el resultado final cumple con todos los requisitos marcados, el proyecto tiene margen de evolución:

**Optimización de la UI:** Pulir la interfaz para hacerla aún más intuitiva y mejorar el diseño responsive para dispositivos móviles.

**Notificaciones en tiempo real:** Implementar WebSockets para que los veterinarios reciban alertas instantáneas al recibir una consulta, eliminando la necesidad de refrescar la página manualmente.

**Escalabilidad:** Optimizar las consultas a la base de datos para mantener el rendimiento si el número de pacientes y registros crece de forma significativa.

**Recuperación de contraseña:** Implementar un sistema de restablecimiento de contraseña por correo electrónico para mejorar la autonomía del usuario.

En definitiva, este proyecto ha sido el mayor reto del ciclo formativo y, a la vez, la mejor escuela. No solo se ha conseguido un código funcional, sino también la confianza de saber llevar una idea desde el diseño inicial hasta su despliegue final.

---

## 13. Bibliografía

- **MDN Web Docs — Documentación oficial de HTML, CSS y JavaScript:** [https://developer.mozilla.org/es/](https://developer.mozilla.org/es/)
- **PHP Manual — Documentación oficial de PHP:** [https://www.php.net/manual/es/](https://www.php.net/manual/es/)
- **W3Schools — Guías y referencias de desarrollo web:** [https://www.w3schools.com/](https://www.w3schools.com/)
- **Stack Overflow — Resolución de errores y consultas técnicas:** [https://stackoverflow.com/](https://stackoverflow.com/)
- **CSS Tricks — Guías de Flexbox y CSS Grid:** [https://css-tricks.com/](https://css-tricks.com/)
- **Draw.io — Documentación de diagramas:** [https://www.drawio.com/](https://www.drawio.com/)
- **Lunacy — Herramienta de diseño UI/UX:** [https://icons8.com/lunacy](https://icons8.com/lunacy)
- **Font Awesome — Librería de iconos:** [https://fontawesome.com/](https://fontawesome.com/)
- **Google Fonts — Tipografías web:** [https://fonts.google.com/](https://fonts.google.com/)

---

## Anexos

### Anexo I: Diagrama Entidad-Relación

El diagrama de entidad-relación completo de la base de datos `animalia` se encuentra disponible en dos formatos:

**Imagen estática:**

![Diagrama Entidad-Relación](img/drawio.png)

**Diagrama interactivo (Draw.io):**

> [🔗 Acceder al diagrama en Draw.io](https://app.diagrams.net/#G13F2C_eLHx1l7WlJEJmfXctXDrZLkqZVq#%7B%22pageId%22%3A%22JsvV_ZWHaW3Wccv3vCKl%22%7D)

---

### Anexo II: Script SQL — Carga de datos inicial

El script de creación de la base de datos y la carga de datos inicial (DML) se encuentra en el archivo `animalia.sql` dentro del repositorio del proyecto.

El esquema incluye las siguientes tablas principales:

```sql
-- Tabla principal de usuarios
CREATE TABLE persona (
    id_persona      INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario  VARCHAR(50) NOT NULL UNIQUE,
    email           VARCHAR(100) NOT NULL UNIQUE,
    contrasena      VARCHAR(255) NOT NULL,
    rol             ENUM('cliente', 'veterinario', 'admin') DEFAULT 'cliente'
);

-- Tabla de mascotas vinculadas a clientes
CREATE TABLE mascota (
    id_mascota   INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente   INT NOT NULL,
    nombre       VARCHAR(50) NOT NULL,
    especie      VARCHAR(50),
    raza         VARCHAR(50),
    fecha_nac    DATE,
    FOREIGN KEY (id_cliente) REFERENCES persona(id_persona)
);

-- Tabla de citas
CREATE TABLE cita (
    id_cita         INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente      INT NOT NULL,
    id_mascota      INT NOT NULL,
    id_veterinario  INT NOT NULL,
    fecha           DATE NOT NULL,
    hora            TIME NOT NULL,
    descripcion     TEXT,
    estado          ENUM('pendiente', 'completada', 'cancelada') DEFAULT 'pendiente',
    FOREIGN KEY (id_cliente)     REFERENCES persona(id_persona),
    FOREIGN KEY (id_mascota)     REFERENCES mascota(id_mascota),
    FOREIGN KEY (id_veterinario) REFERENCES persona(id_persona)
);
```

> Para la carga completa de datos de prueba, consultar el archivo `animalia.sql` en el repositorio de GitHub.

---

### Anexo III: Glosario técnico

**CRUD:** Acrónimo de Create, Read, Update, Delete. Las cuatro operaciones básicas de persistencia de datos en una base de datos.

**Fetch API:** Interfaz nativa de JavaScript que permite realizar peticiones HTTP asíncronas al servidor sin necesidad de recargar la página.

**JSON (JavaScript Object Notation):** Formato ligero de intercambio de datos, fácilmente legible por humanos y máquinas. Utilizado como protocolo de comunicación entre el frontend y el backend del proyecto.

**LocalStorage:** Mecanismo de almacenamiento en el navegador que permite guardar datos de forma persistente en el cliente, sin fecha de caducidad.

**Middleware:** Software que actúa como puente entre el cliente y el servidor para la gestión de sesiones, autenticación y roles.

**Responsive Design:** Técnica de diseño web que permite que la interfaz se adapte automáticamente al tamaño de pantalla del dispositivo del usuario.

**SPA (Single Page Application):** Arquitectura web donde toda la aplicación se carga en una única página HTML, actualizando el contenido de forma dinámica sin recargas completas.

**SQL (Structured Query Language):** Lenguaje estándar para la gestión y consulta de bases de datos relacionales.

**XAMPP:** Paquete de software libre que incluye Apache, MariaDB y PHP, utilizado para crear entornos de desarrollo local que simulan un servidor de producción.

---

<div align="center">

_Proyecto Final de Ciclo DAW · IES Suárez de Figueroa · Mayo 2025_

</div>
