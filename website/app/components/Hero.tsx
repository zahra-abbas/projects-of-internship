export default function Hero() {
  return (
    <section
      className="relative h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero-bags.jpg')" }}
    >
      {/* Dark overlay so text is readable over the image */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Brand name */}
      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-8xl font-serif tracking-widest text-white">
          ZAHRA
        </h1>
        <p className="text-white/80 mt-4 text-lg tracking-wide">
          Elegance Woven Into Every Thread
        </p>

        {/* Scroll down indicator */}
        <div className="mt-16 animate-bounce">
          <span className="text-white text-3xl">↓</span>
        </div>
      </div>
    </section>
  );
}