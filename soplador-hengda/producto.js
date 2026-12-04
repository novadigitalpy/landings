/* ====== producto.js: EDITÁ SOLO ESTE ARCHIVO PARA CAMBIAR DE PRODUCTO ====== */
const PRODUCTO = {
  tema: "aurora",                 // "dark" | "aurora" | "popular"
  marca: "Nova Digital",
  whatsapp: "595984723961",     // número con código de país, sin + ni espacios
  textoBoton: "Pedir por WhatsApp",
  mensajeWsp: "Hola! Quiero pedir el {producto}. ¿Me confirman disponibilidad?",
  moneda: "Gs.",
  nombre: "Soplador de Aire Potente HENGDA 48V",
  badge: "🔥 Con 2 baterías intercambiables",
  titulo: "Limpiá hojas, polvo y agua en minutos, sin cables",
  subtitulo: "Soplador inalámbrico de 48V con 2 baterías intercambiables, cargador y estuche. Ideal para patio, taller, vereda y vehículo.",
  precio: 250000, precioAntes: 0,
  envio: "🚚 Envío a todo el país", pago: "💵 Pagás al recibir", stock: "⚡ Stock limitado",
  banner: "soplador-limpieza.gif",
  problemaTitulo: "¿Te cansa barrer y limpiar a mano?",
  problema: ["Hojas y tierra que nunca terminan de salir del patio", "Polvo en el taller, el auto o los rincones difíciles", "Perder tiempo con escoba cuando podés soplar y listo"],
  problemaCierre: "Con el soplador HENGDA limpiás en minutos y seguís con lo tuyo.",
  beneficios: [
    {i:"💨", t:"Soplido potente", d:"Avivá las brasas del asado en segundos o sacá hojas y tierra sin esfuerzo.", f:4},
    {i:"💧", t:"Sopla agua y polvo", d:"Secá el auto, la moto o superficies mojadas y limpiá el polvo del taller.", f:5},
    {i:"🔋", t:"2 baterías de 48V", d:"Cambiás la batería y seguís trabajando sin parar.", f:6},
    {i:"🧰", t:"Viene con estuche", d:"Incluye cargador y estuche para guardarlo y llevarlo donde quieras.", f:1},
    {i:"✋", t:"Liviano y sin cable", d:"Lo manejás con una mano, donde lo necesites.", f:7}
  ],
  pasos: [
    {t:"Tocá el botón de pedido", d:"Se abre WhatsApp con tu pedido listo."},
    {t:"Confirmá tus datos", d:"Nombre, ciudad y dirección de entrega."},
    {t:"Recibí y pagá", d:"Te llega a tu puerta y pagás al recibir."}
  ],
  testimonios: [],
  faq: [
    {q:"¿Qué incluye?", a:"Soplador, 2 baterías de 48V, cargador y estuche."},
    {q:"¿Para qué sirve?", a:"Para limpiar hojas, quitar polvo y soplar agua de superficies."},
    {q:"¿Cómo pago?", a:"Pagás al recibir el producto en tu domicilio."},
    {q:"¿Cuánto tarda el envío?", a:"Coordinamos la entrega por WhatsApp según tu ciudad."}
  ],
  garantiaT: "Compra protegida", garantiaD: "Si llega con algún defecto, lo resolvemos.",
  fotos: ["foto-producto.jpg","foto-estuche.jpg","foto-baterias.jpg","foto-detalle.jpg","uso-asado.jpg","uso-auto.jpg","uso-taller.jpg","uso-vereda.jpg","antes.jpg","despues.jpg"],
  fotosRespaldo: {4:"uso-mano.jpg",5:"pov-hojas.jpg",6:"foto-detalle.jpg",7:"uso-mano.jpg"}  // se usan si todavía no subiste la foto propia
};
const MODO_EDICION = false;      // false = oculta el botón Galería al publicar
const SELECTOR_DEMO = false;     // true = muestra selector de plantillas
