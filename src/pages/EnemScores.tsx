import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, ChevronDown, FileText } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const EnemScores = () => {
  const navigate = useNavigate();
  const [scores, setScores] = useState({
    linguagens: "",
    humanidades: "",
    natureza: "",
    matematica: "",
    redacao: "",
  });

  const handleScoreChange = (field: string, value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/\D/g, "");
    setScores((prev) => ({
      ...prev,
      [field]: numericValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if all fields are filled
    const allFilled = Object.values(scores).every((score) => score !== "");
    
    if (!allFilled) {
      alert("Por favor, preencha todas as notas");
      return;
    }

    // Store scores if needed
    console.log(scores);
    navigate("/candidato");
  };

  const isFormValid = Object.values(scores).every((score) => score !== "");

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Header */}
      <header className="w-full bg-gradient-hero py-4 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <button className="text-accent p-2">
            <Menu size={28} />
          </button>
          
          <button
            onClick={() => navigate("/")}
            className="text-accent text-2xl md:text-3xl font-black tracking-tight"
          >
            UNIP
          </button>

          <Avatar className="h-10 w-10 bg-destructive">
            <AvatarFallback className="bg-destructive text-white font-bold">
              MS
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="w-full bg-gradient-hero/80 py-4 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">2</span>
              </div>
              <span className="text-accent font-semibold">DADOS DO ENEM</span>
            </div>
            <ChevronDown className="text-accent" size={24} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg p-8 shadow-elevated">
            <div className="mb-8">
              <div className="w-12 h-1 bg-destructive mb-4"></div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                maria, informe suas notas do ENEM
              </h1>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <FileText className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-foreground mb-1">
                    Não sabe suas notas?
                  </p>
                  <a
                    href="https://enem.inep.gov.br/participante/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary underline hover:text-primary/80"
                  >
                    Acesse seu boletim do ENEM
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="linguagens" className="text-sm font-medium text-muted-foreground">
                  Linguagens, Códigos e suas Tecnologias
                </Label>
                <Input
                  id="linguagens"
                  type="text"
                  inputMode="numeric"
                  value={scores.linguagens}
                  onChange={(e) => handleScoreChange("linguagens", e.target.value)}
                  className="h-12 text-base"
                  placeholder="0"
                  maxLength={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="humanidades" className="text-sm font-medium text-muted-foreground">
                  Ciências Humanas e suas Tecnologias
                </Label>
                <Input
                  id="humanidades"
                  type="text"
                  inputMode="numeric"
                  value={scores.humanidades}
                  onChange={(e) => handleScoreChange("humanidades", e.target.value)}
                  className="h-12 text-base"
                  placeholder="0"
                  maxLength={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="natureza" className="text-sm font-medium text-muted-foreground">
                  Ciências da Natureza e suas Tecnologias
                </Label>
                <Input
                  id="natureza"
                  type="text"
                  inputMode="numeric"
                  value={scores.natureza}
                  onChange={(e) => handleScoreChange("natureza", e.target.value)}
                  className="h-12 text-base"
                  placeholder="0"
                  maxLength={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="matematica" className="text-sm font-medium text-muted-foreground">
                  Matemática e suas Tecnologias
                </Label>
                <Input
                  id="matematica"
                  type="text"
                  inputMode="numeric"
                  value={scores.matematica}
                  onChange={(e) => handleScoreChange("matematica", e.target.value)}
                  className="h-12 text-base"
                  placeholder="0"
                  maxLength={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="redacao" className="text-sm font-medium text-muted-foreground">
                  Redação
                </Label>
                <Input
                  id="redacao"
                  type="text"
                  inputMode="numeric"
                  value={scores.redacao}
                  onChange={(e) => handleScoreChange("redacao", e.target.value)}
                  className="h-12 text-base"
                  placeholder="0"
                  maxLength={4}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={!isFormValid}
                className="w-full h-14 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg mt-8"
              >
                Continuar
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EnemScores;
