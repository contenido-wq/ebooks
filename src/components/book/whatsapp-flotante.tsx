import { IconoWhatsapp } from "./iconos-compra"

/**
 * Botón redondo de WhatsApp siempre visible mientras se hace scroll.
 * En celular sube un poco para no tapar la barra fija de compra.
 */
export function WhatsappFlotante({ url }: { url: string | null }) {
  if (!url) return null

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-6px_rgb(0_0_0/0.6)] transition hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:bottom-6 md:right-6 md:size-16"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-[#25d366]/50 motion-safe:animate-ping [animation-duration:2.5s]"
      />
      <IconoWhatsapp className="size-8 md:size-9" />
    </a>
  )
}
