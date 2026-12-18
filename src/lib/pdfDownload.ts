export function pdfBlobFromBase64(base64: string): Blob {
  const bin = atob(base64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i)
  }
  return new Blob([bytes], { type: 'application/pdf' })
}

export function downloadPdfBase64(base64: string, filename: string) {
  const url = URL.createObjectURL(pdfBlobFromBase64(base64))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export function printPdfBase64(base64: string) {
  const url = URL.createObjectURL(pdfBlobFromBase64(base64))
  const frame = document.createElement('iframe')
  frame.style.position = 'fixed'
  frame.style.right = '0'
  frame.style.bottom = '0'
  frame.style.width = '0'
  frame.style.height = '0'
  frame.style.border = 'none'
  frame.src = url
  document.body.appendChild(frame)
  frame.onload = () => {
    frame.contentWindow?.focus()
    frame.contentWindow?.print()
    window.setTimeout(() => {
      document.body.removeChild(frame)
      URL.revokeObjectURL(url)
    }, 1000)
  }
}