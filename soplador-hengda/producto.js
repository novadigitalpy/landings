/* ====== producto.js: EDITÁ SOLO ESTE ARCHIVO PARA CAMBIAR DE PRODUCTO ====== */
const PRODUCTO = {
  tema: "aurora",               // "aurora" | "dark" | "popular"
  marca: "Nova Digital",
  whatsapp: "595984723961",     // número con código de país, sin + ni espacios
  textoBoton: "Pedir por WhatsApp",
  textoBotonInline: "Quiero el mío por WhatsApp",
  mensajeWsp: "Hola! Quiero pedir el {producto}. ¿Me confirman disponibilidad?",
  moneda: "Gs.",
  nombre: "Soplador de Aire Potente HENGDA 48V",
  modelo: "HENGDA YQ30070",

  /* 1) ATENCIÓN */
  badge: "🔥 Kit completo con 2 baterías",
  titulo: "Dejá de barrer: soplá hojas, polvo y agua en segundos",
  subtitulo: "Soplador inalámbrico HENGDA de 48V con 2 baterías intercambiables, cargador y estuche. Un solo equipo para el patio, el taller, el auto y la parrilla.",
  precio: 250000, precioAntes: 0,
  chips: ["🚚 Envío a todo el país", "💵 Pagás al recibir", "💬 Atención por WhatsApp", "⚡ Stock limitado"],
  banner: "soplador-limpieza.gif",

  /* 2) PROBLEMA */
  problemaTitulo: "¿Te pasa alguna de estas?",
  problema: [
    "Barrés el patio y a los 10 minutos ya está lleno de hojas otra vez.",
    "El polvo del taller se mete en todos lados y la escoba solo lo mueve.",
    "Querés avivar las brasas del asado y terminás abanicando con un cartón.",
    "Secás el auto con trapo y siempre quedan gotas y marcas."
  ],
  problemaCierre: "Con el soplador HENGDA lo resolvés en minutos, con una mano y sin cables.",

  /* 3) SOLUCIÓN */
  solucionTitulo: "Conocé el HENGDA YQ30070",
  solucionTexto: "Un soplador de aire potente, portátil e inalámbrico. Funciona con batería de litio de 48V, y como incluye 2 baterías intercambiables podés cambiar de una a otra y seguir trabajando sin esperar la carga.",

  /* 4) BENEFICIOS (f = número de foto en la lista "fotos") */
  beneficios: [
    {i:"💨", t:"Soplido potente", d:"Avivá las brasas del asado en segundos o sacá hojas y tierra sin esfuerzo.", f:4},
    {i:"💧", t:"Sopla agua y polvo", d:"Secá el auto o la moto y limpiá el polvo del taller y de las herramientas.", f:5},
    {i:"🔋", t:"2 baterías de 48V", d:"Cambiás la batería y seguís trabajando. Sin cables y sin buscar enchufes.", f:6},
    {i:"🔧", t:"Diseño robusto", d:"Cuerpo resistente y gatillo cómodo para trabajar con una sola mano.", f:3},
    {i:"✋", t:"Liviano y portátil", d:"Lo llevás donde lo necesites: patio, vereda, garaje o taller.", f:7}
  ],
  usosTitulo: "Un solo equipo, muchos usos",
  usos: ["🔥 Parrilla y asado", "🚗 Secado de auto", "🏍️ Moto y bicicleta", "🛠️ Polvo del taller", "🍂 Hojas del patio", "🏠 Vereda y entrada", "🚪 Garaje y rincones", "🧰 Herramientas"],

  /* 5) KIT INCLUIDO */
  kitTitulo: "Qué incluye tu kit completo",
  kit: ["1 soplador HENGDA YQ30070", "2 baterías de litio de 48V", "1 cargador de pared", "1 estuche de transporte"],
  kitFoto: 1,

  /* 6) EN ACCIÓN (video + antes y después) */
  accionTitulo: "Mirá cómo limpia",
  accionTexto: "El piso lleno de hojas, y después de pasar el soplador.",
  video: "soplador-limpieza.mp4",
  antesDespues: [8, 9],

  /* 7) COMPARATIVA */
  compTitulo: "Escoba o soplador: la diferencia",
  compCols: ["Escoba / trapo", "Soplador HENGDA"],
  comp: [
    ["Tiempo", "Lento y cansador", "Resuelto en minutos"],
    ["Rincones y parrilla", "Difícil de alcanzar", "El aire llega a todos lados"],
    ["Agua sobre superficies", "Queda mojado", "Se sopla y se va"],
    ["Cables", "—", "Inalámbrico, 48V"],
    ["Baterías", "—", "2 intercambiables"]
  ],

  /* 8) ESPECIFICACIONES */
  specsTitulo: "Ficha técnica",
  specs: [
    ["Marca", "HENGDA"], ["Modelo", "YQ30070"], ["Tensión", "48V"],
    ["Batería", "Litio (Li-ion) intercambiable"], ["Baterías incluidas", "2"],
    ["Cargador", "De pared, incluido"], ["Estuche", "Incluido"],
    ["Usos", "Sopla aire, agua y polvo; limpia hojas"]
  ],

  /* 9) OFERTA */
  ofertaTitulo: "Tu kit completo hoy",
  ofertaTexto: "Soplador + 2 baterías + cargador + estuche",
  ofertaNota: "Pagás al recibir en tu domicilio. Envío a todo el país. Stock limitado.",

  /* 10) CONFIANZA */
  confianzaTitulo: "Comprá con tranquilidad",
  confianza: [
    {i:"💵", t:"Pagás al recibir", d:"Recibís tu pedido y recién ahí pagás."},
    {i:"🚚", t:"Envío a todo el país", d:"Coordinamos la entrega por WhatsApp según tu ciudad."},
    {i:"💬", t:"Te atendemos por WhatsApp", d:"Resolvemos tus dudas antes y después de la compra."},
    {i:"🛡️", t:"Compra protegida", d:"Si llega con algún defecto de fábrica, lo resolvemos."}
  ],

  /* 11) PASOS */
  pasosTitulo: "Pedilo en 3 pasos",
  pasos: [
    {t:"Tocá el botón de pedido", d:"Se abre WhatsApp con tu pedido listo."},
    {t:"Confirmá tus datos", d:"Nombre, ciudad y dirección de entrega."},
    {t:"Recibí y pagá", d:"Te llega a tu puerta y pagás al recibir."}
  ],

  /* 12) OPINIONES REALES (dejar [] hasta tener reales: la sección se oculta sola) */
  testimoniosTitulo: "Lo que dicen quienes ya lo tienen",
  testimonios: [],

  /* 13) FAQ */
  faqTitulo: "Preguntas frecuentes",
  faq: [
    {q:"¿Qué incluye?", a:"El soplador HENGDA YQ30070, 2 baterías de litio de 48V, el cargador de pared y el estuche."},
    {q:"¿Sirve para avivar las brasas del asado?", a:"Sí. El soplido concentrado te ayuda a avivar las brasas de la parrilla en segundos."},
    {q:"¿Sirve para secar el auto o la moto?", a:"Sí, sopla el agua de las superficies. No lo sumerjas ni lo uses bajo la lluvia."},
    {q:"¿Cuánto dura la batería?", a:"Depende del uso. Con 2 baterías podés cambiar de una a otra y seguir trabajando sin esperar la carga."},
    {q:"¿Cómo se carga?", a:"Con el cargador de pared incluido. Es práctico: cargás una batería mientras usás la otra."},
    {q:"¿Es pesado?", a:"Es portátil y se maneja con una sola mano."},
    {q:"¿Cómo pago?", a:"Pagás al recibir el producto en tu domicilio."},
    {q:"¿Llegan a mi ciudad?", a:"Hacemos envíos a todo el país. Escribinos por WhatsApp y coordinamos tu entrega."},
    {q:"¿Tiene garantía?", a:"Sí, te respaldamos ante cualquier defecto de fábrica."},
    {q:"¿Puedo pedir más de uno?", a:"Claro. Escribinos por WhatsApp y te armamos tu pedido."}
  ],

  /* 14) CIERRE */
  cierreTitulo: "Tu patio, tu taller y tu auto, siempre limpios",
  cierreTexto: "Pedí tu kit completo hoy y recibilo en tu casa. Pagás al recibir.",

  fotos: ["foto-producto.jpg","foto-estuche.jpg","foto-baterias.jpg","foto-detalle.jpg","uso-asado.jpg","uso-auto.jpg","uso-taller.jpg","uso-vereda.jpg","antes.jpg","despues.jpg"]
};
const MODO_EDICION = false;      // true = muestra el botón Galería (solo para probar fotos)
const SELECTOR_DEMO = false;     // true = muestra selector de plantillas
