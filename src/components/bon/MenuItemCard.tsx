type MenuItemCardProps = {
  title: string
  description: string
  price: string
  cookTime: string
  type: string
  image: string
}

export function MenuItemCard({
  title,
  description,
  price,
  cookTime,
  type,
  image,
}: MenuItemCardProps) {
  return (
    <article className="group">
      <img
        src={image}
        alt=""
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <h3 className="mt-5 font-serif text-lg font-medium text-neutral-900">
        {title}
      </h3>
      <p className="mt-2 text-base font-light leading-relaxed text-neutral-500 line-clamp-2">
        {description}
      </p>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-neutral-200 pt-4 text-center text-xs text-neutral-500">
        <div>
          <dt className="text-neutral-400">Price</dt>
          <dd className="mt-1 font-medium text-neutral-800">{price}</dd>
        </div>
        <div>
          <dt className="text-neutral-400">Cook Time</dt>
          <dd className="mt-1 font-medium text-neutral-800">{cookTime}</dd>
        </div>
        <div>
          <dt className="text-neutral-400">Type</dt>
          <dd className="mt-1 font-medium text-neutral-800">{type}</dd>
        </div>
      </dl>
    </article>
  )
}