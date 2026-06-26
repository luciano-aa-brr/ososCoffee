/* ==========================================================================
   1. BASE DE DATOS DE PRODUCTOS (ARREGLO DE OBJETOS)
   ========================================================================== */
const productos = [
  {
    id: 1,
    nombre: "Café Latte",
    precio: 2800,
    categoria: "Cafetería",
    descripcion: "Café espresso balanceado con leche vaporizada artesanal y una fina capa de espuma.",
    imagen: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=500"
  },
  {
    id: 2,
    nombre: "Espresso Doble",
    precio: 2200,
    categoria: "Cafetería",
    descripcion: "Extracción intensa de granos seleccionados con una crema densa y avellanada.",
    imagen: "https://images.unsplash.com/photo-1510972527409-cef183135726?q=80&w=500"
  },
  {
    id: 3,
    nombre: "Crumbl Cookie Oreo",
    precio: 2500,
    categoria: "Cookies & Repostería",
    descripcion: "Galleta estilo americana extra grande horneada, rellena de trozos y crema de Oreo.",
    imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=500"
  },
  {
    id: 4,
    nombre: "Red Velvet Cookie",
    precio: 2500,
    categoria: "Cookies & Repostería",
    descripcion: "Suave textura Red Velvet con generosos trozos incrustados de chocolate blanco.",
    imagen: "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?q=80&w=500"
  },
  {
    id: 5,
    nombre: "Sándwich de la Casa",
    precio: 4500,
    categoria: "Sándwiches",
    descripcion: "Pan artesanal perfectamente tostado, jamón, queso derretido caliente, tomate fresco y aderezo.",
    imagen: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=500"
  }
];

/* ==========================================================================
   2. ESTADO INTERNO DE LA APLICACIÓN (CARRITO)
   ========================================================================== */
let carrito = [];

/* ==========================================================================
   3. DISPARADOR AL CARGAR LA PÁGINA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderizarMenu();
});

/* ==========================================================================
   4. FUNCIÓN GENERADORA DEL MENÚ MINIMALISTA POR SECCIONES
   ========================================================================== */
function renderizarMenu() {
  const contenedor = document.getElementById("contenedor-menu");
  const contenedorCategoriasNav = document.getElementById("lista-categorias-nav");
  
  // Limpiamos los contenedores por precaución antes de inyectar
  contenedor.innerHTML = ""; 
  contenedorCategoriasNav.innerHTML = "";

  // Filtramos categorías únicas del arreglo usando Set
  const categorias = [...new Set(productos.map(p => p.categoria))];

  categorias.forEach(cat => {
    // Generamos un identificador único limpio para enlazar las anclas
    const idSeccion = `sec-${cat.replace(/\s+/g, '')}`;

    // A. CREAR BOTÓN DE LA BARRA HORIZONTAL SUPERIOR
    const botonCat = document.createElement("a");
    botonCat.href = `#${idSeccion}`;
    botonCat.className = "btn-category-tab";
    botonCat.innerText = cat;
    contenedorCategoriasNav.appendChild(botonCat);

    // B. CREAR BLOQUE DE SECCIÓN EN EL MENÚ
    const seccionHtml = document.createElement("div");
    seccionHtml.id = idSeccion;
    seccionHtml.className = "pt-4 mb-3"; // padding top evita que el navbar pegajoso tape los títulos
    seccionHtml.innerHTML = `
      <h3 class="fs-6 text-uppercase fw-bold text-muted mb-2 tracking-wider mt-3">${cat}</h3>
      <div class="d-flex flex-column" id="lista-prod-${idSeccion}">
        </div>
    `;
    contenedor.appendChild(seccionHtml);

    // C. FILTRAR E INYECTAR LAS TARJETAS COMPACTAS
    const contenedorFila = document.getElementById(`lista-prod-${idSeccion}`);
    const productosFiltrados = productos.filter(p => p.categoria === cat);

    productosFiltrados.forEach(prod => {
      const itemHtml = document.createElement("div");
      itemHtml.className = "card-product-horizontal d-flex align-items-center justify-content-between";
      itemHtml.innerHTML = `
        <div class="me-3 flex-grow-1">
          <h6 class="mb-1 fw-bold text-dark" style="font-size: 0.95rem;">${prod.nombre}</h6>
          <p class="text-muted small mb-2 text-truncate-2" style="font-size: 0.8rem; max-width: 420px;">
            ${prod.descripcion}
          </p>
          <span class="fw-bold" style="color: var(--cafe-medio); font-size: 0.9rem;">
            $${prod.precio.toLocaleString('es-CL')}
          </span>
        </div>
        <div class="text-end d-flex flex-column align-items-center gap-2">
          <img src="${prod.imagen}" class="product-img-horizontal" alt="${prod.nombre}">
          <button class="btn btn-custom btn-sm py-1 px-3 w-100" onclick="agregarAlCarrito(${prod.id})">
            <i class="bi bi-plus"></i> Agregar
          </button>
        </div>
      `;
      contenedorFila.appendChild(itemHtml);
    });
  });
}

