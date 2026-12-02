import Image from "next/image"
import { Button, ButtonLink } from "@/components/ui/button"
import type { Book } from "@/content/types"
import { formatPrice } from "@/lib/format-price"
import { Cover } from "./cover"
import {
  IconoBolsa,
  IconoCelular,
  IconoDescarga,
  IconoHoja,
  IconoLapiz,
  IconoLibroAbierto,
  IconoPantallas,
  IconoRayo,
  IconoRegalo,
  IconoUbicacion,
  IconoWhatsapp,
} from "./iconos-compra"

type PurchasePanelProps = {
  book: Book
  /** Chat de WhatsApp para dudas. */
  whatsappUrl?: string | null
  /** Chat de WhatsApp con el mensaje de pedido del libro físico. */
  whatsappFisicoUrl?: string | null
}

function Beneficio({ icono, texto, tono }: { icono: React.ReactNode; texto: string; tono: "lima" | "oro" }) {
  const caja = tono === "lima" ? "bg-lima/15 text-lima" : "bg-oro/15 text-oro-claro"
  return (
    <li className="flex items-center gap-3">
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${caja}`}>{icono}</span>
      <span className="text-sm leading-snug text-papel/90">{texto}</span>
    </li>
  )
}

export function PurchasePanel({ book, whatsappUrl, whatsappFisicoUrl }: PurchasePanelProps) {
  const fisico = book.puntoFisico

  return (
    <section id="comprar" className="relative isolate scroll-mt-8 overflow-hidden bg-negro text-papel">
      {/* Estadio de noche bajo luces doradas; el velo negro mantiene legibles las tarjetas. */}
      {/* En celular la foto es una franja arriba que se funde con el negro; en pantallas anchas cubre toda la sección. */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-20 h-[85vw] md:inset-0 md:h-auto">
        <Image
          src={book.landing.compra.imagen.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-negro to-transparent md:hidden" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-negro/35" />
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="text-center">
          <h2 className="text-balance font-serif text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-[-0.02em]">
            Lee <span className="texto-oro">{book.titulo}</span> hoy
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-papel/75">
            Una reflexión poderosa que une la fe, el fútbol y la vida real.
          </p>
          <span aria-hidden className="fondo-oro mx-auto mt-3 block h-1 w-40 rounded-full" />
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-10">
          <div className="mx-auto w-40 sm:w-48 lg:w-full">
            <div className="cover-tilt">
              <Cover titulo={book.titulo} autor={book.autor} portada={book.portada} />
            </div>
          </div>

          <div className={`grid gap-6 ${fisico ? "md:grid-cols-2" : ""}`}>
            <article className="@container flex flex-col rounded-3xl border border-lima/45 bg-gradient-to-b from-lima/10 to-carbon p-6">
              <header className="flex items-center justify-center gap-3">
                <IconoCelular className="size-9 text-lima" />
                <div>
                  <h3 className="text-2xl font-extrabold leading-none">
                    Versión <span className="text-lima">Digital</span>
                  </h3>
                  <p className="mt-1 text-sm text-papel/70">(Digital)</p>
                </div>
              </header>

              <div className="mt-5 flex items-start gap-4">
                <div aria-hidden className="w-20 shrink-0 rounded-2xl border-[3px] border-papel/25 bg-black p-1 shadow-xl">
                  <div className="overflow-hidden rounded-xl">
                    <Cover titulo={book.titulo} autor={book.autor} portada={book.portada} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-papel/85">Léelo al instante en tu celular, tablet o computador.</p>
                  <ul className="mt-3 space-y-2.5">
                    <Beneficio tono="lima" icono={<IconoRayo className="size-5" />} texto="Acceso inmediato" />
                    <Beneficio tono="lima" icono={<IconoPantallas className="size-5" />} texto="Léelo donde quieras" />
                    <Beneficio tono="lima" icono={<IconoHoja className="size-5" />} texto="Más práctica y ecológica" />
                  </ul>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-papel/65">
                Completas el pago en Wemany y recibes el acceso de inmediato.
              </p>

              <div className="mt-auto pt-5 text-center">
                <p className="texto-oro whitespace-nowrap font-serif text-[clamp(1.8rem,14cqw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
                  {formatPrice(book.precioCop, "COP")}
                </p>
                <p className="mt-2 text-sm text-papel/80">o {formatPrice(book.precioUsd, "USD")} fuera de Colombia</p>
              </div>

              <div className="mt-5 flex flex-col">
                {book.urlCompra ? (
                  <ButtonLink href={book.urlCompra} rel="noopener" variant="lima" className="px-5 text-base sm:text-lg">
                    <IconoDescarga className="size-5" /> Quiero la versión digital
                  </ButtonLink>
                ) : (
                  <Button variant="lima" disabled className="px-5 text-base sm:text-lg">
                    <IconoDescarga className="size-5" /> Quiero la versión digital
                  </Button>
                )}
              </div>
            </article>

            {fisico ? (
              <article className="@container flex flex-col rounded-3xl border border-oro/50 bg-gradient-to-b from-oro/10 to-carbon p-6">
                <header className="flex items-center justify-center gap-3">
                  <IconoLibroAbierto className="size-9 text-oro" />
                  <div>
                    <h3 className="text-2xl font-extrabold leading-none">
                      Versión <span className="text-oro">Física</span>
                    </h3>
                    <p className="mt-1 text-sm text-papel/70">(Impreso)</p>
                  </div>
                </header>

                <div className="mb-6 mt-5 flex items-start gap-4">
                  <div aria-hidden className="w-20 shrink-0 -rotate-3">
                    <Cover titulo={book.titulo} autor={book.autor} portada={book.portada} />
                  </div>
                  <div>
                    <p className="text-sm text-papel/85">Un libro para tener, subrayar y regalar.</p>
                    <ul className="mt-3 space-y-2.5">
                      <Beneficio tono="oro" icono={<IconoLibroAbierto className="size-5" />} texto="Libro de alta calidad" />
                      <Beneficio tono="oro" icono={<IconoLapiz className="size-5" />} texto="Ideal para notas y subrayados" />
                      <Beneficio tono="oro" icono={<IconoRegalo className="size-5" />} texto="Perfecto para regalar" />
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-center pt-5">
                  <p className="flex items-center justify-center gap-2 rounded-full border border-oro/50 px-4 py-2.5 text-center text-sm">
                    <IconoUbicacion className="size-4 shrink-0 text-oro" />
                    <span>
                      Disponible en {fisico.ciudad}, en <strong className="font-bold">{fisico.lugar}</strong>.
                    </span>
                  </p>
                </div>

                <div className="pt-5 text-center">
                  <p className="texto-oro whitespace-nowrap font-serif text-[clamp(1.8rem,14cqw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
                    {formatPrice(fisico.precioCop, "COP")}
                  </p>
                  <p className="mt-2 text-sm text-papel/80">Equivale a {formatPrice(fisico.precioUsd, "USD")}</p>
                </div>

                {whatsappFisicoUrl ? (
                  <ButtonLink
                    href={whatsappFisicoUrl}
                    className="mt-5 px-5 text-base sm:text-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconoBolsa className="size-5" /> Quiero la versión física
                  </ButtonLink>
                ) : null}
              </article>
            ) : null}
          </div>
        </div>

        {whatsappUrl ? (
          <div className="mt-10 flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-lima/50 px-6 py-3 text-sm transition hover:bg-lima/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lima sm:text-base"
            >
              <IconoWhatsapp className="size-6 text-lima" />
              <span>
                ¿Tienes dudas? <strong className="font-bold">Pregunta por WhatsApp</strong>
              </span>
              <span aria-hidden className="text-lima">
                →
              </span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
