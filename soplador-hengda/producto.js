/* ====== producto.js: EDITÁ SOLO ESTE ARCHIVO PARA CAMBIAR DE PRODUCTO ====== */
const PRODUCTO = {
  tema: "aurora",               // "aurora" | "dark" | "popular"
  marca: "Nova Luxe",
  whatsapp: "595984723961",     // número con código de país, sin + ni espacios
  textoBoton: "Reservar mi unidad",
  textoBotonInline: "Reservar mi unidad ahora",
  mensajeWsp: "Hola! Quiero pedir el {producto}. ¿Me confirman disponibilidad?",
  moneda: "Gs.",
  nombre: "Soplador de Aire Potente HENGDA 48V",
  modelo: "HENGDA YQ30070",

  /* 1) ATENCIÓN */
  badge: "ÚLTIMAS UNIDADES DISPONIBLES",
  titulo: "Dejá de barrer. Soplá hojas, polvo y agua en segundos.",
  subtitulo: "Inalámbrico, potente y con 2 baterías: patio, taller, auto y parrilla con un solo equipo.",
  precio: 250000, precioAntes: 0,
  chips: ["🚚 Envío GRATIS", "⚡ Entrega exprés en 48 hs máx.", "💳 Pago anticipado", "🔥 Pocas unidades"],
  banner: "soplador-limpieza.gif",

  anuncio: ["🔥 POCAS UNIDADES DISPONIBLES", "🚚 ENVÍO GRATIS", "⚡ ENTREGA EXPRÉS EN 48 HS", "🛡️ GARANTÍA POR DEFECTO DE FÁBRICA"],
  heroEtiquetas: ["⚡ 48V", "🔋 2 baterías incluidas", "🧰 Con estuche"],
  confianzaBanner: [
    {i:"🚚", t:"Envío GRATIS", d:"A todo el país"},
    {i:"⚡", t:"Entrega exprés", d:"48 hs máximo"},
    {i:"🛡️", t:"Garantía", d:"Por defecto de fábrica"},
    {i:"🔒", t:"Pago seguro", d:"Transferencia con comprobante"},
    {i:"💬", t:"Atención real", d:"Por WhatsApp"}
  ],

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
  antesDespuesSlider: [8, 9],
  sinResenas: true,
  baEtiquetas: ["ANTES · con hojas y suciedad","DESPUÉS · limpio en segundos"],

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
  ofertaNota: "🚚 Envío GRATIS · Entrega exprés en 48 hs máximo · Pago anticipado · Pocas unidades disponibles.",

  /* 10) CONFIANZA */
  confianzaTitulo: "Comprá con tranquilidad",
  confianza: [
    {i:"🔒", t:"Pago anticipado simple", d:"Transferís con los datos de la página y apartamos tu unidad."},
    {i:"🚚", t:"Envío gratis y exprés", d:"No pagás el envío. Entrega en 48 hs máximo."},
    {i:"💬", t:"Te atendemos por WhatsApp", d:"Resolvemos tus dudas antes y después de la compra."},
    {i:"🛡️", t:"Garantía por defecto de fábrica", d:"Cubierta según los Términos y Condiciones de Nova Luxe."}
  ],

  /* 11) PASOS */
  pasosTitulo: "Pedilo en 3 pasos",
  pasos: [
    {t:"Reservá tu unidad", d:"Tocá el botón y elegí pagar ahora o consultar por WhatsApp."},
    {t:"Transferí y completá tus datos", d:"Subí tu comprobante y tus datos de entrega. Se envían directo a nuestro WhatsApp."},
    {t:"Recibilo en 48 hs", d:"Envío exprés gratis a tu puerta, máximo 48 hs."}
  ],

  /* 12) OPINIONES REALES (dejar [] hasta tener reales: la sección se oculta sola) */
  testimoniosTitulo: "Lo que dicen quienes ya lo tienen",
  testimonios: [],

  resenaTitulo: "Dejá tu reseña",
  resenaTexto: "¿Ya lo tenés? Contanos tu experiencia. Revisamos cada reseña antes de publicarla.",

  /* 13) FAQ */
  faqTitulo: "Preguntas frecuentes",
  faqComun: [],
  faq: [
    {q:"¿Qué incluye?", a:"El soplador HENGDA YQ30070, 2 baterías de litio de 48V, el cargador de pared y el estuche."},
    {q:"¿Sirve para avivar las brasas del asado?", a:"Sí. El soplido concentrado te ayuda a avivar las brasas de la parrilla en segundos."},
    {q:"¿Sirve para secar el auto o la moto?", a:"Sí, sopla el agua de las superficies. No lo sumerjas ni lo uses bajo la lluvia."},
    {q:"¿Cuánto dura la batería?", a:"Depende del uso. Con 2 baterías podés cambiar de una a otra y seguir trabajando sin esperar la carga."},
    {q:"¿Cómo se carga?", a:"Con el cargador de pared incluido. Es práctico: cargás una batería mientras usás la otra."},
    {q:"¿Es pesado?", a:"Es portátil y se maneja con una sola mano."},
    {q:"¿Cómo pago?", a:"El pago es anticipado por transferencia, por la poca disponibilidad de unidades. En la sección Reservá tu unidad están los datos para transferir; después subís el comprobante y tus datos, y lo recibimos en el acto. El envío no tiene costo."},
    {q:"¿Cuánto tarda y cuánto cuesta el envío?", a:"El envío es gratis y exprés: máximo 48 hs de entrega. Confirmanos tu ciudad por WhatsApp."},
    {q:"¿Tiene garantía?", a:"Sí, por defecto de fábrica, según los Términos y Condiciones de Nova Luxe."},
    {q:"¿Puedo pedir más de uno?", a:"Consultanos la disponibilidad por WhatsApp: son pocas unidades."}
  ],

  /* 13b) RESERVA Y PAGO POR TRANSFERENCIA */
  reservaTitulo: "Reservá tu unidad",
  reservaTexto: "Elegí cómo querés avanzar. Son pocas unidades.",
  pago: {
    // COMPLETAR con tus datos reales (si queda vacío, se muestra solo el botón de WhatsApp)
    cuentas: [
      {titulo:"Opción 1 · Banco Familiar (Eko)", sub:"Titular: Jorge David Gonzalez Espinola", color:"#2563eb", datos:[
        ["Titular","JORGE DAVID GONZALEZ ESPINOLA"],
        ["Banco","Familiar"],
        ["Cuenta desde Banco Familiar","81-5503065"],
        ["Cuenta desde otros bancos","815503065"],
        ["Alias / Cédula","5334680"],
        ["Teléfono","+595984723961"]
      ]},
      {titulo:"Opción 2 · SIP (Mango)", sub:"Beneficiaria: Yenny Vanesa Gonzalez Ojeda", color:"#f97316", datos:[
        ["Beneficiaria","Yenny Vanesa Gonzalez Ojeda"],
        ["Entidad","TU FINANCIERA"],
        ["Nº de cuenta","2047897601"],
        ["Cédula","7800674"]
      ]}
    ],
    nota: "Transferí el monto exacto y guardá el comprobante. ¿Necesitás factura legal? Completá tu RUC y razón social en el formulario."
  },

  /* 14) CIERRE */
  cierreTitulo: "Tu patio, tu taller y tu auto, siempre limpios",
  cierreTexto: "Quedan pocas unidades. Asegurá el tuyo hoy: envío gratis y entrega exprés en 48 hs máximo.",

  fotos: ["foto-producto.jpg","foto-estuche.jpg","foto-baterias.jpg","foto-detalle.jpg","uso-asado.jpg","uso-auto.jpg","uso-taller.jpg","uso-vereda.jpg","antes.jpg","despues.jpg"]
};
const MODO_EDICION = false;      // true = muestra el botón Galería (solo para probar fotos)
const SELECTOR_DEMO = false;     // true = muestra selector de plantillas
