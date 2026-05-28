# Manual de Usuario — Clínica Veterinaria Animalia

<div align="center">

<img src="img/LOGO.png" width="200" alt="Logo Animalia">

**Clínica Veterinaria Animalia**  
Manual de Usuario

</div>

---

## Índice

1. [Introducción](#1-introducción)
2. [Acceso a la plataforma](#2-acceso-a-la-plataforma)
   - 2.1 [Registro de nuevo usuario](#21-registro-de-nuevo-usuario)
   - 2.2 [Inicio de sesión](#22-inicio-de-sesión)
   - 2.3 [Cerrar sesión](#23-cerrar-sesión)
3. [Manual del Cliente](#3-manual-del-cliente)
   - 3.1 [Página de inicio](#31-página-de-inicio)
   - 3.2 [Gestión de mascotas](#32-gestión-de-mascotas)
   - 3.3 [Reserva de citas](#33-reserva-de-citas)
   - 3.4 [PetShop — Tienda online](#34-petshop--tienda-online)
   - 3.5 [Contacto](#35-contacto)
4. [Manual del Veterinario](#4-manual-del-veterinario)
   - 4.1 [Panel del Veterinario](#41-panel-del-veterinario)
   - 4.2 [Gestión de citas del día](#42-gestión-de-citas-del-día)
   - 4.3 [Historial clínico de pacientes](#43-historial-clínico-de-pacientes)
   - 4.4 [Buzón de consultas](#44-buzón-de-consultas)
5. [Manual del Administrador](#5-manual-del-administrador)
   - 5.1 [Panel de Administración](#51-panel-de-administración)
   - 5.2 [Gestión de productos (PetShop)](#52-gestión-de-productos-petshop)
   - 5.3 [Gestión de veterinarios](#53-gestión-de-veterinarios)
   - 5.4 [Gestión de mensajes y contactos](#54-gestión-de-mensajes-y-contactos)
6. [Preguntas frecuentes (FAQ)](#6-preguntas-frecuentes-faq)

---

## 1. Introducción

Este manual tiene como objetivo guiar a los usuarios de la plataforma web **Clínica Veterinaria Animalia** en el uso de todas sus funcionalidades. La plataforma está diseñada para centralizar la gestión de la clínica: reserva de citas, tienda de productos, historiales clínicos y administración del personal.

La web funciona como una **Single Page Application (SPA)**, lo que significa que las diferentes secciones se cargan de forma instantánea sin necesidad de recargar la página completa.

**Roles disponibles en la plataforma:**

| Rol               | Descripción                                                                                |
| :---------------- | :----------------------------------------------------------------------------------------- |
| **Invitado**      | Puede navegar por la web y ver el catálogo, pero no puede realizar compras ni pedir citas. |
| **Cliente**       | Usuario registrado con acceso a su área privada, gestión de mascotas, citas y tienda.      |
| **Veterinario**   | Profesional de la clínica con acceso a su agenda, historiales y buzón de consultas.        |
| **Administrador** | Control total de la plataforma: usuarios, productos, veterinarios y mensajes.              |

---

## 2. Acceso a la plataforma

### 2.1 Registro de nuevo usuario

Si es la primera vez que accede a la plataforma, deberá crear una cuenta siguiendo estos pasos:

1. En la barra de navegación superior, haga clic en el botón **"Regístrate"**.
2. Se mostrará el formulario de registro. Rellene los siguientes campos:
   - **Nombre de usuario:** Elija un nombre único que le identifique en la plataforma.
   - **Correo electrónico:** Introduzca una dirección de email válida.
   - **Contraseña:** Cree una contraseña segura.
   - **Confirmar contraseña:** Repita la contraseña para verificarla.
3. Haga clic en el botón **"Crear cuenta"**.

> ⚠️ **Importante:** Si el nombre de usuario o el email ya están registrados en el sistema, se mostrará un aviso y deberá elegir otro.

Una vez registrado correctamente, la sesión se iniciará de forma automática y será redirigido a la página de inicio como **Cliente**.

---

### 2.2 Inicio de sesión

Para acceder a su cuenta:

1. Haga clic en **"Iniciar Sesión"** en el menú de navegación.
2. Introduzca su **nombre de usuario** o **correo electrónico** en el primer campo.
3. Introduzca su **contraseña**.
4. Pulse el botón **"Entrar"**.

El sistema identificará su rol automáticamente (Cliente, Veterinario o Administrador) y le redirigirá a la sección correspondiente.

> ⚠️ Si introduce una contraseña incorrecta, el sistema le mostrará un aviso. Compruebe que no tiene el bloqueo de mayúsculas activado.

---

### 2.3 Cerrar sesión

Para cerrar su sesión de forma segura, haga clic en el botón **"Cerrar Sesión"** disponible en el menú de navegación. Al hacerlo, se eliminará tanto la sesión del servidor como los datos de sesión del navegador, garantizando la privacidad de sus datos.

---

## 3. Manual del Cliente

Este apartado está dirigido a los usuarios registrados con rol de **Cliente**. Las credenciales de prueba para este rol son:

| Campo      | Valor  |
| :--------- | :----- |
| Usuario    | `Jose` |
| Contraseña | `jose` |

---

### 3.1 Página de inicio

Tras iniciar sesión, será redirigido a la **página de inicio** de la clínica. Desde aquí podrá:

- Ver los **servicios principales** de la clínica (consultas, cirugías, urgencias, etc.).
- Navegar a cualquier sección usando el **menú superior**.
- Acceder directamente a la **PetShop** o al formulario de **Citas** desde los botones de llamada a la acción.

La barra de navegación mostrará su nombre de usuario, confirmando que la sesión está activa.

---

### 3.2 Gestión de mascotas

La plataforma le permite registrar y gestionar la información de sus mascotas.

**Para añadir una mascota:**

1. Desde el menú de navegación, acceda a su **área de cliente**.
2. Haga clic en **"Añadir mascota"** o **"Registrar mascota"**.
3. Rellene el formulario con los datos del animal:
   - Nombre de la mascota.
   - Especie y raza.
   - Fecha de nacimiento.
4. Confirme pulsando **"Guardar"**.

Una vez registrada, su mascota aparecerá en su perfil y podrá seleccionarla al solicitar una cita. El personal veterinario también podrá consultar y añadir entradas a su historial clínico.

---

### 3.3 Reserva de citas

**Para solicitar una cita:**

1. Acceda a la sección **"Citas"** desde el menú principal.
2. Seleccione la **mascota** para la que solicita la cita en el menú desplegable.
3. Elija el **veterinario** de su preferencia.
4. Seleccione la **fecha** deseada en el calendario. Las fechas pasadas, fines de semana y días festivos aparecerán bloqueados.
5. Seleccione la **hora** disponible.
6. Añada una **descripción breve** del motivo de la consulta (opcional pero recomendado).
7. Pulse **"Confirmar cita"**.

El sistema verificará la disponibilidad en tiempo real. Si todo es correcto, recibirá una confirmación en pantalla.

> 💡 **Consejo:** Puede consultar sus citas próximas y el historial de visitas desde su perfil de cliente.

**Para cancelar una cita**, acceda a su perfil, localice la cita en el listado y pulse el icono de eliminar. Le pedirá confirmación antes de borrarla definitivamente.

---

### 3.4 PetShop — Tienda online

La PetShop es la tienda integrada de la clínica donde podrá adquirir productos para su mascota.

#### Navegación por la tienda

1. Acceda a **"PetShop"** desde el menú.
2. Explore el catálogo. Puede filtrar por **categorías** (alimentación, higiene, juguetes, descanso, etc.) usando los botones de filtro en la parte superior.
3. Haga clic sobre un producto para ver su descripción detallada y precio.

#### Añadir productos al carrito

1. Pulse el botón **"Añadir al carrito"** en el producto deseado.
2. El icono del carrito en la parte superior se actualizará mostrando el número de artículos añadidos.
3. Para ver el contenido del carrito, haga clic en el **icono del carrito** (esquina superior derecha). Se desplegará un panel lateral con el resumen de su compra.

> 📌 El carrito guarda los productos automáticamente aunque cierre el navegador o cambie de sección. Sus artículos le esperarán cuando vuelva.

#### Finalizar la compra

1. Desde el panel del carrito, revise los artículos, cantidades y el **total** a pagar.
2. Puede eliminar artículos individualmente pulsando el botón **"X"** junto a cada producto.
3. Cuando esté listo, pulse **"Finalizar Compra"**.
4. Confirme el pedido. El sistema registrará la compra y actualizará el stock automáticamente.

---

### 3.5 Contacto

Para enviar un mensaje o consulta a la clínica:

1. Acceda a la sección **"Contacto"** desde el menú.
2. Rellene el formulario con su **nombre**, **email** y el **mensaje** o consulta.
3. Pulse **"Enviar mensaje"**.

Su consulta quedará registrada y será atendida por el personal de la clínica a través del buzón de mensajes.

---

## 4. Manual del Veterinario

Este apartado está dirigido al personal veterinario de la clínica. Las credenciales de prueba para este rol son:

| Campo      | Valor     |
| :--------- | :-------- |
| Usuario    | `EvaReal` |
| Contraseña | `12345`   |

---

### 4.1 Panel del Veterinario

Tras iniciar sesión con una cuenta de veterinario, será redirigido directamente al **Panel del Veterinario**. Este panel centraliza todas las herramientas de gestión clínica.

Desde el panel podrá acceder a:

- Su **agenda del día** con las citas programadas.
- El **historial clínico** de los pacientes.
- El **buzón de consultas** con los mensajes de los clientes.

![Panel Veterinario](img/vete.png)

---

### 4.2 Gestión de citas del día

En la sección de citas del panel, verá un **listado de las citas asignadas** a su agenda, ordenadas por hora. Cada cita muestra:

- Nombre del cliente y su mascota.
- Hora y fecha de la consulta.
- Descripción del motivo indicado por el cliente.
- Estado actual de la cita (pendiente, completada, cancelada).

**Para actualizar el estado de una cita:**

1. Localice la cita en el listado.
2. Use el selector de **estado** para cambiarla a "Completada" o "Cancelada" según corresponda.
3. El cambio se guardará automáticamente en la base de datos.

---

### 4.3 Historial clínico de pacientes

El historial clínico permite llevar un registro médico completo de cada mascota atendida.

**Para consultar el historial de una mascota:**

1. Desde el panel, busque la mascota por nombre o por el nombre de su propietario.
2. Haga clic sobre el registro de la mascota para acceder a su ficha completa.
3. Podrá ver todas las entradas previas del historial: fecha, diagnóstico y observaciones de cada visita.

**Para añadir una nueva entrada al historial:**

1. Dentro de la ficha de la mascota, pulse **"Añadir entrada al historial"**.
2. Rellene los campos:
   - **Fecha** de la consulta.
   - **Diagnóstico o motivo de la visita.**
   - **Observaciones o tratamiento** recomendado.
3. Pulse **"Guardar"** para registrar la entrada.

> ⚠️ Los historiales clínicos son datos médicos sensibles. Están protegidos y solo son accesibles por el personal veterinario y el administrador.

---

### 4.4 Buzón de consultas

El buzón permite al veterinario leer y gestionar los mensajes enviados por los clientes a través del formulario de contacto.

**Para revisar los mensajes:**

1. Acceda al apartado **"Consultas"** o **"Buzón"** dentro del panel del veterinario.
2. Se mostrará el listado de mensajes recibidos con el nombre del remitente, el asunto y la fecha.
3. Haga clic en un mensaje para leer su contenido completo.

**Para eliminar un mensaje:**

1. Seleccione el mensaje que desea eliminar.
2. Pulse el botón **"Eliminar"**.
3. El sistema pedirá confirmación antes de borrar el mensaje de forma definitiva.

---

## 5. Manual del Administrador

Este apartado está dirigido al administrador del sistema. Las credenciales de prueba para este rol son:

| Campo      | Valor      |
| :--------- | :--------- |
| Usuario    | `estrella` |
| Contraseña | `estrella` |

---

### 5.1 Panel de Administración

El Administrador tiene acceso completo a la plataforma. Tras iniciar sesión, será redirigido al **Panel de Administración**, desde el que puede gestionar todos los recursos del sistema.

![Panel Administrador](img/admin.png)

Desde este panel tendrá acceso a:

- **Gestión de productos** de la PetShop.
- **Gestión del personal** veterinario.
- **Bandeja de mensajes** de contacto.
- **Visión general** de usuarios y actividad.

---

### 5.2 Gestión de productos (PetShop)

El administrador es el responsable de mantener el catálogo de la tienda actualizado.

**Para añadir un nuevo producto:**

1. En el panel de administración, acceda a la sección **"Productos"** o **"PetShop"**.
2. Pulse el botón **"Añadir producto"**.
3. Rellene el formulario con los datos del producto:
   - **Nombre del producto.**
   - **Descripción.**
   - **Precio** (en euros).
   - **Categoría** (alimentación, higiene, juguetes, etc.).
   - **URL de la imagen** del producto.
   - **Stock** disponible.
4. Pulse **"Guardar producto"**.

El nuevo producto aparecerá de inmediato en el catálogo de la PetShop visible para los clientes.

**Para modificar o eliminar un producto existente:**

1. Localice el producto en el listado del panel.
2. Pulse el icono de **editar** (lápiz) para modificar sus datos, o el icono de **eliminar** (papelera) para borrarlo.
3. Confirme la acción cuando el sistema lo solicite.

---

### 5.3 Gestión de veterinarios

El administrador puede dar de alta y gestionar las cuentas del personal veterinario.

**Para registrar un nuevo veterinario:**

1. Acceda a la sección **"Veterinarios"** dentro del panel de administración.
2. Pulse **"Añadir veterinario"**.
3. Rellene los datos del nuevo profesional:
   - **Nombre y apellidos.**
   - **Especialidad.**
   - **Correo electrónico** (será su usuario de acceso).
   - **Contraseña** inicial.
4. Pulse **"Guardar"**.

La cuenta se creará con el rol de **Veterinario**, permitiéndole acceder a su panel desde ese momento.

**Para dar de baja a un veterinario:**

1. Localice al veterinario en el listado.
2. Pulse el botón **"Eliminar"** o **"Dar de baja"**.
3. Confirme la eliminación. Esta acción no eliminará los historiales clínicos que haya registrado, solo su acceso al sistema.

---

### 5.4 Gestión de mensajes y contactos

El administrador tiene acceso a la bandeja de mensajes enviados por los usuarios a través del formulario de contacto.

**Para revisar los mensajes:**

1. Acceda a la sección **"Mensajes"** o **"Contactos"** del panel.
2. Verá el listado completo de mensajes con nombre del remitente, email y fecha de envío.
3. Pulse sobre un mensaje para leer su contenido.

**Para eliminar un mensaje:**

1. Seleccione el mensaje.
2. Pulse **"Borrar mensaje"**.
3. Confirme la eliminación. Esta acción es irreversible.

> 💡 Se recomienda revisar la bandeja de mensajes periódicamente para atender las consultas de los clientes en el menor tiempo posible.

---

## 6. Preguntas frecuentes (FAQ)

**¿Puedo usar la PetShop sin estar registrado?**  
Puede ver el catálogo de productos como invitado, pero para añadir artículos al carrito y finalizar una compra es necesario tener una cuenta de cliente activa.

**He olvidado mi contraseña, ¿qué puedo hacer?**  
Actualmente la plataforma no dispone de un sistema de recuperación de contraseña automático. Póngase en contacto con la clínica a través del formulario de contacto para solicitar el restablecimiento de su acceso.

**¿Puedo pedir una cita para varias mascotas a la vez?**  
Cada formulario de cita está vinculado a una sola mascota. Si necesita citas para varias mascotas, deberá solicitarlas de forma independiente para cada una.

**¿El carrito se vacía si cierro el navegador?**  
No. La tienda utiliza el almacenamiento local del navegador para guardar los productos del carrito, de forma que sus selecciones se mantienen aunque cierre y vuelva a abrir el navegador.

**¿Puedo cancelar una cita ya confirmada?**  
Sí. Desde su perfil de cliente puede ver el listado de sus citas y eliminar las que desee. Se recomienda cancelar con la mayor antelación posible para liberar el hueco en la agenda del veterinario.

**¿Los datos médicos de mi mascota son privados?**  
Sí. El historial clínico de cada mascota solo es accesible para el veterinario que lo gestiona y para el administrador del sistema. El propietario (cliente) puede ver un resumen pero no modificar los registros médicos.

---

<div align="center">

_Manual de Usuario — Clínica Veterinaria Animalia_  
_Proyecto Final de Ciclo DAW · IES Suárez de Figueroa_

</div>
