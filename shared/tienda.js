/* ====== DATOS COMUNES DE LA TIENDA (valen para TODAS las landings) ======
   Cada producto puede sobrescribir cualquiera de estos valores en su producto.js */
const TIENDA = {
  tema: "aurora",
  marca: "Nova Luxe",
  whatsapp: "595984723961",
  textoBoton: "Reservar mi unidad",
  textoBotonInline: "Reservar mi unidad ahora",
  mensajeWsp: "Hola! Quiero pedir el {producto}. ¿Me confirman disponibilidad?",
  moneda: "Gs.",
  precioAntes: 0,
  badge: "ÚLTIMAS UNIDADES DISPONIBLES",
  anuncio: ["🔥 POCAS UNIDADES DISPONIBLES", "🚚 ENVÍO GRATIS", "⚡ ENTREGA EXPRÉS EN 48 HS", "🛡️ GARANTÍA POR DEFECTO DE FÁBRICA"],
  confianzaBanner: [
    {i:"🚚", t:"Envío GRATIS", d:"A todo el país"},
    {i:"⚡", t:"Entrega exprés", d:"48 hs máximo"},
    {i:"🛡️", t:"Garantía", d:"Por defecto de fábrica"},
    {i:"🔒", t:"Pago seguro", d:"Transferencia con comprobante"},
    {i:"💬", t:"Atención real", d:"Por WhatsApp"}
  ],
  confianzaTitulo: "Comprá con tranquilidad",
  confianza: [
    {i:"🔒", t:"Pago anticipado simple", d:"Transferís con los datos de la página y apartamos tu unidad."},
    {i:"🚚", t:"Envío gratis y exprés", d:"No pagás el envío. Entrega en 48 hs máximo."},
    {i:"💬", t:"Te atendemos por WhatsApp", d:"Resolvemos tus dudas antes y después de la compra."},
    {i:"🛡️", t:"Garantía por defecto de fábrica", d:"Cubierta según los Términos y Condiciones de Nova Luxe."}
  ],
  pasosTitulo: "Pedilo en 3 pasos",
  pasos: [
    {t:"Reservá tu unidad", d:"Tocá el botón y elegí pagar ahora o consultar por WhatsApp."},
    {t:"Transferí y completá tus datos", d:"Subí tu comprobante y tus datos de entrega. Se envían directo a nuestro WhatsApp."},
    {t:"Recibilo en 48 hs", d:"Envío exprés gratis a tu puerta, máximo 48 hs."}
  ],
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
  testimoniosTitulo: "Lo que dicen quienes ya lo tienen",
  testimonios: [],
  resenaTitulo: "Dejá tu reseña",
  resenaTexto: "¿Ya lo tenés? Contanos tu experiencia. Revisamos cada reseña antes de publicarla.",
  faqTitulo: "Preguntas frecuentes",
  faqComun: [
    {q:"¿Cómo pago?", a:"El pago es anticipado por transferencia, por la poca disponibilidad de unidades. En la sección Reservá tu unidad están los datos para transferir; después subís el comprobante y tus datos, y lo recibimos en el acto. El envío no tiene costo."},
    {q:"¿Cuánto tarda y cuánto cuesta el envío?", a:"El envío es gratis y exprés: máximo 48 hs de entrega. Confirmanos tu ciudad por WhatsApp."},
    {q:"¿Tiene garantía?", a:"Sí, por defecto de fábrica, según los Términos y Condiciones de Nova Luxe."},
    {q:"¿Puedo pedir más de uno?", a:"Consultanos la disponibilidad por WhatsApp: son pocas unidades."}
  ]
};
