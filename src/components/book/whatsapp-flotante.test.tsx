import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { WhatsappFlotante } from "./whatsapp-flotante"

describe("WhatsappFlotante", () => {
  it("no renderiza nada si no hay enlace", () => {
    const { container } = render(<WhatsappFlotante url={null} />)
    expect(container).toBeEmptyDOMElement()
  })

  it("es un botón redondo y fijo que abre el chat de WhatsApp en otra pestaña", () => {
    render(<WhatsappFlotante url="https://wa.me/573001234567?text=Hola" />)
    const enlace = screen.getByRole("link", { name: /escríbenos por whatsapp/i })
    expect(enlace).toHaveAttribute("href", "https://wa.me/573001234567?text=Hola")
    expect(enlace).toHaveAttribute("target", "_blank")
    expect(enlace).toHaveAttribute("rel", expect.stringContaining("noopener"))
    expect(enlace.className).toMatch(/\bfixed\b/)
    expect(enlace.className).toMatch(/\brounded-full\b/)
  })
})
