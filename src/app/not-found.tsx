import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <LogoMark className="h-28 w-28" />
      <h1 className="font-display text-4xl text-cocoa sm:text-5xl">Esta página se nos quemó en el horno</h1>
      <p className="max-w-md text-lg text-mocha">No encontramos lo que buscas, pero tenemos muchas cosas ricas esperándote.</p>
      <a href="/" className="btn btn-primary">Volver al inicio</a>
    </main>
  );
}
