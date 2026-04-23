interface LogoProps {
  withTagline?: boolean
}

export function Logo({ withTagline = true }: LogoProps) {
  return (
    <a href="#inicio" className="inline-flex flex-col items-start">
      <img
        src="/logo-completa.svg"
        alt="Atacadão Bike Shop"
        className="h-11 w-auto object-contain sm:h-12"
      />
      {withTagline ? (
        <span className="sr-only">Atacadão Bike Shop</span>
      ) : null}
    </a>
  )
}