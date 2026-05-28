const rutas = {
  inicio: "vistas/PaginaInicial.html",
  servicios: "vistas/Servicios.html",
  citas: "vistas/Citas.html",
  contacto: "vistas/Contacto.html",
  petshop: "vistas/Petshop.html",
  login: "vistas/InicioSesion.html",
  registro: "vistas/Registrate.html",
  alimentacion: "vistas/alimentacion.html",
  higiene: "vistas/higiene.html",
  descanso: "vistas/descanso.html",
  juguetes: "vistas/juguetes.html",
  "panel-vete": "vistas/PanelVeterinario.html",
  "panel-admin": "vistas/paneladmin.html",
};

let carrito = [];

// --- GESTIÓN DE INTERFAZ (LOGUEO) ---
function actualizarInterfazUsuario() {
  const authGuest =
    document.getElementById("auth-guest") ||
    document.getElementById("auth-guest-pet");
  const authUser =
    document.getElementById("auth-user") ||
    document.getElementById("auth-user-pet");
  const userNameSpan =
    document.getElementById("user-name") ||
    document.querySelector(".user-name");

  // Selectores de los botones de navegación especial
  const linkAdmin = document.getElementById("link-admin");
  const linkVete = document.getElementById("link-veterinario");
  const linkBuzon = document.getElementById("link-buzon");
  const linkHistorial = document.getElementById("link-historial");

  // Enlaces generales (Clínica, Servicios, etc.)
  const enlacesGenerales = document.querySelectorAll(".nav-general");

  const body = document.body;
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;

  if (estaLogueado) {
    body.classList.add("user-logged");
    if (authGuest) authGuest.style.display = "none";
    if (authUser) authUser.style.display = "flex";
    if (userNameSpan) userNameSpan.textContent = "Hola, " + USER_SESSION.nombre;

    // --- LÓGICA DE ROLES ---
    const esVete = USER_SESSION.rol === "veterinario";
    const esAdmin = USER_SESSION.rol === "admin";

    // 1. Si es CUALQUIER tipo de staff (vete o admin), ocultamos Clínica/Servicios/etc.
    enlacesGenerales.forEach((enlace) => {
      enlace.style.display = esVete || esAdmin ? "none" : "inline-block";
    });

    // 2. Control de visibilidad para el Administrador
    if (linkAdmin) {
      linkAdmin.style.display = esAdmin ? "inline-block" : "none";
    }

    // 3. Control de visibilidad para el Veterinario
    if (linkVete) linkVete.style.display = esVete ? "inline-block" : "none";
    if (linkBuzon) linkBuzon.style.display = esVete ? "inline-block" : "none";
    if (linkHistorial)
      linkHistorial.style.display = esVete ? "inline-block" : "none";
  } else {
    // Estado NO logueado
    body.classList.remove("user-logged");
    if (authGuest) authGuest.style.display = "flex";
    if (authUser) authUser.style.display = "none";

    // Mostramos todo el menú normal para invitados
    enlacesGenerales.forEach((enlace) => {
      enlace.style.display = "inline-block";
    });

    // Ocultamos botones especiales
    if (linkAdmin) linkAdmin.style.display = "none";
    if (linkVete) linkVete.style.display = "none";
  }

  if (window.location.hash === "#citas") gestionarInterfazCitas();
}

function mostrarSeccionVete(seccion) {
  const divAgenda = document.getElementById("seccion-agenda");
  const divBuzon = document.getElementById("seccion-buzon");
  const divHistorialGeneral = document.getElementById(
    "seccion-historial-general",
  );

  // Si falta alguno, avisamos y salimos
  if (!divAgenda || !divBuzon || !divHistorialGeneral) {
    console.error("ERROR: No se encuentra uno de los contenedores en el HTML.");
    return;
  }

  // OCULTAMOS TODO PRIMERO
  divAgenda.style.display = "none";
  divBuzon.style.display = "none";
  divHistorialGeneral.style.display = "none";

  // MOSTRAMOS SOLO LA SECCIÓN ELEGIDA
  if (seccion === "agenda") {
    divAgenda.style.display = "block";
  } else if (seccion === "buzon") {
    divBuzon.style.display = "block";
    if (typeof cargarConsultasContacto === "function")
      cargarConsultasContacto();
  } else if (seccion === "historial") {
    divHistorialGeneral.style.display = "block";
  }

  console.log("Cambiado con éxito a sección:", seccion);
}
async function buscarHistorialGeneral() {
  const busqueda = document.getElementById("busqueda-mascota-historial").value;
  const contenedorResultados = document.getElementById(
    "resultados-busqueda-mascotas",
  );

  if (busqueda.length < 2) return alert("Escribe al menos 2 letras");

  try {
    const res = await fetch(
      `api/buscar_mascotas.php?query=${encodeURIComponent(busqueda)}`,
    );

    // Si el servidor falla, capturamos el texto para ver el error real
    if (!res.ok) {
      const errorTexto = await res.text();
      console.error("Error del servidor:", errorTexto);
      contenedorResultados.innerHTML =
        "<p style='color:red;'>Error en el servidor al buscar.</p>";
      return;
    }

    const mascotas = await res.json();

    // Validamos que mascotas sea un Array antes de usar forEach
    if (!Array.isArray(mascotas) || mascotas.length === 0) {
      contenedorResultados.innerHTML = "<p>No se encontraron mascotas.</p>";
      return;
    }

    let html = '<div style="display: grid; gap: 10px;">';
    mascotas.forEach((m) => {
      html += `
        <div onclick="cargarHistorialEnVisor(${m.id_mascota}, '${m.nombre}')" 
             style="padding: 15px; background: #fff; cursor: pointer; border-radius: 8px; border: 1px solid #eee; border-left: 5px solid #07831b; transition: 0.3s;">
            <strong style="color: #2c3e50; font-size: 1.1rem;">${m.nombre}</strong> 
            <span style="color: #7f8c8d;">- ${m.especie} (${m.raza})</span>
            <div style="margin-top: 5px; color: #34495e;">
                👤 <strong>Dueño:</strong> ${m.nombre_dueño ? m.nombre_dueño : "No asignado"}
            </div>
        </div>`;
    });
    html += "</div>";
    contenedorResultados.innerHTML = html;
  } catch (e) {
    console.error("Error en la petición:", e);
    contenedorResultados.innerHTML =
      "<p style='color:red;'>Error crítico al conectar con la base de datos.</p>";
  }
}

