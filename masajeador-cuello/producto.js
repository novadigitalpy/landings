/* ====== producto.js: EDITÁ SOLO ESTE ARCHIVO PARA CAMBIAR ESTE PRODUCTO ======
   Lo común de la tienda (WhatsApp, pago, envío, confianza) está en ../shared/tienda.js */
const PRODUCTO = {
  nombre: "Masajeador de Cuello y Espalda con Calor",
  modelo: "Masajeador portátil de cuello y espalda",
  titulo: "Alivio para el cuello y la espalda, donde quieras y cuando quieras.",
  subtitulo: "Masajeador portátil con nodos en forma de manos, calor profundo y correa ajustable. Colocalo, ajustalo y relajate.",
  precio: 289000, precioAntes: 0,
  banner: "masaje.gif",
  heroAspecto: "4/5",
  heroEtiquetas: ["🔥 Calor profundo", "💆 Nodos tipo manos", "🔋 Portátil"],

  problemaTitulo: "¿Te suena familiar?",
  problema: [
    "Terminás el día con el cuello duro y los hombros cargados.",
    "Pasás horas sentado (oficina, auto, celular) y la espalda lo siente.",
    "Un masaje profesional es caro y nunca hay tiempo para ir.",
    "Probaste de todo y nada te acompaña cuando lo necesitás."
  ],
  problemaCierre: "Con este masajeador te relajás en tu casa, cuando quieras.",

  solucionTitulo: "Conocé el masajeador de cuello y espalda",
  solucionTexto: "Un masajeador portátil con nodos de silicona en forma de manos que se apoyan en cuello, hombros y espalda. Con función de calor, correa para colocarlo y ajustarlo, y botones simples para elegir tu intensidad.",

  beneficios: [
    {i:"💆", t:"Nodos en forma de manos", d:"Presionan y amasan cuello, hombros y espalda con una sensación similar a un masaje manual.", f:1},
    {i:"🔥", t:"Calor profundo", d:"Una función de calor para acompañar el masaje y sentirlo aún más reconfortante.", f:5},
    {i:"🎀", t:"Correa ajustable", d:"Se coloca y se ajusta fácil para que el masajeador quede donde lo necesitás.", f:4},
    {i:"🛋️", t:"Usalo donde quieras", d:"En el sillón, en la cama o en tu escritorio. También lo podés apoyar y recostarte sobre él.", f:2},
    {i:"🔘", t:"Control simple", d:"Botones fáciles de usar para encender y elegir la intensidad.", f:3}
  ],
  usosTitulo: "Un solo masajeador, muchos usos",
  usos: ["🧍 Cuello", "💪 Hombros", "🔙 Espalda alta", "🦵 Piernas", "🏢 Después de la oficina", "🚗 Después de manejar", "🛋️ En el sillón", "🎁 Para regalar"],

  kitTitulo: "Qué recibís",
  kit: ["1 masajeador de cuello y espalda con nodos de silicona", "Correa ajustable", "Cable de carga", "Caja original"],
  kitFoto: 0,

  accionTitulo: "Mirá cómo se usa",
  accionTexto: "Colocalo, ajustalo y disfrutá.",
  video: "masaje.mp4",
  antesDespues: [],

  compTitulo: "Masaje profesional o tu masajeador: la diferencia",
  compCols: ["Ir a un masajista", "Masajeador Nova Luxe"],
  comp: [
    ["Costo", "Pagás cada sesión", "Pago único"],
    ["Tiempo", "Turno y traslado", "Cuando quieras"],
    ["Dónde", "En el local", "En tu casa o donde estés"],
    ["Uso", "Una sesión por vez", "Todas las veces que quieras"],
    ["Calor", "Depende del lugar", "Función de calor incluida"]
  ],

  specsTitulo: "Detalles del producto",
  specs: [
    ["Tipo", "Masajeador de cuello y espalda"], ["Nodos", "Silicona con forma de manos"],
    ["Función extra", "Calor"], ["Sujeción", "Correa ajustable"],
    ["Uso", "Cuello, hombros, espalda y piernas"], ["Carga", "Cable USB"]
  ],

  ofertaTitulo: "Tu masajeador hoy",
  ofertaTexto: "Masajeador de cuello y espalda + correa ajustable + cable de carga",
  ofertaNota: "🚚 Envío GRATIS · Entrega exprés en 48 hs máximo · Pago anticipado · Pocas unidades disponibles.",

  cierreTitulo: "Tu cuello y tu espalda te lo van a agradecer",
  cierreTexto: "Quedan pocas unidades. Asegurá la tuya hoy: envío gratis y entrega exprés en 48 hs máximo.",

  faq: [
    {q:"¿Qué incluye?", a:"El masajeador con nodos de silicona, la correa ajustable, el cable de carga y la caja."},
    {q:"¿Dónde se puede usar?", a:"En cuello, hombros y espalda alta con la correa, y también apoyado para piernas u otras zonas."},
    {q:"¿Tiene calor?", a:"Sí, cuenta con función de calor para acompañar el masaje."},
    {q:"¿Cómo se carga?", a:"Con el cable incluido. Pedinos y te confirmamos los datos de autonomía del lote."},
    {q:"¿Reemplaza una consulta médica?", a:"No. Es un producto de bienestar y relax; ante dolores persistentes consultá con un profesional de la salud."}
  ],

  fotos: ["foto-producto.jpg","dolor-solucion-1.jpg","dolor-solucion-2.jpg","dolor-solucion-3.jpg","video-9.jpg","video-6.jpg","foto-producto.jpg","foto-producto.jpg","foto-producto.jpg","foto-producto.jpg"]
};
const MODO_EDICION = false;
const SELECTOR_DEMO = false;
