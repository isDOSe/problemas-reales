/*
 * CATÁLOGO DE PROBLEMAS REALES
 * -----------------------------------------------------------------------------
 * Este es el ÚNICO archivo que necesitas tocar para agregar o editar productos.
 *
 * Para agregar uno nuevo:
 *   1. Copia un bloque { ... } completo y pégalo antes del cierre "];".
 *   2. Cambia el "id" (sin espacios, en minúsculas y con guiones), el "sku" y el resto.
 *   3. Guarda la imagen en: public/assets/img/productos/<id>.webp (cuadrada, 900×900).
 *   4. Listo. Aparece en portada, filtros, búsqueda, página propia y carrito.
 *
 * Campos:
 *   id            → identificador único en la URL (/producto/?id=...)
 *   nombre        → título del problema
 *   gancho        → frase corta que se ve en la tarjeta
 *   descripcion   → texto de la ficha (2–3 frases)
 *   categoria     → texto libre; se crea el filtro solo
 *   precio        → precio actual en USD (número, sin símbolo)
 *   precioAntes   → precio "tachado" en USD; usa null si no hay descuento
 *   stock         → unidades disponibles (entero)
 *   sku           → código de referencia
 *   etiqueta      → "Más vendido", "Últimas unidades", etc. (opcional, una sola)
 *   nivel         → nivel de preocupación de 1 a 5 (para la ficha)
 *   incluye       → lista de lo que viene en la caja
 *   imagen        → ruta dentro de public/
 *   alt           → descripción de la imagen para accesibilidad
 */
window.PROBLEMAS_REALES_TIENDA = {
  nombre: "Problemas Reales",
  moneda: "USD",
  locale: "en-US",
  cupones: {
    TERAPIA: {
      descuento: 0.1,
      mensaje: "10% menos. La terapia de verdad se cobra aparte."
    }
  }
};