// Esta función hace de "puente"
async function cargarHistorialEnVisor(id, nombre) {
  document.getElementById("visor-historial-general").style.display = "block";
  document.getElementById("titulo-mascota-seleccionada").textContent =
    "Historial de " + nombre;

  // Cambiamos temporalmente el contenedor de verHistorial para que pinte aquí
  const contenedorOriginal = document.getElementById(
    "contenido-historial-mascota",
  );
  const contenedorVisor = document.getElementById("lista-historial-vacia");

  const tempContenedor = document.getElementById("historial-previo");
  if (tempContenedor) tempContenedor.style.display = "block";

  await verHistorial(id);

  contenedorVisor.innerHTML = contenedorOriginal.innerHTML;
}
// --- CARGA DE VISTAS ---
async function fetchHTML(url, idContenedor) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    const html = await respuesta.text();
    contenedor.innerHTML = html;
    actualizarContadorCarrito();
    if (idContenedor === "nav-placeholder") inicializarHamburguesa();
    actualizarInterfazUsuario();
  } catch (error) {
    console.error("Error en fetchHTML:", error);
  }
}

async function cargarVista(nombre) {
  const archivo = rutas[nombre] || rutas["inicio"];
  const paginasTienda = [
    "petshop",
    "alimentacion",
    "higiene",
    "descanso",
    "juguetes",
  ];
  const menuATraer = paginasTienda.includes(nombre)
    ? "nav-footer/nav-pet.html"
    : "nav-footer/nav.html";

  await fetchHTML(menuATraer, "nav-placeholder");
  await Promise.all([
    fetchHTML(archivo, "main-content"),
    fetchHTML("nav-footer/fot.html", "footer-placeholder"),
  ]);
  if (nombre === "panel-vete") {
    setTimeout(() => {
      cargarDatosPerfilVeterinario();
      cargarCitasAsignadas();
      cargarConsultasContacto();

      if (document.getElementById("form-historial")) {
        inicializarFormularioHistorial();
      }
    }, 300);
  }

  if (nombre === "citas") {
    setTimeout(() => {
      gestionarInterfazCitas();
      cargarMascotasUsuario();
      activarRestriccionesCita();
    }, 200);
  }

  if (nombre === "panel-admin") {
    console.log("Cargando Panel de Estrella...");
    setTimeout(() => {
      const contenedorAdmin = document.getElementById("panel-admin");
      if (contenedorAdmin) {
        contenedorAdmin.style.display = "block";
      }

      if (typeof mostrarSubSeccion === "function") {
        mostrarSubSeccion("buzon");
      }

      //  CARGAMOS DATOS
      cargarMensajesAdmin();
    }, 300);
  }
  if (paginasTienda.includes(nombre)) {
    const catACargar = nombre === "petshop" ? "" : nombre;
    await cargarProductosTienda(catACargar);
  }

  if (nombre === "petshop") {
    setTimeout(() => cargarMasVendidos(), 100);
  }

  window.location.hash = nombre;
  window.scrollTo(0, 0);
}

