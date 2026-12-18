const partySizeLabels: Record<string, string> = {
  couple: 'Couple (2)',
  intimate: 'Intimate (up to 6)',
  small: 'Small group (up to 12)',
}

export function formatPartySize(value: string) {
  return partySizeLabels[value] ?? value
}

export function formatAdminDate(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function formatEventDate(date: string, time: string) {
  try {
    const datePart = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'full',
    }).format(new Date(`${date}T12:00:00`))
    const timePart = time.slice(0, 5)
    return `${datePart} · ${timePart}`
  } catch {
    return `${date} ${time}`
  }
}