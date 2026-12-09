import logo from '../../assets/logo.svg';

export function Header() {
  return (
    <header className="bg-forest text-ivory px-4 py-5">
      <div className="mx-auto flex max-w-7xl items-center gap-4 lg:justify-center">
        <img
          src={logo}
          alt="Logotipo de Calculator"
          className="size-16 shrink-0"
        />

        <h1 className="text-2xl lg:text-4xl">
          <span className="block lg:inline">Calculadora</span>{' '}
          <span className="block lg:inline">de propinas</span>
        </h1>
      </div>
    </header>
  );
}