// --- PERFIL VETERINARIO ---
async function cargarDatosPerfilVeterinario() {
  const contenedor = document.getElementById("info-vete");
  if (!contenedor) return;
  try {
    const respuesta = await fetch("api/get_perfil_vete.php");
    const vete = await respuesta.json();
    if (vete.success) {
      contenedor.innerHTML = `
        <div style="display: flex; gap: 40px; background: white; padding: 30px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); align-items: center;">
            <img src="${vete.foto}" alt="Doctor" style="width: 220px; height: 220px; object-fit: cover; border-radius: 15px; border: 3px solid #07831b;">
            <div>
                <h2 style="color: #07831b; margin-top: 0;">${vete.nombre_usuario}</h2>
                <p style="font-size: 1.2rem; font-weight: bold; color: #444; margin-bottom: 10px;">${vete.especialidad}</p>
                <p style="margin: 15px 0; color: #666; line-height: 1.6;">${vete.biografia || "Sin biografía disponible."}</p>
                <p style="background: #f9f9f9; padding: 10px; border-radius: 5px; display: inline-block;">
                    <strong>📞 Teléfono:</strong> ${vete.telefono || "No disponible"}
                </p>
            </div>
        </div>`;
    }
  } catch (error) {
    console.error("Error perfil:", error);
  }
}

