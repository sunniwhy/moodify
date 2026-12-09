import type { IconType } from "react-icons";
import { FaSpotify, FaApple } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { LuSmile, LuCloudRain, LuZap, LuLeaf } from "react-icons/lu";
// ============================================================
//  ARCHIVO DE CONFIGURACIÓN
//  Aquí cambias colores, textos, iconos y posiciones.
// ============================================================

// ---------- 1. COLORES ----------
export const colores = {
  "fondo": "#2a2a2a",        // color papel
  "tarjeta": "#ffffff",      // caja central
  "texto": "#2b2b2b",        // textos, bordes y sombras
  "texto-suave": "#666666",  // textos secundarios
  "borde": "#2b2b2b",
  "acento": "#2e59ce",       // azul de detalles
  "acento-texto": "#ffffff",
};

// ---------- 2. DISEÑO Y POSICIONES ----------
export const diseno = {
  "texto-alineado": "center",
  "ancho-maximo": "700px",
  "alto-minimo": "680px",     // altura de la caja
  "radio": "12px",
  "columnas": "2",
  "icono-posicion": "column", // "column" = icono arriba | "row" = icono al lado
  "icono-tamano": "1.6rem",
  "espacio": "20px",
};

// ---------- 3. TIPOGRAFÍA ----------
export const fuente = "'Chakra Petch', sans-serif";

// ---------- 4. TEXTOS ----------
export const textos = {
  nombreApp: "Moodify",
  tituloLogin: "Inicio de sesión",
  subtituloLogin: "Ingresa tus datos para acceder.",
  etiquetaUsuario: "Usuario:",
  placeholderUsuario: "Ej. mi_usuario",
  etiquetaPassword: "Contraseña:",
  placeholderPassword: "****",
  recordarme: "Recordarme en este navegador",
  botonEntrar: "Iniciar sesión",
  errorCampos: "Por favor llena todos los campos.",
  etiquetaUsuarioPanel: "Usuario:",
  tituloMenu: "Panel de plataformas",
  subtituloMenu: "Elige tu estado de ánimo y una plataforma para ver búsquedas.",
  tituloAnimo: "¿Cómo te sientes hoy?",
  tituloPlataformas: "Elige una plataforma",
  busquedasTitulo: "Búsquedas para",
  botonOtras: "Mostrar otras 5",
  botonCambiarPlataforma: "Cambiar de plataforma",
  botonSalir: "Cerrar sesión",
};

// ---------- 5. SERVICIOS DE MÚSICA ----------
export const plataformas: {
  id: string; nombre: string; icono: IconType;
  color: string; colorTexto: string; disponible: boolean;
}[] = [
  { id: "spotify", nombre: "Spotify", icono: FaSpotify, color: "#ffffff", colorTexto: "#2b2b2b", disponible: true },
  { id: "apple", nombre: "Apple Music", icono: FaApple, color: "#ffffff", colorTexto: "#2b2b2b", disponible: true },
  { id: "youtube", nombre: "YouTube Music", icono: SiYoutubemusic, color: "#ffffff", colorTexto: "#2b2b2b", disponible: true },
];

// ---------- 7. ESTADOS DE ÁNIMO ----------
export type Animo = { id: string; nombre: string; icono: IconType; color: string };

export const animos: Animo[] = [
  { id: "feliz", nombre: "Feliz / Motivado", icono: LuSmile, color: "#c5e60c" },
  { id: "triste", nombre: "Triste / Melancólico", icono: LuCloudRain, color: "#0099ff" },
  { id: "energetico", nombre: "Energético / Activo", icono: LuZap, color: "#f1721d" },
  { id: "relajado", nombre: "Relajado / Tranquilo", icono: LuLeaf, color: "#30ee43" },
];

// ---------- 10. BÚSQUEDAS SUGERIDAS ----------
// animo: debe coincidir con el id de un ánimo.
// plataforma: "todas" o el id de una plataforma (spotify, youtube, soundcloud, apple).
export type Busqueda = { texto: string; animo: string; plataforma: string };

export const busquedas: Busqueda[] = [
  // ---- Feliz ----
  { texto: "indie pop alegre", animo: "feliz", plataforma: "todas" },
  { texto: "hyperpop energético", animo: "feliz", plataforma: "todas" },
  { texto: "canciones para cantar a todo pulmón", animo: "feliz", plataforma: "todas" },
  { texto: "música para empezar el día", animo: "feliz", plataforma: "todas" },
  { texto: "pop bailable", animo: "feliz", plataforma: "todas" },
  { texto: "éxitos para el buen humor", animo: "feliz", plataforma: "todas" },
  { texto: "vlogs de viajes y retos divertidos", animo: "feliz", plataforma: "youtube" },
  { texto: "hyperpop underground remixes bailables", animo: "feliz", plataforma: "soundcloud" },

  // ---- Triste ----
  { texto: "shoegaze melancólico", animo: "triste", plataforma: "todas" },
  { texto: "canciones para llorar", animo: "triste", plataforma: "todas" },
  { texto: "indie triste", animo: "triste", plataforma: "todas" },
  { texto: "baladas para días nublados", animo: "triste", plataforma: "todas" },
  { texto: "alternativo melancólico", animo: "triste", plataforma: "todas" },
  { texto: "lluvia y piano triste", animo: "triste", plataforma: "todas" },
  { texto: "documentales nocturnos lo-fi triste", animo: "triste", plataforma: "youtube" },
  { texto: "slowed reverb alternative sessions", animo: "triste", plataforma: "soundcloud" },

  // ---- Energético ----
  { texto: "phonk pesado", animo: "energetico", plataforma: "todas" },
  { texto: "rock alternativo rápido", animo: "energetico", plataforma: "todas" },
  { texto: "música para entrenar", animo: "energetico", plataforma: "todas" },
  { texto: "música para correr", animo: "energetico", plataforma: "todas" },
  { texto: "cyberpunk beats", animo: "energetico", plataforma: "todas" },
  { texto: "hyperpop acelerado", animo: "energetico", plataforma: "todas" },
  { texto: "clips de gaming y montages pvp", animo: "energetico", plataforma: "youtube" },
  { texto: "bass boosted phonk", animo: "energetico", plataforma: "soundcloud" },

  // ---- Relajado ----
  { texto: "lo-fi beats para relajarte", animo: "relajado", plataforma: "todas" },
  { texto: "guitarras acústicas suaves", animo: "relajado", plataforma: "todas" },
  { texto: "ambient synthwave", animo: "relajado", plataforma: "todas" },
  { texto: "música para estudiar", animo: "relajado", plataforma: "todas" },
  { texto: "chill wave", animo: "relajado", plataforma: "todas" },
  { texto: "piano tranquilo", animo: "relajado", plataforma: "todas" },
  { texto: "directos tranquilos música ambiental", animo: "relajado", plataforma: "youtube" },
  { texto: "ambient chill sets", animo: "relajado", plataforma: "soundcloud" },
];
// ---------- 9. ENLACES DE BÚSQUEDA ----------
// Se les agrega al final el texto de la recomendación.
export const enlaces: Record<string, string> = {
  spotify: "https://open.spotify.com/search/",
  youtube: "https://www.youtube.com/results?search_query=",
  apple: "https://music.apple.com/search?term=",
};