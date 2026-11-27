export default function Footer() {
  return (
    <footer className="mt-16 bg-iron text-frost/80">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-8 text-sm">
        <p>
          Data from{' '}
          <a className="underline hover:text-frost" href="https://anapioficeandfire.com" target="_blank" rel="noreferrer">
            An API of Ice and Fire
          </a>
          , which covers the novels of George R. R. Martin.
        </p>
        <p>A fan-made student project, not affiliated with HBO or the author.</p>
      </div>
    </footer>
  );
}
