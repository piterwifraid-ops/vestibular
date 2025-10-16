import { EnrollmentForm } from "./EnrollmentForm";

export const HeroSection = () => {
  return (
    <section className="relative w-full bg-gradient-hero overflow-hidden">
      {/* Dot Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* Hero Title */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Vestibular
          </h2>
          <p className="text-xl md:text-2xl text-primary-foreground font-semibold mb-2">
            Ciclo 2026 para <span className="font-bold">cursos presenciais</span>
          </p>
          <p className="text-xl md:text-2xl text-primary-foreground font-semibold">
            Ciclo 2025 para cursos <span className="font-bold">SEMIPRESENCIAL e EAD</span>
          </p>
        </div>

        {/* Enrollment Form */}
        <EnrollmentForm />
      </div>
    </section>
  );
};
