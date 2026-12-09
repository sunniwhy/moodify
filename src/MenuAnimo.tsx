import { useMemo, useState } from "react";
import { animos, plataformas, busquedas, textos, enlaces } from "./tema";

type Props = {
  usuario: string;
  onSalir: () => void;
};

// Desordena una lista (para que cada vez salgan búsquedas distintas)
function mezclar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function MenuAnimo({ usuario, onSalir }: Props) {
  const [animo, setAnimo] = useState<string>("feliz");
  const [plataforma, setPlataforma] = useState<string | null>(null);
  const [, setSemilla] = useState<number>(0); // sube cada vez que pides otras 5
  const datosPlataforma = plataformas.find((p) => p.id === plataforma);
  const datosAnimo = animos.find((a) => a.id === animo);



  // Filtra igual que en tu código de productos y toma 5 al azar
  const sugeridas = useMemo(() => {
    if (!plataforma) return [];

    const resultados = busquedas.filter((b) => {
      const coincideAnimo = b.animo === animo;
      const coincidePlataforma = b.plataforma === "todas" || b.plataforma === plataforma;
      return coincideAnimo && coincidePlataforma;
    });

    return mezclar(resultados).slice(0, 5);
  }, [animo, plataforma]);

  return (
    <div>
      <p className="conectado">
        {textos.etiquetaUsuarioPanel} {usuario}
      </p>
      <h1 className="titulo">{textos.tituloMenu}</h1>
      <p className="subtitulo">{textos.subtituloMenu}</p>

      <p className="seccion-titulo">{textos.tituloAnimo}</p>
      <div className="rejilla-animos">
        {animos.map((a) => {
          const Icono = a.icono;
          return (
            <button
              key={a.id}
              className={`tarjeta-animo ${animo === a.id ? "activo" : ""}`}
              style={{ background: a.color }}
              onClick={() => setAnimo(a.id)}
            >
              <Icono className="icono-animo" />
              <span className="nombre-animo">{a.nombre}</span>
            </button>
          );
        })}
      </div>

      <p className="seccion-titulo">{textos.tituloPlataformas}</p>
      <div className="lista-servicios">
        {plataformas.map((p) => {
          const Icono = p.icono;
          return (
            <button
              key={p.id}
              className="boton-servicio"
              style={{ background: p.color, color: p.colorTexto }}
              onClick={() => setPlataforma(p.id)}
            >
              <Icono className="icono-servicio" />
              <span className="nombre-servicio">{p.nombre}</span>
            </button>
          );
        })}
      </div>

      {datosPlataforma && (
        <div className="resultado">
          <p>
            {textos.busquedasTitulo} <strong>{datosAnimo?.nombre}</strong> ·{" "}
            <strong>{datosPlataforma.nombre}</strong>
          </p>

          <ul className="lista-busquedas">
            {sugeridas.map((b) => (
              <li key={b.texto}>
                <a
                  href={enlaces[datosPlataforma.id] + encodeURIComponent(b.texto)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {b.texto}
                </a>
              </li>
            ))}
          </ul>

          <button className="boton-principal" onClick={() => setSemilla((s: number) => s + 1)}>
            {textos.botonOtras}
          </button>
          <br />
          <button className="boton-texto" onClick={() => setPlataforma(null)}>
            {textos.botonCambiarPlataforma}
          </button>
        </div>
      )}

      <button className="boton-texto" onClick={onSalir}>
        {textos.botonSalir}
      </button>
    </div>
  );
}

export default MenuAnimo;