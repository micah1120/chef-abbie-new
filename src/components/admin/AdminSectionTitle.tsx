type AdminSectionTitleProps = {
  title: string
  description?: string
}

export function AdminSectionTitle({ title, description }: AdminSectionTitleProps) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-1.5 text-sm text-neutral-500">{description}</p>
      ) : null}
    </header>
  )
}