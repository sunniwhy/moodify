import { useState } from "react";
import { animos, plataformas, busquedas, textos, enlaces, enlacesApp } from "./tema";
import type { Busqueda } from "./tema";

type Props = {
  usuario: string;
  onSalir: () => void;
};

// Desordena una lista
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
  const [sugeridas, setSugeridas] = useState<Busqueda[]>([]);

  const datosPlataforma = plataformas.find((p) => p.id === plataforma);
  const datosAnimo = animos.find((a) => a.id === animo);

  // Filtra como en tu código de productos y elige 5.
  // Prioriza las que NO se estaban mostrando para que el cambio se note.
  const generar = (
    animoId: string,
    plataformaId: string | null,
    actuales: Busqueda[] = []
  ) => {
    if (!plataformaId) {
      setSugeridas([]);
      return;
    }

    const posibles = busquedas.filter((b) => {
      const coincideAnimo = b.animo === animoId;
      const coincidePlataforma = b.plataforma === "todas" || b.plataforma === plataformaId;
      return coincideAnimo && coincidePlataforma;
    });

    const textosActuales = actuales.map((b) => b.texto);
    const nuevas = mezclar(posibles.filter((b) => !textosActuales.includes(b.texto)));
    const repetidas = mezclar(posibles.filter((b) => textosActuales.includes(b.texto)));

    setSugeridas([...nuevas, ...repetidas].slice(0, 5));
  };

  const elegirAnimo = (id: string) => {
    setAnimo(id);
    generar(id, plataforma);
  };

  const elegirPlataforma = (id: string) => {
    setPlataforma(id);
    generar(animo, id);
  };

  const quitarPlataforma = () => {
    setPlataforma(null);
    setSugeridas([]);
  };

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
              onClick={() => elegirAnimo(a.id)}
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
              onClick={() => elegirPlataforma(p.id)}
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
            {sugeridas.map((b) => {
              const q = encodeURIComponent(b.texto);
              const urlApp = enlacesApp[datosPlataforma.id];
              const urlWeb = enlaces[datosPlataforma.id] + q;

              return (
                <li key={b.texto} className="fila-busqueda">
                  <a
                    href={urlApp ? urlApp + q : urlWeb}
                    target={urlApp ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    {b.texto}
                  </a>
                  {urlApp && (
                    <a
                      className="enlace-web"
                      href={urlWeb}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {textos.versEnWeb}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            className="boton-principal"
            onClick={() => generar(animo, plataforma, sugeridas)}
          >
            {textos.botonOtras}
          </button>
          <br />
          <button className="boton-texto" onClick={quitarPlataforma}>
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