import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

import { tierLabel } from './agreementConstants'

export type AgreementPdfInput = {
  signerName: string
  signerEmail: string
  tier: string
  guestCount: number
  eventDate?: string
  serviceSubtotalUsd: number
  depositUsd: number
  signedAtIso: string
  signatureDataUrl: string
}

function pngBase64FromDataUrl(dataUrl: string): string {
  const match = /^data:image\/png;base64,(.+)$/i.exec(dataUrl.trim())
  return match?.[1] ?? dataUrl
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (next.length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

export async function buildAgreementPdf(
  input: AgreementPdfInput,
): Promise<Uint8Array> {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage([612, 792])
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold)

  const margin = 50
  let y = 740

  const draw = (
    text: string,
    opts?: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb> },
  ) => {
    const size = opts?.size ?? 10
    const usedFont = opts?.bold ? fontBold : font
    page.drawText(text, {
      x: margin,
      y,
      size,
      font: usedFont,
      color: opts?.color ?? rgb(0.15, 0.15, 0.15),
    })
    y -= size + 6
  }

  draw('Chef Abbie — Private Chef Service Agreement', {
    size: 14,
    bold: true,
  })
  draw(
    `${tierLabel(input.tier)} · ${input.guestCount} guests · Signed ${new Date(input.signedAtIso).toLocaleString()}`,
    { size: 9, color: rgb(0.4, 0.4, 0.4) },
  )
  y -= 8

  draw('Client', { bold: true, size: 11 })
  draw(`${input.signerName} · ${input.signerEmail}`)
  if (input.eventDate) draw(`Event date: ${input.eventDate}`)
  draw(`Service subtotal: $${input.serviceSubtotalUsd}`)
  draw(`Deposit due: $${input.depositUsd}`)
  y -= 6

  const summary =
    'This document confirms the client electronically signed the Chef Abbie private chef service agreement, including per-guest service fees, deposit terms, cancellation policy, allergy disclosure responsibilities, and Bay Area service scope. A copy is retained for booking records.'

  draw('Summary', { bold: true, size: 11 })
  for (const line of wrapLines(summary, 88)) {
    if (y < 200) break
    draw(line, { size: 9 })
  }

  y -= 12
  draw('Client signature', { bold: true, size: 11 })

  try {
    const pngBase64 = pngBase64FromDataUrl(input.signatureDataUrl)
    const pngBytes = Uint8Array.from(atob(pngBase64), (c) => c.charCodeAt(0))
    const pngImage = await pdf.embedPng(pngBytes)
    const scale = Math.min(220 / pngImage.width, 64 / pngImage.height)
    const width = pngImage.width * scale
    const height = pngImage.height * scale
    page.drawImage(pngImage, {
      x: margin,
      y: Math.max(72, y - height - 4),
      width,
      height,
    })
  } catch {
    draw('(Signature on file)', { size: 9 })
  }

  page.drawText('chef@chefabbie.com · chefabbie.com', {
    x: margin,
    y: 40,
    size: 8,
    font,
    color: rgb(0.45, 0.45, 0.45),
  })

  return pdf.save()
}