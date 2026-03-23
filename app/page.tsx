export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-primary">
          Bienvenido a Tienda Online
        </h1>
      </div>
      <div className="text-center">
        <p className="text-xl text-muted-foreground mb-4">
          Tu tienda online de confianza
        </p>
        <p className="text-lg">
          Proyecto configurado con Next.js 14, TypeScript, Tailwind CSS y más.
        </p>
      </div>
    </main>
  )
}
