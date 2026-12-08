/**
 * Pantallas esqueleto: mientras llega la página se ven bloques con brillo en lugar de una pantalla vacía.
 * Imitan la forma real (encabezado, títulos, tarjetas) para que no haya saltos al cargar.
 */
function Barra({ ancho, alto = '1rem', className = '' }: { ancho: string; alto?: string; className?: string }) {
  return <span className={`esq ${className}`} style={{ width: ancho, height: alto }} />
}

function EncabezadoEsqueleto() {
  return (
    <div className="encabezado" aria-hidden="true">
      <div className="contenedor encabezado__fila esq-encabezado">
        <Barra ancho="9rem" alto="1.3rem" />
        <span className="esq-nav">
          {[4.5, 5, 4, 5.5].map((a) => (
            <Barra key={a} ancho={`${a}rem`} alto="0.9rem" />
          ))}
        </span>
      </div>
    </div>
  )
}

function TarjetaEsqueleto() {
  return (
    <li className="pc esq-tarjeta">
      <span className="esq esq-imagen" />
      <span className="pc__cuerpo">
        <Barra ancho="35%" alto="0.75rem" />
        <Barra ancho="80%" alto="1.5rem" />
        <Barra ancho="100%" alto="0.9rem" />
        <Barra ancho="70%" alto="0.9rem" />
        <span className="esq-pie">
          <Barra ancho="6rem" alto="0.9rem" />
          <Barra ancho="5rem" alto="0.9rem" />
        </span>
      </span>
    </li>
  )
}

function Aviso() {
  return (
    <span className="sr-only" role="status">
      Cargando… / Loading…
    </span>
  )
}

/** Inicio y listados: título, párrafo y rejilla de tarjetas. */
export function EsqueletoListado({ tarjetas = 3 }: { tarjetas?: number }) {
  return (
    <>
      <EncabezadoEsqueleto />
      <main className="contenedor esq-pagina" aria-busy="true">
        <Aviso />
        <div className="esq-cabeza" aria-hidden="true">
          <Barra ancho="8rem" alto="0.8rem" />
          <Barra ancho="min(34rem, 90%)" alto="2.6rem" />
          <Barra ancho="min(40rem, 100%)" />
          <Barra ancho="min(28rem, 75%)" />
        </div>
        <ul className="proyectos-rejilla proyectos-rejilla--inicio esq-rejilla" aria-hidden="true">
          {Array.from({ length: tarjetas }, (_, i) => (
            <TarjetaEsqueleto key={i} />
          ))}
        </ul>
      </main>
    </>
  )
}

/** Caso de estudio: título, resumen, imagen grande y párrafos. */
export function EsqueletoCaso() {
  return (
    <>
      <EncabezadoEsqueleto />
      <main className="contenedor esq-pagina" aria-busy="true">
        <Aviso />
        <div className="esq-cabeza" aria-hidden="true">
          <Barra ancho="7rem" alto="0.8rem" />
          <Barra ancho="10rem" alto="0.8rem" />
          <Barra ancho="min(46rem, 95%)" alto="2.6rem" />
          <Barra ancho="min(42rem, 100%)" />
          <Barra ancho="min(30rem, 80%)" />
        </div>
        <span className="esq esq-figura" aria-hidden="true" />
        <div className="esq-cabeza" aria-hidden="true">
          {['100%', '96%', '88%', '60%'].map((a) => (
            <Barra key={a} ancho={`min(46rem, ${a})`} />
          ))}
        </div>
      </main>
    </>
  )
}