// --- TIENDA ---
async function cargarProductosTienda(categoria) {
  const contenedor = document.getElementById("productos-grid");
  if (!contenedor) return;
  try {
    const respuesta = await fetch(
      `api/get_productos.php?categoria=${categoria}`,
    );
    const productos = await respuesta.json();
    contenedor.innerHTML =
      productos.length === 0 ? "<p>No hay productos.</p>" : "";

    productos.forEach((p) => {
      // Verificamos si hay stock (el valor viene de tu base de datos)
      const tieneStock = parseInt(p.stock) > 0;

      contenedor.innerHTML += `
        <div class="card" style="${!tieneStock ? "opacity: 0.7;" : ""}">
            <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/pienso pollo.jpg'">
            <div class="card-info">
                <h3>${p.nombre}</h3>
                <span class="price">${p.precio}€</span>
                ${
                  tieneStock
                    ? `<button class="btn-add" onclick="añadirAlCarrito(${p.id_producto}, '${p.nombre.replace(/'/g, "\\'")}', ${p.precio})">Añadir al carrito</button>`
                    : `<button class="btn-add" disabled style="background: #ccc; cursor: not-allowed;">Agotado</button>`
                }
            </div>
        </div>`;
    });
  } catch (error) {
    console.error("Error productos:", error);
  }
}

async function cargarMasVendidos() {
  const contenedor = document.getElementById("productos-top");
  if (!contenedor) return;
  try {
    const respuesta = await fetch("api/get_productos.php");
    const todosLosProductos = await respuesta.json();
    const categoriasDeseadas = [
      "alimentacion",
      "descanso",
      "juguetes",
      "higiene",
    ];
    const productosSeleccionados = [];
    categoriasDeseadas.forEach((cat) => {
      const productoEncontrado = todosLosProductos.find(
        (p) => p.categoria.toLowerCase() === cat,
      );
      if (productoEncontrado) productosSeleccionados.push(productoEncontrado);
    });
    contenedor.innerHTML = "";
    productosSeleccionados.forEach((p) => {
      contenedor.innerHTML += `
        <div class="product">
            <span class="badge" style="background: #2e7d32; text-transform: capitalize;">${p.categoria}</span>
            <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/pienso pollo.jpg'">
            <h4>${p.nombre}</h4>
            <p>★★★★★ (99)</p>
            <strong>${p.precio} €</strong>
            <button class="btn-add" onclick="añadirAlCarrito(${p.id_producto}, '${p.nombre.replace(/'/g, "\\'")}', ${p.precio})">
                Añadir
            </button>
        </div>`;
    });
  } catch (error) {
    console.error("Error cargando variados:", error);
  }
}

// --- CARRITO ---
function añadirAlCarrito(id_recibido, nombre, precio) {
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;
  if (!estaLogueado) {
    alert("Debes iniciar sesión para poder comprar productos.");
    cargarVista("login");
    return;
  }
  carrito.push({
    id_producto: parseInt(id_recibido),
    nombre: nombre,
    precio: parseFloat(precio),
  });
  actualizarContadorCarrito();
  renderizarCarrito();
  abrirCarrito();
}

function actualizarContadorCarrito() {
  const contador = document.getElementById("cart-count");
  if (contador) contador.textContent = `(${carrito.length})`;
}

function abrirCarrito() {
  const sidebar = document.getElementById("carrito-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (sidebar && overlay) {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    renderizarCarrito();
  }
}

function cerrarCarrito() {
  const sidebar = document.getElementById("carrito-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (sidebar && overlay) {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  }
}

function renderizarCarrito() {
  const contenedor = document.getElementById("carrito-items");
  const totalTxt = document.getElementById("cart-total");
  if (!contenedor || !totalTxt) return;
  contenedor.innerHTML = "";
  let total = 0;
  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>El carrito está vacío</p>";
    totalTxt.innerText = "Total: 0.00€";
    return;
  }
  carrito.forEach((p, index) => {
    total += p.precio;
    contenedor.innerHTML += `
      <div style="display:flex; justify-content:space-between; margin-bottom:10px; align-items:center;">
        <span>${p.nombre}</span>
        <span>${p.precio.toFixed(2)}€</span>
        <button onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:red; cursor:pointer;">&times;</button>
      </div>`;
  });
  totalTxt.innerText = `Total: ${total.toFixed(2)}€`;
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarContadorCarrito();
  renderizarCarrito();
}

async function finalizarCompra() {
  if (carrito.length === 0) return alert("El carrito está vacío.");
  const totalCompra = carrito.reduce((acc, p) => acc + p.precio, 0);
  try {
    const respuesta = await fetch("api/guardar_pedido.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ carrito: carrito, total: totalCompra }),
    });
    const resultado = await respuesta.json();
    if (resultado.success) {
      alert("✅ ¡Pedido realizado con éxito!");
      carrito = [];
      actualizarContadorCarrito();
      cerrarCarrito();
      cargarVista("inicio");
    } else {
      alert("❌ Error: " + resultado.message);
      if (resultado.message.includes("sesión")) cargarVista("login");
    }
  } catch (error) {
    console.error("Error crítico:", error);
  }
}

// --- AGENDA VETERINARIA (PANEL) ---
async function cargarCitasAsignadas() {
  const listaCitas = document.getElementById("lista-citas-vete");
  if (!listaCitas) return;
  try {
    const res = await fetch("api/get_citas_vete.php", {
      credentials: "include",
    });
    const json = await res.json();
    if (json.success) renderizarCitasPanel(json.data);
  } catch (e) {
    console.error("Error citas vete:", e);
  }
}

function renderizarCitasPanel(datos) {
  const listaCitas = document.getElementById("lista-citas-vete");
  if (!listaCitas) return;
  if (datos.length === 0) {
    listaCitas.innerHTML = `<p style="text-align:center; padding:20px; opacity:0.5;">No hay citas pendientes.</p>`;
    return;
  }
  let html = "";
  datos.forEach((c) => {
    const d = new Date(c.fecha);
    const dia = d.getDate();
    const mes = d.toLocaleString("es-ES", { month: "short" }).replace(".", "");
    html += `
      <div class="cita-card-nueva" id="cita-${c.id_cita}">
        <div class="cita-tiempo-box">
          <span style="display:block; font-weight:bold; color:#2e7d32;">${dia} ${mes}</span>
          <span style="font-size:0.9rem; color:#666;">🕒 ${c.hora.substring(0, 5)}</span>
        </div>
        <div class="cita-cuerpo">
          <p style="margin:0; font-weight:bold;">${c.mascota} <small>(${c.especie})</small></p>
          <small style="color:#777;">👤 Dueño: ${c.cliente}</small>
        </div>
        <div style="display:flex; gap:10px; align-items:center; margin-left: auto;">
          <button onclick="verHistorial(${c.id_mascota})" title="Ver historial previo" style="border:none; background:#fff9c4; color:#fbc02d; padding:8px; border-radius:50%; cursor:pointer;">🔍</button>
          <button onclick="prepararAtencion(${c.id_mascota}, '${c.mascota}', ${c.id_cita})" title="Atender paciente" style="border:none; background:#e3f2fd; color:#1565c0; padding:8px; border-radius:50%; cursor:pointer;">📝</button>
          <button onclick="cambiarEstadoCita(${c.id_cita}, 'completada')" title="Finalizar cita" style="border:none; background:#e8f5e9; color:#2e7d32; padding:8px; border-radius:50%; cursor:pointer;">✓</button>
        </div>
      </div>`;
  });
  listaCitas.innerHTML = html;
}

// --- RESERVA DE CITAS (CLIENTE) ---
async function guardarCitaBD() {
  const ids = [
    "id_mascota",
    "id_veterinario",
    "fecha-cita",
    "hora-cita",
    "motivo-cita",
  ];
  const vals = ids.map((id) => document.getElementById(id).value);
  if (vals.slice(0, 4).some((v) => !v)) {
    alert("Por favor, rellena todos los campos obligatorios.");
    return;
  }
  const datosCita = new FormData();
  datosCita.append("id_mascota", vals[0]);
  datosCita.append("id_veterinario", vals[1]);
  datosCita.append("fecha", vals[2]);
  datosCita.append("hora", vals[3]);
  datosCita.append("motivo", vals[4]);
  try {
    const respuesta = await fetch("api/guardar_cita.php", {
      method: "POST",
      body: datosCita,
      credentials: "include",
    });
    const resultado = await respuesta.json();
    if (resultado.success) {
      alert("¡Cita reservada con éxito!");
      cargarVista("inicio");
    } else {
      alert("Error: " + resultado.message);
    }
  } catch (e) {
    console.error("Error reserva:", e);
  }
}

// --- BUSQUEDA ---
function ejecutarBusqueda() {
  const input = document.getElementById("input-busqueda");
  if (!input) return;
  const busqueda = input.value.toLowerCase().trim();
  const mapa = {
    comida: "alimentacion",
    pienso: "alimentacion",
    cama: "descanso",
    descanso: "descanso",
    juguete: "juguetes",
    champu: "higiene",
    higiene: "higiene",
  };
  for (let clave in mapa) {
    if (busqueda.includes(clave)) {
      cargarVista(mapa[clave]);
      return;
    }
  }
  alert(
    "No encontramos esa categoría. Prueba con: comida, descanso, juguetes o higiene.",
  );
}

function gestionarInterfazCitas() {
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;
  const btn = document.getElementById("btn-confirmar-cita");
  const botonesSesion = document.getElementById("contenedor-botones-sesion");
  const aviso = document.getElementById("aviso-logueado");
  if (botonesSesion)
    botonesSesion.style.display = estaLogueado ? "none" : "flex";
  if (aviso) aviso.style.display = estaLogueado ? "block" : "none";
  if (btn) {
    btn.disabled = !estaLogueado;
    btn.style.opacity = estaLogueado ? "1" : "0.5";
  }
}

// --- RESTRICCIONES CITA (DOMINGOS) ---
function activarRestriccionesCita() {
  const inputFecha = document.getElementById("fecha-cita");
  const selectorHora = document.getElementById("hora-cita");
  if (!inputFecha || !selectorHora) return;
  inputFecha.min = new Date().toISOString().split("T")[0];
  inputFecha.addEventListener("change", function () {
    const seleccion = new Date(this.value);
    const diaSemana = seleccion.getUTCDay();
    if (diaSemana === 0) {
      alert("La clínica cierra los domingos. Por favor, elige otro día.");
      this.value = "";
      selectorHora.innerHTML = '<option value="">Día no válido</option>';
      return;
    }
    generarHorariosDinamicos(diaSemana);
  });
}

function generarHorariosDinamicos(dia) {
  const selectorHora = document.getElementById("hora-cita");
  selectorHora.innerHTML =
    '<option value="" disabled selected>Selecciona hora</option>';
  let inicio = dia >= 1 && dia <= 5 ? 9.5 : 10;
  let fin = dia >= 1 && dia <= 5 ? 20.5 : 14;
  for (let h = inicio; h < fin; h += 0.5) {
    let horas = Math.floor(h);
    let minutos = h % 1 === 0 ? "00" : "30";
    let horaFinal = `${horas.toString().padStart(2, "0")}:${minutos}`;
    let opcion = document.createElement("option");
    opcion.value = horaFinal;
    opcion.textContent = horaFinal;
    selectorHora.appendChild(opcion);
  }
}

// --- MASCOTAS ---
async function cargarMascotasUsuario() {
  const select = document.getElementById("id_mascota");
  if (!select) return;
  try {
    const res = await fetch("api/get_mascotas_cliente.php", {
      credentials: "include",
    });
    const json = await res.json();
    select.innerHTML =
      '<option selected disabled value="">Selecciona tu mascota</option>';
    if (json.success && json.data.length > 0) {
      json.data.forEach(
        (m) =>
          (select.innerHTML += `<option value="${m.id_mascota}">${m.nombre} (${m.especie})</option>`),
      );
    } else {
      select.innerHTML +=
        '<option value="">⚠️ Registra una mascota primero</option>';
    }
  } catch (e) {
    console.error(e);
  }
}

// --- MODALES ---
function abrirModalMascota() {
  document.getElementById("modal-nueva-mascota").style.display = "flex";
}
function cerrarModalMascota() {
  document.getElementById("modal-nueva-mascota").style.display = "none";
}
function abrirModalTelefono() {
  document.getElementById("modal-telefono").style.display = "flex";
}
function cerrarModalTelefono() {
  document.getElementById("modal-telefono").style.display = "none";
}

function inicializarHamburguesa() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) toggle.onclick = () => menu.classList.toggle("active");
}

// --- LISTENERS GENERALES ---
document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    const vista = link.getAttribute("data-vista");
    if (vista) {
      e.preventDefault();
      cargarVista(vista);
    }
  }
  if (e.target.closest(".cart-icon")) abrirCarrito();
  if (e.target.id === "close-cart" || e.target.id === "cart-overlay")
    cerrarCarrito();
  if (e.target.id === "btn-confirmar-cita") guardarCitaBD();
  if (
    e.target.innerText === "Llamar ahora" &&
    window.location.hash === "#servicios"
  )
    abrirModalTelefono();
});

document.addEventListener("submit", async (e) => {
  // REGISTRO MASCOTA
  if (e.target.id === "form-nueva-mascota") {
    e.preventDefault();
    const datos = new FormData();
    datos.append("nombre", document.getElementById("reg-nombre").value);
    datos.append("especie", document.getElementById("reg-especie").value);
    datos.append("raza", document.getElementById("reg-raza").value);
    datos.append("edad", document.getElementById("reg-edad").value);
    try {
      const res = await fetch("api/registrar_mascota_rapido.php", {
        method: "POST",
        body: datos,
        credentials: "include",
      });
      const json = await res.json();
      if (json.success) {
        alert("✅ Mascota registrada");
        cerrarModalMascota();
        cargarMascotasUsuario();
      }
    } catch (e) {
      console.error(e);
    }
  }

  // CONTACTO
  if (e.target.id === "form-contacto") {
    e.preventDefault();
    const datos = {
      nombre: document.getElementById("c-nombre").value,
      email: document.getElementById("c-email").value,
      asunto: document.getElementById("c-asunto").value,
      mensaje: document.getElementById("c-mensaje").value,
      destino: document.getElementById("c-destino").value,
    };
    try {
      const respuesta = await fetch("api/guardar_contacto.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json();
      if (resultado.exito) {
        const mensajeExito = document.getElementById("mensaje-exito");
        if (mensajeExito) {
          mensajeExito.style.display = "block";
          mensajeExito.innerHTML =
            "✅ ¡Mensaje enviado! Te responderemos lo antes posible.";
          e.target.reset();
          setTimeout(() => {
            mensajeExito.style.display = "none";
          }, 5000);
        }
      }
    } catch (error) {
      console.error("Error contacto:", error);
    }
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "fecha-cita")
    document.getElementById("resumen-fecha").textContent = e.target.value;
  if (e.target.id === "hora-cita")
    document.getElementById("resumen-hora").textContent = e.target.value;
});

document.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && document.activeElement.id === "input-busqueda")
    ejecutarBusqueda();
});

// --- BUZÓN CONTACTO ---
async function cargarConsultasContacto() {
  const contenedor = document.getElementById("lista-consultas");
  if (!contenedor) return;
  try {
    const res = await fetch("api/get_contactos.php");
    const consultas = await res.json();
    if (consultas.length === 0) {
      contenedor.innerHTML = `<p style="text-align:center; padding:20px; opacity:0.5;">📭 No hay consultas pendientes.</p>`;
      return;
    }
    let html = "";
    consultas.forEach((c) => {
      const fechaC = new Date(c.fecha).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
      html += `
        <div class="consulta-card" style="background: white; border-radius: 10px; padding: 20px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border-left: 5px solid #07831b;">
          <div style="display: flex; justify-content: space-between;">
            <h4 style="margin: 0;">${c.asunto}</h4>
            <small>${fechaC}</small>
          </div>
          <p>${c.mensaje}</p>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid #eee; padding-top: 10px;">
            <span style="font-size: 0.85rem;">👤 <strong>${c.nombre}</strong> (${c.email})</span>
            <a href="mailto:${c.email}?subject=RE: ${c.asunto}" class="btn-responder" style="background: #07831b; color: white; padding: 5px 12px; border-radius: 5px; text-decoration: none; font-size: 0.8rem;">Responder</a>
            <button onclick="eliminarMensaje(${c.id_contacto})" 
                        style="background: #dc3545; color: white; padding: 5px 12px; border-radius: 5px; border: none; font-size: 0.8rem; cursor: pointer;">
                    Borrar
                </button>
          </div>
        </div>`;
    });
    contenedor.innerHTML = html;
  } catch (e) {
    console.error(e);
  }
}

// --- HISTORIAL CLÍNICO FUNCIONES ---
function prepararAtencion(idMascota, nombreMascota, idCita) {
  const inputMascota = document.getElementById("hist-id-mascota");
  const inputCita = document.getElementById("hist-id-cita");
  const divForm = document.getElementById("formulario-atencion");

  if (inputMascota && inputCita && divForm) {
    inputMascota.value = idMascota;
    inputCita.value = idCita;
    divForm.style.display = "block";

    console.log("Atendiendo Cita:", idCita, "Mascota:", idMascota);
    document.getElementById("hist-descripcion").focus();
  }
}
function cancelarAtencion() {
  document.getElementById("formulario-atencion").style.display = "none";
  document.getElementById("form-historial").reset();
}

async function verHistorial(idMascota) {
  const contenedor = document.getElementById("historial-previo");
  const lista = document.getElementById("contenido-historial-mascota");
  contenedor.style.display = "block";
  lista.innerHTML = "<p>Cargando registros anteriores...</p>";
  try {
    const res = await fetch(
      `api/get_historial_mascota.php?id_mascota=${idMascota}`,
    );
    const datos = await res.json();
    if (datos.success && datos.data.length > 0) {
      let html = '<div style="max-height: 300px; overflow-y: auto;">';
      datos.data.forEach((h) => {
        html += `
          <div style="border-bottom: 1px solid #ddd; padding: 10px 0;">
            <small>📅 ${h.fecha} | 👨‍⚕️ Dr. ${h.veterinario}</small>
            <p><strong>${h.descripcion}</strong></p>
            <p><em>"${h.observaciones}"</em></p>
          </div>`;
      });
      html += "</div>";
      lista.innerHTML = html;
    } else {
      lista.innerHTML = "<p>No hay registros previos.</p>";
    }
  } catch (e) {
    lista.innerHTML = "<p>Error al cargar historial.</p>";
  }
}

function cerrarHistorial() {
  document.getElementById("historial-previo").style.display = "none";
}

function cambiarEstadoCita(idCita, nuevoEstado) {
  fetch("api/update_estado_cita.php", {
    method: "POST",
    body: JSON.stringify({ id_cita: idCita, estado: nuevoEstado }),
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((json) => {
      if (json.success) {
        alert("Cita actualizada");
        cargarCitasAsignadas();
      }
    })
    .catch((err) => console.error("Error al cambiar estado de cita:", err));
}
function inicializarFormularioHistorial() {
  const form = document.getElementById("form-historial");
  if (!form) return;

  form.onsubmit = async (e) => {
    e.preventDefault();

    const idMascotaVal = document.getElementById("hist-id-mascota").value;

    if (!idMascotaVal || idMascotaVal === "undefined") {
      alert(
        "Error: No se ha detectado el ID de la mascota. Cierra el formulario y vuelve a abrirlo.",
      );
      return;
    }

    const datos = {
      id_mascota: parseInt(idMascotaVal),
      id_cita: parseInt(document.getElementById("hist-id-cita").value),
      descripcion: document.getElementById("hist-descripcion").value,
      observaciones: document.getElementById("hist-observaciones").value,
    };

    try {
      const res = await fetch("api/guardar_historial.php", {
        method: "POST",
        body: JSON.stringify(datos),
        headers: { "Content-Type": "application/json" },
      });

      const json = await res.json();
      if (json.success) {
        alert("✅ Historial guardado correctamente");
        form.reset();
        document.getElementById("formulario-atencion").style.display = "none";
      } else {
        alert("❌ Error: " + (json.message || "No se pudo guardar"));
      }
    } catch (err) {
      console.error("Error crítico:", err);
      alert("Error de conexión. Revisa la consola.");
    }
  };
}
async function eliminarMensajeAdmin(id) {
  // 1. Pedimos confirmación
  if (
    !confirm(
      "¿Estás seguro de que quieres eliminar este mensaje permanentemente?",
    )
  )
    return;

  try {
    // 2. Llamamos a tu PHP (asegúrate de que la ruta sea correcta)
    const respuesta = await fetch(`api/eliminar_contacto.php?id=${id}`);
    const resultado = await respuesta.json();

    if (resultado.success) {
      alert("✅ Mensaje eliminado con éxito.");
      // 3. Recargamos la tabla para que el mensaje desaparezca visualmente
      cargarMensajesAdmin();
    } else {
      alert("❌ Error: " + (resultado.error || "No se pudo eliminar."));
    }
  } catch (error) {
    console.error("Error en la petición:", error);
    alert("Hubo un fallo al conectar con el servidor.");
  }
}
// --- INICIALIZACIÓN FINAL ---
window.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash.replace("#", "") || "inicio";
  cargarVista(hash);
});
async function cargarMensajesAdmin() {
  const contenedor = document.getElementById("lista-mensajes-admin");
  if (!contenedor) return;

  contenedor.innerHTML = "<p>Cargando mensajes...</p>";

  try {
    const respuesta = await fetch("api/get_mensajes_admin.php");
    const mensajes = await respuesta.json();

    if (mensajes.length === 0) {
      contenedor.innerHTML =
        "<div class='alerta-info'>No hay mensajes en el buzón.</div>";
      return;
    }

    let html = `
            <table class="tabla-admin">
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Cliente</th>
                        <th>Asunto</th>
                        <th>Mensaje</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>`;

    mensajes.forEach((m) => {
      html += `
                <tr>
                    <td>${m.fecha}</td>
                    <td><strong>${m.nombre}</strong><br><small>${m.email}</small></td>
                    <td>${m.asunto}</td>
                    <td>${m.mensaje}</td>
                    <td>
                        <button onclick="eliminarMensaje(${m.id_contacto})" class="btn-borrar">🗑️</button>
                    </td>
                </tr>`;
    });

    html += "</tbody></table>";
    contenedor.innerHTML = html;
  } catch (error) {
    console.error("Error cargando mensajes:", error);
    contenedor.innerHTML = "<p>Error al cargar el buzón.</p>";
  }
}

// Función para borrar
async function eliminarMensaje(id) {
  if (!confirm("¿Estás segura de que quieres eliminar este mensaje?")) {
    return;
  }

  try {
    // 1. Usamos la ruta correcta. Si el archivo no está en la carpeta api, quita "api/"
    const respuesta = await fetch(`api/borrar_mensaje.php?id=${id}`);

    // Si la respuesta no es un JSON válido, esto dará el error del token '<'
    const resultado = await respuesta.json();

    if (resultado.exito) {
      alert("✅ Mensaje borrado con éxito.");

      // 2. IMPORTANTE: Recargamos la lista adecuada según quién esté logueado
      if (typeof cargarConsultasContacto === "function") {
        cargarConsultasContacto(); // Para el veterinario
      }
      if (typeof cargarMensajesAdmin === "function") {
        cargarMensajesAdmin(); // Para la administración
      }
    } else {
      alert("Error al eliminar: " + resultado.error);
    }
  } catch (error) {
    console.error("Error crítico borrando:", error);
    alert("Hubo un error de comunicación con el servidor.");
  }
}
function verSeccionAdmin(seccion) {
  document
    .querySelectorAll(".admin-tab")
    .forEach((tab) => (tab.style.display = "none"));

  const pestaña = document.getElementById(`admin-${seccion}`);
  if (pestaña) pestaña.style.display = "block";

  if (seccion === "mensajes") {
    cargarMensajesAdmin();
  }
}
function mostrarSubSeccion(id) {
  // 1. Ocultamos todas las secciones de contenido
  const secciones = document.querySelectorAll(".sub-seccion-contenido");
  secciones.forEach((sec) => (sec.style.display = "none"));

  // 2. Quitamos la clase 'active' de todos los botones
  const botones = document.querySelectorAll(".tab-btn");
  botones.forEach((btn) => btn.classList.remove("active"));

  // 3. Mostramos la sección que queremos

  const seccionAMostrar = document.getElementById("sub-" + id);
  if (seccionAMostrar) {
    seccionAMostrar.style.display = "block";
  }

  // 4. Buscamos el botón que se ha pulsado para ponerlo en rojo
  // Buscamos el botón que tenga el onclick con ese ID
  const botonActivo = document.querySelector(`.tab-btn[onclick*="${id}"]`);
  if (botonActivo) {
    botonActivo.classList.add("active");
  }
}
async function cargarMensajesAdmin() {
  const contenedor = document.getElementById("lista-mensajes-admin");
  if (!contenedor) return;

  try {
    const respuesta = await fetch("api/get_mensajes_admin.php");
    const mensajes = await respuesta.json();

    if (mensajes.error) {
      contenedor.innerHTML = `<p style="color:red">Error: ${mensajes.error}</p>`;
      return;
    }

    if (mensajes.length === 0) {
      contenedor.innerHTML = "<p>No hay mensajes nuevos.</p>";
      return;
    }

    let tabla = `
      <table class="tabla-admin" style="width:100%; border-collapse:collapse;">
        <thead style="background:#d32f2f; color:white;">
          <tr>
            <th style="padding:10px;">Fecha</th>
            <th>Nombre</th>
            <th>Asunto</th>
            <th>Mensaje</th>
          </tr>
        </thead>
        <tbody>`;

    mensajes.forEach((m) => {
      tabla += `
        <tr style="border-bottom:1px solid #ddd;">
          <td style="padding:10px;">${m.fecha}</td>
          <td><strong>${m.nombre}</strong><br><small>${m.email}</small></td>
          <td>${m.asunto}</td>
          <td>${m.mensaje}</td>
          <td>
                <button onclick="eliminarMensajeAdmin(${m.id_contacto})" 
                        style="background:#dc3545; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">
                    Eliminar
                </button>
            </td>
        </tr>`;
    });

    tabla += "</tbody></table>";
    contenedor.innerHTML = tabla;
  } catch (e) {
    console.error("Error cargando mensajes:", e);
    contenedor.innerHTML = "<p>Error al conectar con el buzón.</p>";
  }
}
document.addEventListener("submit", async (e) => {
  if (e.target.id === "form-admin-productos") {
    e.preventDefault();
    console.log("Enviando producto a la base de datos...");

    const formulario = e.target;
    const datos = new FormData();

    datos.append("nombre", formulario.nombre.value);
    datos.append("descripcion", formulario.descripcion.value);
    datos.append("precio", formulario.precio.value);
    datos.append("categoria", formulario.categoria.value);
    datos.append("imagen", formulario.imagen.value || "img/pienso pollo.jpg");

    try {
      const respuesta = await fetch("api/guardar_producto.php", {
        method: "POST",
        body: datos,
      });

      const textoRespuesta = await respuesta.text();
      console.log("Respuesta del servidor:", textoRespuesta);

      const resultado = JSON.parse(textoRespuesta);

      if (resultado.success) {
        alert("✅ ¡Producto guardado! Ya lo tienes en la tienda.");
        formulario.reset();
      } else {
        alert("❌ Error: " + resultado.message);
      }
    } catch (error) {
      console.error("Fallo crítico:", error);
      alert("Error al conectar. Mira la consola (F12).");
    }
  }
});
document.addEventListener("submit", async (e) => {
  if (e.target.id === "form-admin-vete") {
    e.preventDefault();
    const f = e.target;
    const datos = new FormData(f);

    try {
      const resp = await fetch("api/guardar_veterinario.php", {
        method: "POST",
        body: datos,
      });
      const res = await resp.json();
      if (res.success) {
        alert(
          "✅ ¡Éxito! El veterinario ha sido dado de alta en el sistema y en la web.",
        );
        f.reset();
      } else {
        alert("❌ Error: " + res.message);
      }
    } catch (err) {
      alert("Hubo un problema con la conexión al servidor.");
    }
  }
});
// EXPORTACIONES GLOBALES
window.abrirModalMascota = abrirModalMascota;
window.cerrarModalMascota = cerrarModalMascota;
window.abrirModalTelefono = abrirModalTelefono;
window.cerrarModalTelefono = cerrarModalTelefono;
window.añadirAlCarrito = añadirAlCarrito;
window.eliminarDelCarrito = eliminarDelCarrito;
window.finalizarCompra = finalizarCompra;
window.cambiarEstadoCita = cambiarEstadoCita;
window.verHistorial = verHistorial;
window.cerrarHistorial = cerrarHistorial;
window.prepararAtencion = prepararAtencion;
window.cancelarAtencion = cancelarAtencion;
window.mostrarSeccionVete = mostrarSeccionVete;
