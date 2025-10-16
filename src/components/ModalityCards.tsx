import { Card } from "./ui/card";
import { Button } from "./ui/button";

export const ModalityCards = () => {
  return (
    <section className="w-full py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Presencial Card */}
          <Card className="p-8 shadow-md border-t-4 border-t-primary">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              PRESENCIAL
            </h3>
            <p className="text-base md:text-lg text-foreground leading-relaxed mb-6">
              Na modalidade <span className="font-bold">PRESENCIAL</span>, pelo menos 60% da
              carga horária das aulas é realizada presencialmente no{" "}
              <span className="italic">campus</span>, o que permite maior convivência entre
              alunos e professores.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-foreground">Inscrições</span>
              <Button variant="accent" size="lg" className="rounded-lg">
                ÁREA DO(A) CANDIDATO(A)
              </Button>
            </div>
          </Card>

          {/* Semipresencial Card */}
          <Card className="p-8 shadow-md border-t-4 border-t-primary">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              SEMIPRESENCIAL
            </h3>
            <p className="text-base md:text-lg text-foreground leading-relaxed mb-6">
              Na modalidade <span className="font-bold">SEMIPRESENCIAL</span>, você tem
              flexibilidade para estudar online e comparecer ao{" "}
              <span className="italic">campus</span> em momentos específicos, combinando
              conveniência com interação presencial.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-foreground">Inscrições</span>
              <Button variant="accent" size="lg" className="rounded-lg">
                ÁREA DO(A) CANDIDATO(A)
              </Button>
            </div>
          </Card>

          {/* EAD Card */}
          <Card className="p-8 shadow-md border-t-4 border-t-primary">
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              EAD
            </h3>
            <p className="text-base md:text-lg text-foreground leading-relaxed mb-6">
              Na modalidade <span className="font-bold">EAD</span> (Ensino a Distância),
              você estuda 100% online, com total flexibilidade de horários e local,
              perfeito para quem precisa conciliar estudos com outras atividades.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-foreground">Inscrições</span>
              <Button variant="accent" size="lg" className="rounded-lg">
                ÁREA DO(A) CANDIDATO(A)
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
