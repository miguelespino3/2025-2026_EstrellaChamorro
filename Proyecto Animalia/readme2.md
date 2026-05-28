<div align="center">

<img src="img/logoinstituto.png" width="120">

# IES SUÁREZ DE FIGUEROA

## PROYECTO FINAL DE CICLO: DAW

<br>

# 🐾 CLÍNICA VETERINARIA ANIMALIA 🐾

<br>

<img src="img/LOGO.png" width="280" alt="Logo de la Clínica Animalia">

<br>
<br>

**Autora:** Estrella Chamorro Real  
**Tutor:** José Andrés Paredes  
**Fecha:** Mayo 2024

<br>

[![GitHub](https://img.shields.io/badge/GitHub-Repositorio-181717?style=for-the-badge&logo=github)](https://github.com/tu-usuario/tu-repositorio)

</div>

---

## 2. Índice

1. [**Portada**](#1-portada)
2. [**Índice**](#2-índice)
3. [**Introducción**](#3-introducción)
4. [**Objetivos del proyecto**](#4-objetivos-del-proyecto)
5. [**Justificación del proyecto**](#5-justificación-del-proyecto)
   - 5.1 [Análisis de mercado](#51-análisis-de-mercado)
   - 5.2 [Vinculación con contenidos del Ciclo Formativo](#52-vinculación-con-contenidos-del-ciclo-formativo)
6. [**Recursos utilizados**](#6-recursos-utilizados)
   - 6.1 [Entornos de desarrollo](#61-entornos-de-desarrollo)
   - 6.2 [Lenguajes de programación](#62-lenguajes-de-programación)
   - 6.3 [Utilidades](#63-utilidades)
7. [**Tecnologías de desarrollo**](#7-tecnologías-de-desarrollo)
8. [**Diseño del proyecto**](#8-diseño-del-proyecto)
   - 8.1 [Diseño de la base de datos](#81-diseño-de-la-base-de-datos)
   - 8.2 [Diseño de la interfaz de usuario](#82-diseño-de-la-interfaz-de-usuario)
   - 8.3 [Roles de la aplicación](#83-roles-de-la-aplicación)
   - 8.4 [Usuarios de prueba](#84-usuarios-de-prueba)
9. [**Lógica y codificación del proyecto**](#9-lógica-y-codificación-del-proyecto)
10. [**Despliegue Web**](#10-despliegue-web)
11. [**Manual de usuario**](#11-manual-de-usuario)
12. [**Conclusiones y aspectos a mejorar**](#12-conclusiones-y-aspectos-a-mejorar)
13. [**Bibliografía**](#13-bibliografía)

---

### 3. Introducción

El presente proyecto consiste en el diseño y desarrollo de una página web para la gestión de la **Clínica Veterinaria Animalia**. El objetivo principal es ofrecer una solución tecnológica que centralice todos los servicios de la clínica en una única plataforma digital, optimizando la interacción entre el personal veterinario y los propietarios de las mascotas.

El núcleo del proyecto se divide en varios módulos funcionales que he implementado:

- **Sistema de Vistas Dinámicas:** Gestión de rutas a través de un objeto de configuración que carga archivos HTML externos de forma asíncrona.
- **Gestión de Usuarios y Roles:** Control de acceso diferenciado para Invitados, Clientes, Veterinarios y Administradores, asegurando que cada perfil visualice únicamente las herramientas que le corresponden.
- **Módulo de Citas y Salud:** Lógica programada para la reserva de turnos veterinarios y el acceso a los historiales clínicos de los pacientes de forma digitalizada.
- **Tienda Online (Petshop):** Un sistema de comercio electrónico con filtrado por categorías, gestión de carrito de compra en el lado del cliente y persistencia de pedidos.

En definitiva, este proyecto representa la integración de tecnologías de desarrollo web _front-end_ y _back-end_ para resolver las necesidades operativas de un entorno sanitario animal, cumpliendo con los estándares de usabilidad, seguridad y eficiencia exigidos en el ciclo formativo de Desarrollo de Aplicaciones Web.

---

### 4. Objetivos del proyecto

El objetivo principal de este proyecto es el diseño y despliegue de una **plataforma web profesional para la "Clínica Veterinaria Animalia"**. Se busca combinar una presencia online atractiva y moderna con herramientas funcionales que faciliten la interacción entre la clínica y sus clientes.

Para alcanzar esta meta, se han establecido los siguientes objetivos específicos:

#### 4.1. Objetivos de Diseño y Presencia Digital

- **Interfaz de Usuario (UI) Moderna:** Crear una página web visualmente atractiva, limpia y profesional, utilizando una paleta de colores acorde a la identidad corporativa (verdes y blancos) que transmita confianza y salud animal.Para esto utilizamos Lunacy para ver un poco el diseño de nuestra página web
  [Diseño de Interfaz en Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)

<img src="img/LUNACY.png"  alt="Lunacy">

- **Experiencia de Usuario (UX) Intuitiva:** Diseñar una navegación sencilla que permita al usuario acceder a los servicios, la tienda (PetShop) y la reserva de citas en pocos clics.
- **Diseño Adaptativo:** Asegurar que la web sea totalmente funcional tanto en ordenadores como en dispositivos móviles, permitiendo consultas rápidas desde cualquier lugar.

#### 4.2. Objetivos Funcionales (Lógica de la Web)

- **Gestión de Reservas Online:** Implementar un sistema de citas previo que automatice la agenda de la clínica, evitando esperas y llamadas telefónicas innecesarias.
- **Portal de Comercio Electrónico (PetShop):** Desarrollar una tienda online integrada donde los clientes puedan adquirir productos de alimentación, higiene y accesorios para sus mascotas.
- **Área Privada de Clientes y Mascotas:** Ofrecer un espacio seguro donde los usuarios puedan registrar a sus animales y gestionar sus datos personales.

#### 4.3. Objetivos Técnicos (Desarrollo)

- **Navegación Dinámica (SPA):** Utilizar tecnologías modernas de JavaScript para que la web cargue sus secciones (Clínica, Servicios, Citas, etc.) de forma instantánea, mejorando la velocidad de carga.
- **Sistema de Roles y Seguridad:** Garantizar que la información médica y los datos de contacto estén protegidos, diferenciando el acceso para clientes, veterinarios y administradores del sistema.
- **Persistencia de Datos:** Integrar una base de datos robusta que gestione el inventario de la tienda, las citas confirmadas y los historiales clínicos de forma eficiente.

---

## 5. Justificación del proyecto

La creación de la plataforma web para la **Clínica Veterinaria Animalia** no responde únicamente a un ejercicio académico, sino a una necesidad real de digitalización en un sector que demanda, cada vez más, inmediatez y transparencia en la comunicación entre el profesional y el cliente.

### 5.1 Análisis de mercado

El sector veterinario ha experimentado una transformación profunda en la última década. La humanización de las mascotas ha provocado que los propietarios demanden servicios de mayor calidad y canales de comunicación más ágiles. Tras realizar un estudio de la situación actual, se justifica el desarrollo de este proyecto basándose en los siguientes pilares:

- **Necesidad de Digitalización Local:** En el entorno del IES Suárez de Figueroa y zonas limítrofes, se observa que muchas clínicas veterinarias pequeñas y medianas operan todavía con sistemas de gestión arcaicos o presencia web puramente informativa (páginas estáticas sin interacción). "Animalia" rompe esta barrera ofreciendo una herramienta transaccional completa (citas y tienda).
- **Tendencias de Consumo (E-commerce):** El aumento del comercio online en España es imparable. Integrar una "PetShop" dentro de la propia web de la clínica permite fidelizar al cliente, ofreciéndole la comodidad de comprar productos recomendados por su veterinario de confianza sin salir de casa.
- **Competencia y Diferenciación:** Existen grandes plataformas de gestión veterinaria en el mercado (como WinVet o Panacea), pero suelen ser softwares de gestión interna pesados y costosos, con interfaces poco amigables para el cliente final. Este proyecto se diferencia al poner el foco en la **experiencia de usuario (UX)**, uniendo la gestión clínica con una interfaz web moderna y atractiva para el dueño de la mascota.
- **Optimización del Tiempo:** La automatización de la cita previa resuelve uno de los mayores cuellos de botella en la recepción de las clínicas: la atención telefónica constante para consultas de disponibilidad, permitiendo al personal centrarse en la asistencia sanitaria.

### 5.2 Vinculación con contenidos del Ciclo Formativo

Este proyecto representa la culminación práctica de los conocimientos adquiridos durante el Grado Superior en Desarrollo de Aplicaciones Web (DAW). La arquitectura de la web "Animalia" permite aplicar de forma transversal los módulos profesionales más relevantes:

1.  **Desarrollo Web en Entorno Cliente (DWEC):** Fundamental para la creación de la lógica en JavaScript. Se ha implementado una arquitectura SPA (Single Page Application) utilizando la Fetch API para la carga dinámica de contenidos y la gestión del DOM, tal y como se observa en la gestión de rutas y el carrito de compra del archivo `miscript.js`.
2.  **Desarrollo Web en Entorno Servidor (DWES):** La comunicación con el backend mediante archivos PHP y el procesamiento de peticiones JSON para la persistencia de citas, pedidos y datos de mascotas es una aplicación directa de este módulo.
3.  **Diseño de Interfaces Web (DIW):** La estética de la web, el uso de CSS para lograr una interfaz limpia y profesional, y el enfoque en la usabilidad y accesibilidad web son reflejo de las competencias adquiridas en esta asignatura.
4.  **Bases de Datos (BD):** El diseño del modelo relacional necesario para sustentar el sistema (tablas de usuarios, mascotas, citas, productos y pedidos) y la realización de consultas complejas para el panel de administración y veterinario.
5.  **Despliegue de Aplicaciones Web (DAW):** El uso de servidores locales para el desarrollo (XAMPP/WAMP) gestionando protocolos de transferencia y configuraciones de servidor.
6.  **Formación y Orientación Laboral (FOL) y EIE:** La concepción de "Animalia" como un modelo de negocio viable, analizando su viabilidad en el mercado y la estructura organizativa de una clínica real.

---

## 6. Recursos utilizados

El desarrollo de la plataforma web para la Clínica Veterinaria Animalia ha requerido la combinación de diversas herramientas de software y hardware, abarcando desde la fase de planificación y diseño de la experiencia de usuario hasta la programación final y el despliegue en servidor. A continuación, se detallan los recursos empleados divididos por categorías.

### 6.1 Entornos de desarrollo

El entorno de desarrollo es el conjunto de herramientas que permiten escribir, probar y depurar el código de la aplicación de manera eficiente.

- **Visual Studio Code (VS Code):** Se ha seleccionado como el editor de código principal debido a su ligereza y su gran ecosistema de extensiones. Se han utilizado plugins específicos para el resaltado de sintaxis de JavaScript , validación de errores en PHP y previsualización de archivos Markdown para la presente memoria. Su terminal integrada ha facilitado la gestión de archivos y el control de versiones.
- **XAMPP:** Para simular un entorno de servidor real en la máquina local, se ha hecho uso del paquete XAMPP. Este recurso ha permitido levantar un servidor web **Apache** y un sistema de gestión de bases de datos **MySQL (MariaDB)**. Gracias a esto, se ha podido ejecutar el código PHP y realizar peticiones a la base de datos sin necesidad de una conexión externa a internet durante la fase de desarrollo.

### 6.2 Lenguajes de programación

La arquitectura de la web se basa en una separación clara entre la interfaz (Frontend) y la lógica de negocio/datos (Backend).

- **HTML y CSS:** Se han utilizado para definir la estructura semántica de la web y su presentación visual. Se han aplicado técnicas de _Flexbox_ y _CSS Grid_ para lograr que la interfaz sea adaptable y se visualice correctamente en diferentes tamaños de pantalla.
- **JavaScript :** Es el lenguaje fundamental del proyecto. Se encarga de convertir la web en una **SPA (Single Page Application)**. A través de JavaScript se gestionan las rutas dinámicas, el estado del carrito de compra en la PetShop y la lógica de validación de formularios antes de enviarlos al servidor.
- **PHP:** Utilizado en el lado del servidor para actuar como puente entre el cliente y la base de datos. Se han desarrollado scripts en PHP para procesar el inicio de sesión, el registro de mascotas, la inserción de citas y la gestión del panel de administración.
- **SQL (Structured Query Language):** Se ha empleado para diseñar y consultar la base de datos. Se han creado tablas relacionales para almacenar usuarios, mascotas, productos y citas médicas.

### 6.3 Utilidades y herramientas de diseño

Para que la web tenga el acabado profesional que se aprecia en las capturas, se han utilizado herramientas auxiliares de diseño y gestión.

- **Lunacy:** Ha sido la herramienta elegida para el diseño de la interfaz de usuario (UI) y el prototipado de la experiencia de usuario (UX). Lunacy ha permitido crear el "esqueleto" visual de la web, definir la paleta de colores corporativos y la disposición de los menús antes de escribir una sola línea de código CSS.
  - **Enlace al prototipo:** [Ver modelo en Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)
- **Google Fonts:** Se han integrado fuentes tipográficas modernas para mejorar la legibilidad y transmitir la imagen de limpieza y confianza que requiere un centro sanitario.
- **Font Awesome / Icons8:** Utilizados para la iconografía de la web (iconos de mascotas, carrito de compra, perfiles de usuario, etc.), aportando una navegación más intuitiva y visual.
- **Git y GitHub:** Como sistema de control de versiones. Ha permitido mantener copias de seguridad del código en la nube y gestionar las diferentes versiones de la aplicación a medida que se añadían nuevas funcionalidades.
- **Draw-io:** Herramienta para la creación del diagrama de entidad-relación.
- **Google Geminis:** Para algunas mejoras y consejos
- **Stich IA :** Para el diseño de mi página web. Te da muchas ideas para alclarar el diseño, colores...

---

## 7. Tecnologías de desarrollo

En este apartado se describe el ecosistema tecnológico que da soporte a la **Clínica Veterinaria Animalia**. La elección de estas tecnologías no ha sido aleatoria, sino que responde a una estrategia para lograr una plataforma de alto rendimiento, segura y con una experiencia de usuario fluida, separando claramente las responsabilidades del cliente y del servidor.

### 7.1 Arquitectura Single Page Application (SPA)

El núcleo técnico de este proyecto es su arquitectura de **Aplicación de una Sola Página (SPA)**. A diferencia de las arquitecturas web tradicionales donde cada interacción del usuario fuerza una recarga completa del documento HTML desde el servidor, en "Animalia" el navegador solo descarga el marco principal una vez.

- **Motor de Enrutamiento en JavaScript:** He desarrollado un sistema que utiliza un objeto de configuración para mapear las rutas de la web (inicio, citas, petshop, etc.). Mediante el uso de la **Fetch API**, el script intercepta los clics en el menú y descarga de forma asíncrona únicamente el fragmento de código HTML necesario para esa sección.
- **Carga Dinámica de Contenidos:** Esto permite que elementos comunes, como la cabecera o el pie de página, permanezcan estáticos, mientras que el cuerpo de la página cambia instantáneamente. El resultado es una navegación mucho más rápida y una reducción drástica del tráfico de red.

### 7.2 Intercambio de Datos y Formato JSON

Para que la comunicación entre el Frontend (JavaScript) y el Backend (PHP) sea eficiente, se ha estandarizado el uso de **JSON (JavaScript Object Notation)** como lenguaje de intercambio de información.

- **Peticiones Asíncronas:** Cada vez que un usuario interactúa con el sistema (por ejemplo, al añadir un producto al carrito o solicitar una cita), se lanza una petición `fetch`. El servidor PHP procesa la solicitud y devuelve una respuesta estructurada en JSON.
- **Tratamiento de Datos en Cliente:** Una vez que JavaScript recibe el JSON, procesa la información (éxito, error o datos de la BBDD) y actualiza la interfaz de usuario en tiempo real sin necesidad de refrescar la pantalla. Esto es crítico en procesos como el login o la gestión de stock en la tienda.

### 7.3 Persistencia y Gestión del Estado

Dada la complejidad de funciones como la tienda online, se han implementado mecanismos de almacenamiento en el lado del cliente:

- **Web Storage API (LocalStorage):** Se utiliza para gestionar el carrito de compra. Esto garantiza que los productos seleccionados por el cliente persistan incluso si este cierra el navegador o cambia de sección, mejorando la usabilidad y la tasa de finalización de pedidos.
- **Manejo de Sesiones:** La aplicación gestiona el estado de autenticación de forma dinámica, ocultando o mostrando elementos del menú (como el Panel de Administrador o el de Veterinario) dependiendo de los privilegios del usuario logueado.

### 7.4 Tecnologías Backend y Almacenamiento

El soporte de datos y la lógica de negocio pesada residen en el servidor, utilizando tecnologías de solvencia contrastada:

- **PHP 8.x (Pre-procesador de Hipertexto):** Actúa como la capa de inteligencia del sistema. Se encarga de validar los datos enviados por el usuario, gestionar las sesiones seguras y comunicarse con el motor de base de datos. Se ha prestado especial atención a la seguridad, implementando validaciones que evitan el procesamiento de datos maliciosos.
- **MySQL / MariaDB:** Es el motor de base de datos relacional elegido. Gracias a su estructura de tablas interconectadas, se garantiza la integridad de la información: un historial clínico siempre estará vinculado a una mascota, y esta a su vez a un dueño, cumpliendo con las reglas de normalización de bases de datos.

### 7.5 Estándares de Diseño y Usabilidad

Finalmente, el desarrollo se ha guiado por los estándares modernos de la web:

1.  **Responsive Web Design:** Uso de **CSS Media Queries** para asegurar que la clínica sea accesible desde smartphones, tablets y ordenadores de escritorio.
2.  **Accesibilidad:** Uso de etiquetas semánticas de HTML5 para facilitar la lectura por parte de motores de búsqueda y tecnologías de asistencia.

---

## 8. Diseño del proyecto

El diseño de la plataforma "Animalia" se ha abordado desde una perspectiva técnica y funcional, asegurando que la arquitectura de datos sea sólida y que la interfaz de usuario responda a las necesidades de un centro veterinario profesional.

### 8.1 Diseño de la base de datos

El motor de la aplicación reside en una base de datos relacional diseñada para mantener la integridad de la información en todo momento. Se ha optado por un modelo normalizado para evitar la duplicidad de datos.

- **Modelo Entidad-Relación:** Se han definido entidades principales como `Usuarios`, `Mascotas`, `Citas`, `Productos` y `Pedidos`.
- **Relaciones clave:** \* Un **Usuario** puede tener varias **Mascotas** (1:N).
  - Una **Mascota** puede tener múltiples entradas en su **Historial Clínico** (1:N).
  - Una **Cita** vincula a un **Usuario**, una **Mascota** y un **Veterinario** en una fecha y hora determinadas.

![Diagrama Entidad-Relacion](img/drawio.png)
[🔗 Acceder al Diagrama Entidad-Relación interactivo en Draw.io](https://app.diagrams.net/#G13F2C_eLHx1l7WlJEJmfXctXDrZLkqZVq#%7B%22pageId%22%3A%22JsvV_ZWHaW3Wccv3vCKl%22%7D)

![Base de Datos](img/bbdd.png)

---

### 8.2 Diseño de la interfaz de usuario (UI)

El diseño visual se ha realizado íntegramente en **Lunacy**, buscando una estética limpia, moderna y sanitaria. Se ha seguido una línea minimalista para no saturar al usuario con información innecesaria.También me he ayudado de **Stich IA** para mejorar el diseño y ver realmente el resultado

- **Paleta de Colores:** \* **Verde Corporativo :** Evoca naturaleza, salud y calma, ideal para el sector veterinario.
  - **Blanco y Grises Claros:** Utilizados para fondos y áreas de lectura, transmitiendo higiene y profesionalidad.
- **Tipografía:** Se han seleccionado fuentes _Sans Serif_ de Google Fonts para garantizar la legibilidad en dispositivos móviles y pantallas de alta resolución.
- **Componentes Visuales:** Uso de tarjetas (_cards_) para los productos de la PetShop y formularios con validación visual inmediata.

![Diseño Lunacy](img/LUNACY.png)

> [🔗 Acceder al Diseño Lunacy](https://www.lunacyapp.com/eu/avBkC1TDmkalwUfYXp-Ihg/Clinica-Veterinaria?layer=hUZ6Z-4gYkGUMi12zoIJMg&vp=-7082%2c-5905%2c16101%2c7648)

## ![Portada de clínica](img/portada.png)

![Petshop](img/tienda.png)

### 8.3 Roles de la aplicación

Para garantizar la seguridad y la correcta gestión de los datos, se ha implementado un sistema de permisos basado en cuatro niveles de acceso:

1.  **Invitado:** Perfil por defecto. Puede navegar por la _Landing Page_, consultar los servicios de la clínica y ver el catálogo de la PetShop, pero no puede realizar compras ni solicitar citas.
2.  **Usuario (Cliente):** Tras el registro, accede a su área privada. Puede dar de alta a sus mascotas, solicitar y anular citas, y gestionar su carrito de la compra.
3.  **Veterinario:** Perfil profesional con acceso a la gestión de agendas. Puede consultar los historiales clínicos de los pacientes, anotar observaciones médicas y revisar las citas del día.Tiene un buzón de consultas
4.  **Administrador:** Posee control total sobre la plataforma. Gestiona el inventario de la PetShop, los usuarios registrados y el alta/baja del personal veterinario y de producto

![Sesiones](img/sesiones.png)
![Inicio Sesion](img/cliente.png)

---

### 8.4 Usuarios de prueba

Para facilitar la evaluación del proyecto por parte del tribunal, se han habilitado las siguientes credenciales de prueba que permiten navegar por todas las funcionalidades:

| Rol               | Usuario (Email) | Contraseña |
| :---------------- | :-------------- | :--------- |
| **Administrador** | estrella        | estrella   |
| **Veterinario**   | EvaReal         | 12345      |
| **Cliente**       | Jose            | jose       |

---

![Administrador](img/admin.png)
![Veterinario](img/vete.png)
![Cliente](img/cliente.png)

---

## 9. Lógica y codificación del proyecto

En este apartado se detalla la implementación técnica de la lógica de negocio de la plataforma "Animalia". Se ha seguido un enfoque de desarrollo modular, donde cada funcionalidad está separada para facilitar el mantenimiento y la escalabilidad del código.

### 9.1 Estructura del script principal (`miscript.js`)

El comportamiento dinámico de la web está centralizado en un archivo JavaScript principal. Este script actúa como el "cerebro" de la aplicación, gestionando desde la navegación hasta la interacción con el carrito de compra.

#### 9.1.1 El motor de enrutamiento (SPA)

Como se mencionó anteriormente, la web funciona como una **Single Page Application**. Para lograr esto, se ha implementado una función de enrutamiento que utiliza el objeto `rutas` para determinar qué contenido cargar.

- **Lógica de carga:** La función utiliza `fetch()` para obtener el archivo HTML correspondiente de la carpeta de vistas. Una vez obtenida la respuesta, se inyecta en el contenedor principal mediante la propiedad `innerHTML`.
- **Gestión de errores:** Se ha incluido un bloque `try...catch` para gestionar posibles errores de carga (como archivos no encontrados), redirigiendo al usuario a una página de error 404 personalizada.

> ![Codigo](img/js.png)

### 9.2 Lógica del Carrito de la Compra y PetShop

La tienda online es uno de los módulos más complejos. Se ha programado para ser intuitiva y persistente.

1.  **Añadir al Carrito:** La función recibe el `ID` del producto. Primero busca en el array del carrito si el producto ya existe. Si existe, aumenta la cantidad; si no, lo añade con cantidad 1.
2.  **Persistencia con LocalStorage:** Para que el usuario no pierda su compra al cerrar el navegador, se utiliza `localStorage.setItem()` y `JSON.stringify()`. Al cargar la página, se realiza la operación inversa con `JSON.parse()`.
3.  **Renderizado Dinámico:** Cada vez que el carrito cambia, una función de renderizado actualiza el DOM para mostrar los nuevos precios, subtotales e impuestos en tiempo real.

![Carrito](img/CARRITO.png)

### 9.3 Gestión de Citas y Validación de Fechas

La reserva de citas requiere una lógica de servidor y cliente coordinada para evitar errores en la agenda.

- **Validación de Horarios:** El sistema impide seleccionar fechas pasadas o días festivos o días de cierre.
- **Comunicación con el Backend:** Mediante una petición `POST`, los datos del formulario de cita se envían a un script de PHP que verifica la disponibilidad en la base de datos MySQL antes de confirmar la reserva.

### 9.4 Seguridad y Autenticación

La seguridad se ha implementado siguiendo los estándares de desarrollo seguro:

- **Cifrado de Contraseñas:** En el backend (PHP), las contraseñas nunca se guardan en texto plano; se utiliza la función `password_hash()` de PHP para almacenarlas de forma segura.
- **Protección de Rutas:** Antes de cargar una vista "privada" (como el Panel de Administración), el script de JavaScript comprueba el token de sesión del usuario. Si el usuario no tiene los permisos adecuados, el sistema lo redirige automáticamente a la página de inicio.

---

## 10. Despliegue y Pruebas

Una vez finalizada la fase de desarrollo, el proyecto entró en la etapa de despliegue y control de calidad. Este proceso es crítico para asegurar que la aplicación es estable, segura y que todas las funcionalidades responden correctamente bajo diferentes condiciones de uso.

### 10.1 Entorno de despliegue (Servidor Local)

Para este proyecto, se ha configurado un entorno de servidor local que emula con precisión un servidor de producción real.

- **Configuración de Apache:** Se ha utilizado el servidor HTTP Apache incluido en XAMPP. Se configuraron los permisos de lectura y escritura necesarios para que PHP pudiera gestionar los archivos de imagen de la PetShop y los registros del historial clínico.
- **Gestión de la Base de Datos (MariaDB):** A través de phpMyAdmin, se realizó la exportación del esquema SQL. Se configuraron los usuarios de la base de datos y se establecieron los privilegios necesarios para que la aplicación pudiera realizar consultas (`SELECT`), inserciones (`INSERT`) y actualizaciones (`UPDATE`) de forma segura.

### 10.2 Plan de Pruebas (Testing)

Para garantizar el correcto funcionamiento de "Animalia", se ha ejecutado un plan de pruebas exhaustivo dividido en tres bloques:

#### 10.2.1 Pruebas Funcionales

Se han verificado todas las acciones que el usuario puede realizar en la interfaz:

- **Registro y Login:** Comprobación de que el sistema diferencia correctamente entre roles y que deniega el acceso con contraseñas erróneas.
- **Proceso de Compra:** Verificación de que el carrito suma correctamente los importes, gestiona el stock y permite vaciar elementos de forma individual.
- **Reserva de Citas:** Test de validación para asegurar que no se pueden pedir citas en días no laborales o en horas ya ocupadas.

#### 10.2.2 Pruebas de Compatibilidad (Responsive)

Dado que la clínica debe ser accesible desde cualquier lugar, se han realizado pruebas en diferentes dispositivos:

- **Navegadores:** Verificación en Google Chrome, Mozilla Firefox y Microsoft Edge para asegurar que el código JavaScript (ES6) y los estilos CSS Grid funcionan de forma uniforme.
- **Dispositivos Móviles:** Uso de las herramientas de desarrollador (DevTools) para simular pantallas de smartphones y tablets, comprobando que el menú se transforma correctamente en un menú hamburguesa y que las tablas de precios son legibles.

#### 10.2.3 Pruebas de Seguridad

- **Inyección SQL:** Se han realizado intentos de introducir código malicioso en los formularios de contacto y login para confirmar que los scripts de PHP sanean correctamente las entradas.
- **Gestión de Sesiones:** Comprobación de que, al cerrar la pestaña o pulsar "Cerrar sesión", el `localStorage` y la sesión de servidor se limpian, impidiendo que otra persona acceda a datos privados.

### 10.3 Manual de Instalación

Para que un tercero pueda ejecutar el proyecto, se han definido los siguientes pasos:

1.  Instalar **XAMPP** con versión de PHP superior a 8.0.
2.  Clonar el repositorio o copiar la carpeta del proyecto en `C:/xampp/htdocs/Proyectoanimalia`.
3.  Importar el archivo `animalia.sql` desde el panel de **phpMyAdmin**.
4.  Configurar el archivo de conexión (`config.php`) con las credenciales de la base de datos local.
5.  Acceder mediante el navegador a la ruta `http://localhost/proyectoanimalia`.

---

## 11. Manual de Usuario

En este apartado se presenta el **Manual de Usuario** de la aplicación _Clínica Animalia_. Este documento sirve como guía técnica detallada para facilitar la navegación y el uso de las funcionalidades principales del sistema, tanto para los usuarios finales como para el personal interno.

El manual se ha segmentado por roles para garantizar que cada perfil acceda a la información relevante para sus tareas diarias:

### Estructura de Roles

- **Rol Cliente (Jose):** Guía sobre la autogestión de servicios, reserva de citas, gestión de mascotas y compras en la _PetShop_.
- **Rol Veterinario (Dra. Eva Real):** Instrucciones para la gestión de agenda, consulta de historiales clínicos y atención de consultas mediante el buzón.
- **Rol Administrador (Estrella):** Manual operativo para el control de mensajes, mantenimiento del catálogo de productos y gestión de recursos humanos.

### Acceso al Manual

Puedes consultar y descargar el documento técnico detallado en formato PDF a través del siguiente enlace:

[Descargar Manual de Usuario en PDF](Manual_Clinica_Animalia.pdf)

---

## 12. Conclusiones y aspectos a mejorar

### 12.1 Visión Personal: El reto de empezar desde cero

Al mirar atrás y ver la aplicación Clínica Animalia totalmente operativa, me invade una mezcla de satisfacción y alivio. Siendo honesta, al principio todo estaba muy negro; me enfrentaba a una estructura de datos compleja, una lógica de roles que parecía no encajar y una página en blanco que me imponía bastante respeto. Hubo momentos de frustración donde el código no respondía como esperaba y sentía que el proyecto me superaba.

Sin embargo, ese bloqueo inicial fue, precisamente, el motor de mi aprendizaje. He comprendido que en el desarrollo web no importa tanto saberlo todo desde el primer día, sino tener la constancia necesaria para investigar, descomponer los problemas en partes manejables y no rendirse ante los errores de consola. Superar esas barreras técnicas ha sido la parte más gratificante de este proceso.

---

### 12.2 Aprendizajes e investigación

El desarrollo de este proyecto me ha obligado a investigar en áreas que, hasta ahora, solo conocía de forma teórica. Entre los aprendizajes más significativos destaco:

- **Gestión de roles y seguridad:** He aprendido a proteger las rutas de la aplicación para asegurar que cada usuario (Cliente, Veterinario, Administrador) tenga acceso únicamente a sus áreas privadas.

- **Integración de servicios:** Investigar cómo conectar una tienda PetShop con un sistema de reservas de citas, logrando que el flujo de datos fuera coherente y eficiente.

- **Resolución de problemas:** He mejorado mi capacidad para documentarme y aplicar soluciones reales ante fallos inesperados, algo fundamental para mi futura carrera como desarrolladora.

---

### 12.3 Aspectos a mejorar (Visión de futuro)

Aunque el resultado final cumple con todas las expectativas y requisitos marcados, un proyecto de DAW siempre tiene margen de evolución. Si tuviera que continuar trabajando en Animalia, me centraría en:

- **Optimización de la UI:** Pulir la interfaz para que sea aún más intuitiva y añadir un diseño responsive más avanzado para dispositivos móviles.

- **Notificaciones en tiempo real:** Implementar WebSockets para que los veterinarios reciban alertas instantáneas al recibir una consulta, eliminando la necesidad de refrescar la página.

- **Escalabilidad:** Optimizar las consultas a la base de datos para asegurar que la web mantenga su velocidad si el número de pacientes y registros crece significativamente en el futuro.

---

En definitiva, este proyecto ha sido mi mayor reto y, a la vez, mi mejor escuela. Me llevo no solo el código funcional, sino la confianza de saber que soy capaz de llevar una idea desde el diseño inicial hasta su despliegue final.

## 13. Bibliografía

En este apartado se relacionan los recursos técnicos, guías y tutoriales que han sido fundamentales para la investigación y el desarrollo de la aplicación:

- **Documentación Oficial de [Tecnología/Lenguaje]:** [Enlace a la documentación oficial]
- **Tutoriales de desarrollo web (MDN Web Docs):** [https://developer.mozilla.org/es/](https://developer.mozilla.org/es/)
- **Guías de maquetación y CSS (Bootstrap/Tailwind/Flexbox):** [Enlace al recurso utilizado]
- **Curso/Tutorial de YouTube sobre CRUD:** [Enlace al vídeo]
- **Stack Overflow (resolución de errores comunes):** [https://stackoverflow.com/](https://stackoverflow.com/)

---

## Anexos

### Anexo I: Diagrama Entidad-Relación (DER)

> ![Diagrama](img/drawio.png)

Se adjunta el esquema de la base de datos que sustenta la relación entre clientes, mascotas, citas, productos veterinarios...

---

### Anexo II: Glosario Técnico

- **CRUD:** Acrónimo de Create, Read, Update, Delete (las operaciones básicas de persistencia de datos).
- **Responsive Design:** Técnica de diseño web que permite que la interfaz se adapte automáticamente al tamaño de pantalla del dispositivo.
- **Middleware:** Software que actúa como puente entre el cliente y el servidor para la gestión de sesiones y roles.
- **Buzón (WebMail):** Interfaz interna desarrollada para la comunicación directa entre los usuarios de la plataforma.

---

### Anexo III: Capturas adicionales del proceso de desarrollo
