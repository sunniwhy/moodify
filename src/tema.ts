import type { IconType } from "react-icons";
import { FaSpotify, FaApple } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import { LuSmile, LuCloudRain, LuZap, LuLeaf, LuHeart, LuHistory } from "react-icons/lu";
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
  etiquetaUsuarioPanel: "Bienvenido, ",
  tituloMenu: "Panel de plataformas",
  subtituloMenu: "Elige tu estado de ánimo y una plataforma para hacer búsquedas.",
  tituloAnimo: "¿Cómo te sientes hoy?",
  tituloPlataformas: "Elige una plataforma",
  busquedasTitulo: "Búsquedas para",
  versEnWeb: "Web",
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
  { id: "feliz", nombre: "Feliz / Motivado", icono: LuSmile, color: "#f06fd0" },
  { id: "triste", nombre: "Triste / Melancólico", icono: LuCloudRain, color: "#68afdf" },
  { id: "energetico", nombre: "Energético / Activo", icono: LuZap, color: "#da5c5c" },
  { id: "relajado", nombre: "Relajado / Tranquilo", icono: LuLeaf, color: "#7de488" },
  { id: "enamorado", nombre: "Enamorado / Romántico", icono: LuHeart, color: "#ffc4dc" },
  { id: "nostalgico", nombre: "Nostálgico / Recuerdos", icono: LuHistory, color: "#f3b757" },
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
  { texto: "hip-hop alegre y motivante", animo: "feliz", plataforma: "todas" },
  { texto: "hyperpop underground remixes bailables", animo: "feliz", plataforma: "todas" },
  { texto: "pop latino para animarte", animo: "feliz", plataforma: "todas" },
  { texto: "música para un día soleado", animo: "feliz", plataforma: "todas" },
  { texto: "canciones para bailar con amigos", animo: "feliz", plataforma: "todas" },
  { texto: "reggaetón alegre", animo: "feliz", plataforma: "todas" },
  { texto: "funk y disco para bailar", animo: "feliz", plataforma: "todas" },
  { texto: "música para un viaje en carretera", animo: "feliz", plataforma: "todas" },
  { texto: "canciones para sonreír", animo: "feliz", plataforma: "todas" },

  // ---- Triste ----
  { texto: "shoegaze melancólico", animo: "triste", plataforma: "todas" },
  { texto: "canciones para llorar", animo: "triste", plataforma: "todas" },
  { texto: "indie triste", animo: "triste", plataforma: "todas" },
  { texto: "baladas para días nublados", animo: "triste", plataforma: "todas" },
  { texto: "alternativo melancólico", animo: "triste", plataforma: "todas" },
  { texto: "lluvia y piano triste", animo: "triste", plataforma: "todas" },
  { texto: "lo-fi nocturno triste", animo: "triste", plataforma: "todas" },
  { texto: "slowed reverb alternative sessions", animo: "triste", plataforma: "todas" },
  { texto: "baladas en español para el corazón roto", animo: "triste", plataforma: "todas" },
  { texto: "piano y cuerdas melancólicas", animo: "triste", plataforma: "todas" },
  { texto: "folk triste acústico", animo: "triste", plataforma: "todas" },
  { texto: "canciones para extrañar a alguien", animo: "triste", plataforma: "todas" },
  { texto: "emo y pop punk melancólico", animo: "triste", plataforma: "todas" },
  { texto: "música para desahogarse", animo: "triste", plataforma: "todas" },
  { texto: "ambient oscuro para noches largas", animo: "triste", plataforma: "todas" },

  // ---- Energético ----
  { texto: "phonk pesado", animo: "energetico", plataforma: "todas" },
  { texto: "rock alternativo rápido", animo: "energetico", plataforma: "todas" },
  { texto: "música para entrenar", animo: "energetico", plataforma: "todas" },
  { texto: "música para correr", animo: "energetico", plataforma: "todas" },
  { texto: "cyberpunk beats", animo: "energetico", plataforma: "todas" },
  { texto: "hyperpop acelerado", animo: "energetico", plataforma: "todas" },
  { texto: "música para parties", animo: "energetico", plataforma: "todas" },
  { texto: "bass boosted phonk", animo: "energetico", plataforma: "todas" },
  { texto: "trap pesado", animo: "energetico", plataforma: "todas" },
  { texto: "drum and bass", animo: "energetico", plataforma: "todas" },
  { texto: "electrónica para el gimnasio", animo: "energetico", plataforma: "todas" },
  { texto: "punk rock acelerado", animo: "energetico", plataforma: "todas" },
  { texto: "reggaetón de fiesta", animo: "energetico", plataforma: "todas" },
  { texto: "himnos para motivarte", animo: "energetico", plataforma: "todas" },
  { texto: "EDM de festival", animo: "energetico", plataforma: "todas" },

  // ---- Relajado ----
  { texto: "lo-fi beats para relajarte", animo: "relajado", plataforma: "todas" },
  { texto: "guitarras acústicas suaves", animo: "relajado", plataforma: "todas" },
  { texto: "ambient synthwave", animo: "relajado", plataforma: "todas" },
  { texto: "música para estudiar", animo: "relajado", plataforma: "todas" },
  { texto: "chill wave", animo: "relajado", plataforma: "todas" },
  { texto: "piano tranquilo", animo: "relajado", plataforma: "todas" },
  { texto: "música ambiental", animo: "relajado", plataforma: "todas" },
  { texto: "ambient chill sets", animo: "relajado", plataforma: "todas" },
  { texto: "bossa nova suave", animo: "relajado", plataforma: "todas" },
  { texto: "jazz para tardes tranquilas", animo: "relajado", plataforma: "todas" },
  { texto: "sonidos de naturaleza y piano", animo: "relajado", plataforma: "todas" },
  { texto: "música para meditar", animo: "relajado", plataforma: "todas" },
  { texto: "chillhop para trabajar", animo: "relajado", plataforma: "todas" },
  { texto: "acústico para un domingo", animo: "relajado", plataforma: "todas" },
  { texto: "lo-fi jazz", animo: "relajado", plataforma: "todas" },
  
    // ---- Enamorado ----
  { texto: "baladas románticas", animo: "enamorado", plataforma: "todas" },
  { texto: "indie suave para enamorados", animo: "enamorado", plataforma: "todas" },
  { texto: "canciones de amor", animo: "enamorado", plataforma: "todas" },
  { texto: "pop romántico", animo: "enamorado", plataforma: "todas" },
  { texto: "música para una cita", animo: "enamorado", plataforma: "todas" },
  { texto: "R&B suave y sensual", animo: "enamorado", plataforma: "todas" },
  { texto: "boleros y clásicos románticos", animo: "enamorado", plataforma: "todas" },
  { texto: "lo-fi para dedicar", animo: "enamorado", plataforma: "todas" },
  { texto: "love songs acoustic covers", animo: "enamorado", plataforma: "todas" },
  { texto: "canciones para dedicar", animo: "enamorado", plataforma: "todas" },
  { texto: "soul romántico", animo: "enamorado", plataforma: "todas" },
  { texto: "bachata romántica", animo: "enamorado", plataforma: "todas" },
  { texto: "jazz para una cena de pareja", animo: "enamorado", plataforma: "todas" },
  { texto: "baladas en español de amor", animo: "enamorado", plataforma: "todas" },
  { texto: "música para bailar pegados", animo: "enamorado", plataforma: "todas" },
  { texto: "dream pop enamorado", animo: "enamorado", plataforma: "todas" },

  // ---- Nostálgico ----
  { texto: "éxitos de los 00s", animo: "nostalgico", plataforma: "todas" },
  { texto: "música de los 90s", animo: "nostalgico", plataforma: "todas" },
  { texto: "canciones de la infancia", animo: "nostalgico", plataforma: "todas" },
  { texto: "pop de los 80s", animo: "nostalgico", plataforma: "todas" },
  { texto: "rock clásico para recordar", animo: "nostalgico", plataforma: "todas" },
  { texto: "baladas de otra época", animo: "nostalgico", plataforma: "todas" },
  { texto: "hits de los 10s", animo: "nostalgico", plataforma: "todas" },
  { texto: "nostalgia de los 70s", animo: "nostalgico", plataforma: "todas" },
  { texto: "retro synthwave 80s", animo: "nostalgico", plataforma: "todas" },
  { texto: "éxitos de los 2000 en español", animo: "nostalgico", plataforma: "todas" },
  { texto: "pop punk de los 2000", animo: "nostalgico", plataforma: "todas" },
  { texto: "música de caricaturas y series viejas", animo: "nostalgico", plataforma: "todas" },
  { texto: "soundtracks de videojuegos clásicos", animo: "nostalgico", plataforma: "todas" },
  { texto: "boy bands de los 90", animo: "nostalgico", plataforma: "todas" },
  { texto: "rock en español de los 90", animo: "nostalgico", plataforma: "todas" },
  { texto: "playlist de la secundaria", animo: "nostalgico", plataforma: "todas" },
];
// ---------- 9. ENLACES DE BÚSQUEDA ----------
// Se les agrega al final el texto de la recomendación.
export const enlaces: Record<string, string> = {
  spotify: "https://open.spotify.com/search/",
  youtube: "https://www.youtube.com/results?search_query=",
  apple: "https://music.apple.com/search?term=",
};

// ---------- ENLACES PARA ABRIR LA APP ----------
// Si una plataforma está aquí, su enlace principal abre la aplicación.
export const enlacesApp: Record<string, string> = {
  spotify: "spotify:search:",
};