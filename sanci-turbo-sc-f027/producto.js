/* ====== producto.js: EDITÁ SOLO ESTE ARCHIVO PARA CAMBIAR ESTE PRODUCTO ======
   Lo común de la tienda (WhatsApp, pago, envío, confianza) está en ../shared/tienda.js */
const PRODUCTO = {
  nombre: "Sopladora y Aspiradora Turbo SANCI SC-F027",
  modelo: "SANCI SC-F027",
  titulo: "Soplá, aspirá y secá con una sola mano. 130.000 RPM.",
  subtitulo: "Sopladora y aspiradora turbo inalámbrica con batería de 9.000 mAh. Teclado, auto, rincones y mucho más, sin cables.",
  precio: 230000, precioAntes: 0,
  banner: "sanci-limpieza.gif",
  heroAspecto: "4/5",
  heroEtiquetas: ["⚡ 130.000 RPM", "🔋 9.000 mAh", "🧰 Kit con accesorios"],

  problemaTitulo: "¿Te pasa alguna de estas?",
  problema: [
    "El polvo del teclado, la PC o la consola vuelve una y otra vez y el trapo no llega a las ranuras.",
    "Las migas y la tierra del interior del auto se esconden entre los asientos.",
    "Lavás el auto o la moto y el agua queda en las ranuras y marca todo al secarse.",
    "Sacar la aspiradora grande para una limpieza rápida te da fiaca."
  ],
  problemaCierre: "Con la SANCI SC-F027 lo resolvés en minutos: sopla, aspira y no necesita cables.",

  solucionTitulo: "Conocé la SANCI SC-F027",
  solucionTexto: "Un 2 en 1 compacto que sopla con turbo de 130.000 RPM y también aspira con su vaso colector y filtro. Es inalámbrica, recargable por USB y viene con boquillas para cada rincón.",

  beneficios: [
    {i:"💨", t:"Turbo de 130.000 RPM", d:"Un chorro de aire potente para sacar polvo y agua de donde no llega el trapo.", f:4},
    {i:"🧹", t:"Sopla y aspira (2 en 1)", d:"Con el vaso colector y su filtro, aspirás migas y suciedad liviana.", f:3},
    {i:"🚗", t:"Seca tu auto y tu moto", d:"Soplá el agua de carrocería, espejos y ranuras después del lavado.", f:5},
    {i:"🔋", t:"Batería de 9.000 mAh", d:"Inalámbrica y recargable por USB. La llevás a donde la necesites.", f:2},
    {i:"🧰", t:"Boquillas para cada rincón", d:"Viene con accesorios intercambiables para soplar y aspirar en detalle.", f:0}
  ],
  usosTitulo: "Un solo equipo, muchos usos",
  usos: ["⌨️ Teclado y PC", "🚗 Interior del auto", "💧 Secado de auto", "🏍️ Moto y bici", "🧱 Rincones y ranuras", "🎮 Consolas y electrónica", "🛠️ Taller y herramientas", "🏠 Hogar"],

  kitTitulo: "Qué incluye tu kit completo",
  kit: ["1 sopladora y aspiradora turbo SANCI SC-F027", "Vaso colector con filtro", "Boquillas y accesorios", "Cable USB de carga", "Caja original"],
  kitFoto: 0,

  accionTitulo: "Mirá cómo trabaja",
  accionTexto: "Soplando el agua de un auto recién lavado.",
  video: "sanci-limpieza.mp4",
  antesDespues: [8, 9],

  compTitulo: "Aspiradora grande o SANCI: la diferencia",
  compCols: ["Aspiradora / trapo", "SANCI SC-F027"],
  comp: [
    ["Funciones", "Solo aspira o solo limpia", "Sopla y aspira (2 en 1)"],
    ["Tamaño", "Grande y pesada", "Compacta, en una mano"],
    ["Rincones y ranuras", "Difícil de alcanzar", "Boquillas para cada rincón"],
    ["Agua sobre superficies", "Queda mojado", "Se sopla y se va"],
    ["Cables", "Con cable o enchufe", "Inalámbrica, carga USB"]
  ],

  specsTitulo: "Ficha técnica",
  specs: [
    ["Marca", "SANCI"], ["Modelo", "SC-F027"], ["Velocidad", "130.000 RPM"],
    ["Batería", "9.000 mAh recargable"], ["Carga", "Cable USB incluido"],
    ["Funciones", "Sopla y aspira"], ["Incluye", "Vaso con filtro, boquillas y caja"]
  ],

  ofertaTitulo: "Tu kit completo hoy",
  ofertaTexto: "Sopladora y aspiradora turbo + vaso con filtro + boquillas + cable USB",
  ofertaNota: "🚚 Envío GRATIS · Entrega exprés en 48 hs máximo · Pago anticipado · Pocas unidades disponibles.",

  cierreTitulo: "Tu auto, tu PC y tu casa, siempre limpios",
  cierreTexto: "Quedan pocas unidades. Asegurá la tuya hoy: envío gratis y entrega exprés en 48 hs máximo.",

  faq: [
    {q:"¿Qué incluye?", a:"La sopladora y aspiradora turbo SANCI SC-F027, el vaso colector con filtro, las boquillas, el cable USB de carga y la caja original."},
    {q:"¿Sopla y aspira?", a:"Sí, es un 2 en 1. Sopla con turbo de 130.000 RPM y aspira suciedad liviana con el vaso colector y su filtro."},
    {q:"¿Sirve para el teclado y la PC?", a:"Sí, el chorro de aire con las boquillas ayuda a sacar el polvo de teclados, ranuras y rincones."},
    {q:"¿Sirve para secar el auto o la moto?", a:"Sí, sopla el agua de las superficies. No la sumerjas en agua."},
    {q:"¿Cómo se carga?", a:"Con el cable USB incluido. Tiene batería recargable de 9.000 mAh."},
    {q:"¿Cuánto dura la batería?", a:"Depende del uso y de la velocidad que elijas."},
    {q:"¿Es pesada?", a:"Es compacta y se maneja con una sola mano."}
  ],

  fotos: ["foto-kit.jpg","foto-caja.jpg","foto-cuerpo.jpg","uso-aspirar.jpg","uso-soplar.jpg","secado-capot.jpg","secado-puerta.jpg","secado-llanta.jpg","antes.jpg","despues.jpg"]
};
const MODO_EDICION = false;
const SELECTOR_DEMO = false;
