import type { ComponentProps } from "react"

type Icono = ComponentProps<"svg">

const trazo = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

export function IconoCelular(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
      <path d="M11 18.5h2" />
    </svg>
  )
}

export function IconoRayo(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z" />
    </svg>
  )
}

export function IconoPantallas(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <rect x="2.5" y="4.5" width="14" height="10" rx="1.6" />
      <path d="M6.5 18.5h6M9.5 14.5v4" />
      <rect x="15.5" y="9.5" width="6" height="10" rx="1.4" />
    </svg>
  )
}

export function IconoHoja(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <path d="M20 4C9 4 4.5 9 4.5 14.5c0 2.8 1.7 5 4.5 5 6 0 11-4.5 11-15.5z" />
      <path d="M4 21c2-5 5-8 9-10.5" />
    </svg>
  )
}

export function IconoLibroAbierto(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <path d="M12 6.5C10 5 7 4.5 3 4.8v13c4-.3 7 .2 9 1.7 2-1.5 5-2 9-1.7v-13c-4-.3-7 .2-9 1.7z" />
      <path d="M12 6.5v13" />
    </svg>
  )
}

export function IconoLapiz(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z" />
      <path d="M14.5 6l3.5 3.5" />
    </svg>
  )
}

export function IconoRegalo(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5v8h14v-8M12 8.5v12" />
      <path d="M12 8.5C10.5 4 6 5 7 7.2c.6 1.3 3 1.3 5 1.3zM12 8.5c1.5-4.5 6-3.5 5-1.3-.6 1.3-3 1.3-5 1.3z" />
    </svg>
  )
}

export function IconoUbicacion(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...props}>
      <path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}

export function IconoDescarga(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} strokeWidth={2.2} {...props}>
      <path d="M12 3.5v11M7.5 10.5l4.5 4.5 4.5-4.5M4.5 20h15" />
    </svg>
  )
}

export function IconoBolsa(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} strokeWidth={2.2} {...props}>
      <path d="M5 8h14l-1 12.5H6z" />
      <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
    </svg>
  )
}

export function IconoWhatsapp(props: Icono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...trazo} {...props}>
      <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8.2 19.3z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="currentColor" stroke="none" />
    </svg>
  )
}