window.PROBLEMAS_REALES_PRODUCTOS = [
  {
    id: "mensaje-sin-responder",
    nombre: "Mensaje sin responder",
    gancho: "Lo leíste a las 8:03. Son las 11:47.",
    descripcion:
      "El clásico que empieza con un “hola” y termina con tres borradores, un audio de cuatro minutos que nunca envías y una revisión completa de tus decisiones desde el colegio. Incluye justificante moral para responder mañana.",
    categoria: "Social",
    precio: 1.29,
    precioAntes: 5.5,
    stock: 4,
    sku: "PR-001",
    etiqueta: "Más vendido",
    nivel: 4,
    incluye: [
      "Visto a las 8:03",
      "Tres borradores descartados",
      "Justificación para no responder hoy"
    ],
    imagen: "assets/img/productos/mensaje-sin-responder.webp",
    alt: "Teléfono inteligente sobre una mesa con una burbuja de chat vacía flotando y una taza de café al lado."
  },
  {
    id: "reunion",
    nombre: "El “¿y tú qué tal?” en la reunión",
    gancho: "Dijiste “bien, bien”. Nadie te creyó. Tú tampoco.",
    descripcion:
      "Tu turno duró ocho segundos y luego te quedaste pensando si sonaste raro. Viene con repetición mental en bucle hasta la medianoche y una disculpa que jamás vas a enviar.",
    categoria: "Oficina",
    precio: 1.49,
    precioAntes: 6.0,
    stock: 9,
    sku: "PR-002",
    etiqueta: "Recién llegado",
    nivel: 3,
    incluye: [
      "Ocho segundos de silencio incómodo",
      "Repetición mental en bucle",
      "Un “jaja, sí” de emergencia"
    ],
    imagen: "assets/img/productos/reunion.webp",
    alt: "Silla vacía frente a una mesa de reuniones con una taza de café humeante sobre fondo azul."
  },
  {
    id: "domingo-6pm",
    nombre: "Domingo a las 6 p. m.",
    gancho: "El lunes ya te está respirando en la nuca.",
    descripcion:
      "Ese malestar difuso que llega justo cuando todavía es fin de semana. No es el trabajo: es la idea del trabajo. Se entrega con una lista mental de pendientes que no piensas escribir.",
    categoria: "Tiempo",
    precio: 1.79,
    precioAntes: 7.99,
    stock: 3,
    sku: "PR-003",
    etiqueta: "Últimas unidades",
    nivel: 5,
    incluye: [
      "Cuenta regresiva invisible",
      "Cinco pendientes que recordarás a las 2 a. m.",
      "Sensación de domingo perpetuo"
    ],
    imagen: "assets/img/productos/domingo-6pm.webp",
    alt: "Sala en penumbra con un sofá y un reloj de pared marcando las seis, iluminada por luz dorada."
  },
  {
    id: "olvidar-habitacion",
    nombre: "Olvidar por qué entraste a la habitación",
    gancho: "Abriste la puerta con una misión. Ya no sabes cuál.",
    descripcion:
      "Caminaste decidido hacia un objetivo y al cruzar el umbral tu cerebro hizo “reiniciar”. Esta unidad viene con versión mejorada: ahora tampoco recuerdas qué ibas a buscar en el refrigerador.",
    categoria: "Tiempo",
    precio: 0.59,
    precioAntes: 2.5,
    stock: 12,
    sku: "PR-004",
    etiqueta: null,
    nivel: 2,
    incluye: [
      "Once segundos mirando la pared",
      "Tres vueltas por la casa",
      "Sospecha de que era el cargador"
    ],
    imagen: "assets/img/productos/olvidar-habitacion.webp",
    alt: "Pasillo con una puerta entreabierta y un cargador olvidado en la alfombra."
  },
  {
    id: "grupo-whatsapp",
    nombre: "El grupo de WhatsApp en silencio",
    gancho: "Doce personas, tres “jaja”, cero conclusiones.",
    descripcion:
      "Propusiste plan, nadie contestó, y ahora el grupo está más muerto que tu batería a las 4 p. m. Incluye la duda existencial de si escribir de nuevo o dejar que el chat se extinga con dignidad.",
    categoria: "Digital",
    precio: 0.89,
    precioAntes: 3.8,
    stock: 7,
    sku: "PR-005",
    etiqueta: null,
    nivel: 3,
    incluye: [
      "Dos mensajes dejados en visto",
      "Un “¿entonces?” que nadie responderá",
      "La tentación de abandonar el grupo"
    ],
    imagen: "assets/img/productos/grupo-whatsapp.webp",
    alt: "Vista desde arriba de varios teléfonos sobre una mesa con burbujas de chat vacías."
  },
  {
    id: "reenviar-error",
    nombre: "Reenviar y darte cuenta en 0.4 segundos",
    gancho: "El error de dedo que se convirtió en espectáculo.",
    descripcion:
      "Lo enviaste. Lo viste. Intentaste “deshacer” con la velocidad de un reflejo y ya era tarde. Esta edición incluye la captura que alguien ya tomó y el silencio posterior.",
    categoria: "Digital",
    precio: 1.19,
    precioAntes: 4.9,
    stock: 5,
    sku: "PR-006",
    etiqueta: null,
    nivel: 4,
    incluye: [
      "Mensaje enviado al chat equivocado",
      "Captura de pantalla ajena",
      "Tres minutos de negación"
    ],
    imagen: "assets/img/productos/reenviar-error.webp",
    alt: "Mano apartándose de un teléfono del que salen burbujas de notificación rojas."
  },
  {
    id: "microsueno",
    nombre: "El microsueño que te cambia el día",
    gancho: "Cabeceaste tres segundos y despertaste en otro universo.",
    descripcion:
      "Estabas perfectamente despierto hasta que, sin aviso, la gravedad te pidió una reunión privada. Viene con el sobresalto, la mirada al techo y la frase “no me estaba durmiendo”.",
    categoria: "Cuerpo",
    precio: 0.79,
    precioAntes: 3.2,
    stock: 8,
    sku: "PR-007",
    etiqueta: null,
    nivel: 2,
    incluye: [
      "Tres segundos de viaje astral",
      "Sobresalto nivel alarma de incendio",
      "Negación certificada"
    ],
    imagen: "assets/img/productos/microsueno.webp",
    alt: "Escritorio de oficina con una silla inclinada hacia atrás y papeles desordenados bajo luz azul."
  },
  {
    id: "tu-tambien",
    nombre: "Decir “tú también” cuando te desean buen día",
    gancho: "“Que tengas buen día”. “Tú también”. Silencio.",
    descripcion:
      "La respuesta estaba lista en tu cabeza, pero salió por la puerta equivocada. El otro siguió caminando como si nada; tú llevas cinco años recordándolo antes de dormir.",
    categoria: "Social",
    precio: 1.39,
    precioAntes: 5.8,
    stock: 6,
    sku: "PR-008",
    etiqueta: "Clásico",
    nivel: 3,
    incluye: [
      "Intercambio verbal fallido",
      "Ocho pasos de caminata incómoda",
      "Recuerdo aleatorio durante los próximos cinco años"
    ],
    imagen: "assets/img/productos/tu-tambien.webp",
    alt: "Dos tazas de café para llevar en la barra de una cafetería con una mano saludando desde el borde."
  },
  {
    id: "llamada-entrante",
    nombre: "La llamada entrante que no pediste",
    gancho: "Suena el teléfono. Es alguien. Tienes que hablar.",
    descripcion:
      "Número desconocido, tono formal y cero guion. Incluye el “¿sí? ¿aló?” en tres octavas distintas y la búsqueda frenética de un lugar silencioso donde fingir que tienes señal.",
    categoria: "Social",
    precio: 0.69,
    precioAntes: 2.99,
    stock: 10,
    sku: "PR-009",
    etiqueta: null,
    nivel: 3,
    incluye: [
      "Tonillo de voz inventado",
      "Caminata en círculos buscando señal",
      "Cierre abrupto: “bueno, chau, gracias”"
    ],
    imagen: "assets/img/productos/llamada-entrante.webp",
    alt: "Teléfono fijo retro vibrando sobre una mesa de madera junto a unas llaves."
  },
  {
    id: "cajero-algo-mas",
    nombre: "El cajero: “¿algo más?” y tú: “sí”",
    gancho: "No necesitabas nada. Pero dijiste que sí por reflejo.",
    descripcion:
      "Un clásico del pavlovismo cotidiano. Ahora llevas un artículo que no querías, pagaste de más y tendrás que decidir si lo devuelves o lo guardas en el cajón de las decisiones cuestionables.",
    categoria: "Dinero",
    precio: 0.99,
    precioAntes: 4.2,
    stock: 11,
    sku: "PR-010",
    etiqueta: null,
    nivel: 2,
    incluye: [
      "Un “sí” automático",
      "Artículo innecesario sorpresa",
      "Cajón de compras impulsivas"
    ],
    imagen: "assets/img/productos/cajero-algo-mas.webp",
    alt: "Cinta de caja registradora con un pequeño artículo de impulso y un recibo largo."
  },
  {
    id: "que-comemos",
    nombre: "“¿Qué comemos?” durante 40 minutos",
    gancho: "Nadie quiere decidir. Todos rechazan las propuestas.",
    descripcion:
      "La conversación más democrática y agotadora del día. Incluye cinco opciones descartadas, un “lo que tú quieras” y la pizza que pedirán al final de todas formas.",
    categoria: "Casa",
    precio: 1.09,
    precioAntes: 4.5,
    stock: 6,
    sku: "PR-011",
    etiqueta: null,
    nivel: 3,
    incluye: [
      "Cuatro propuestas rechazadas",
      "Un “me da igual” poco creíble",
      "La pizza de emergencia que era inevitable"
    ],
    imagen: "assets/img/productos/que-comemos.webp",
    alt: "Mesa de centro con menús arrugados, un teléfono y una caja de pizza entreabierta."
  },
  {
    id: "foto-mala",
    nombre: "La foto en la que sales mal",
    gancho: "Trescientas fotos. En todas parpadeaste.",
    descripcion:
      "La cámara capturó el instante exacto en que ibas a estornudar. Esa foto ya está en el grupo familiar y nadie la va a borrar. Incluye zoom involuntario en tu cara durante reuniones.",
    categoria: "Social",
    precio: 1.59,
    precioAntes: 6.5,
    stock: 2,
    sku: "PR-012",
    etiqueta: "Edición limitada",
    nivel: 4,
    incluye: [
      "El instante exacto del parpadeo",
      "Reenvío por el grupo familiar",
      "Derecho a quejarte cada vez que la veas"
    ],
    imagen: "assets/img/productos/foto-mala.webp",
    alt: "Fotos instantáneas esparcidas sobre una mesa, una borrosa por el flash, junto a una cámara."
  }
];
