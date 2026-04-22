type PageHeadingProps = {
  title: string
  description: string
}

export function PageHeading({ title, description }: PageHeadingProps) {
  return (
    <header className="mb-6 max-w-3xl sm:mb-8">
      <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl dark:text-white">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">{description}</p>
    </header>
  )
}