/* ==========================================================================
   5. CONTROLADORES LOGICOS DEL CARRITO DE COMPRAS
   ========================================================================== */

function agregarAlCarrito(id) {
  const itemExistente = carrito.find(item => item.id === id);

  if (itemExistente) {
    itemExistente.cantidad++;
  } else {
    const productoOriginal = productos.find(p => p.id === id);
    carrito.push({ ...productoOriginal, cantidad: 1 });
  }

  actualizarInterfazCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
  // A. Sincronizar el contador del globo rojo en el botón flotante
  const contador = document.getElementById("contador-carrito");
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  contador.innerText = totalItems;

  // B. Renderizar la lista interna del modal del carrito
  const listaContenedor = document.getElementById("lista-carrito");
  const totalPrecioContenedor = document.getElementById("total-precio");
  
  if (carrito.length === 0) {
    listaContenedor.innerHTML = '<p class="text-center text-muted py-3">El carrito está vacío.</p>';
    totalPrecioContenedor.innerText = "$0";
    return;
  }

  listaContenedor.innerHTML = "";
  let totalCalculado = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    totalCalculado += subtotal;

    const itemHtml = document.createElement("div");
    itemHtml.className = "d-flex justify-content-between align-items-center border-bottom py-2";
    itemHtml.innerHTML = `
      <div>
        <h6 class="mb-0 fw-bold style='font-size: 0.9rem;'">${item.nombre}</h6>
        <small class="text-muted">${item.cantidad} x $${item.precio.toLocaleString('es-CL')}</small>
      </div>
      <div class="text-end">
        <span class="d-block fw-bold mb-1" style="font-size: 0.9rem;">$${subtotal.toLocaleString('es-CL')}</span>
        <button class="btn btn-sm text-danger p-0" onclick="eliminarDelCarrito(${item.id})">
          <i class="bi bi-trash-fill small"></i> Quitar
        </button>
      </div>
    `;
    listaContenedor.appendChild(itemHtml);
  });

  totalPrecioContenedor.innerText = `$${totalCalculado.toLocaleString('es-CL')}`;
}

/* ==========================================================================
   6. EMPAQUETADO DE TEXTO Y DIRECCIONAMIENTO A LA API DE WHATSAPP
   ========================================================================== */
function enviarWhatsApp() {
  if (carrito.length === 0) {
    alert("¡Tu carrito está vacío! Agrega algunos productos antes de enviar.");
    return;
  }

  // REEMPLAZAR: Ingresa el teléfono comercial del negocio sin espacios ni el símbolo '+'
  const telefonoTienda = "56966888378"; 

  let mensaje = "🐻 *¡Hola Osos Coffee! Me gustaría realizar el siguiente pedido:* \n\n";
  let totalPedido = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    totalPedido += subtotal;
    mensaje += `• *${item.cantidad}x* ${item.nombre} (_$${subtotal.toLocaleString('es-CL')}_)\n`;
  });

  mensaje += `\n💰 *Total a pagar:* $${totalPedido.toLocaleString('es-CL')}`;
  mensaje += "\n\n_Pedido enviado desde el Menú Digital_ 📱☕";

  // Codificamos la cadena de texto para incrustarla de forma segura en la URL
  const mensajeCodificado = encodeURIComponent(mensaje);
  const urlWhatsApp = `https://wa.me/${telefonoTienda}?text=${mensajeCodificado}`;

  // Despachamos la pestaña al chat oficial
  window.open(urlWhatsApp, '_blank');
}