import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CourseSelection = () => {
  const navigate = useNavigate();
  const [unit, setUnit] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!unit || !course) {
      alert("Por favor, selecione uma unidade e um curso");
      return;
    }

    // Store selection if needed
    console.log({ unit, course });
    navigate("/notas-enem");
  };

  const isFormValid = unit !== "" && course !== "";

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
                <span className="text-primary-foreground font-bold text-sm">1</span>
              </div>
              <span className="text-accent font-semibold">CURSO</span>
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
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                maria, selecione sua unidade e curso
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Unidade
                </label>
                <Select value={unit} onValueChange={setUnit}>
                  <SelectTrigger className="w-full h-12 text-base">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paulista">Campus Paulista</SelectItem>
                    <SelectItem value="marques">Campus Marquês</SelectItem>
                    <SelectItem value="vergueiro">Campus Vergueiro</SelectItem>
                    <SelectItem value="tatuape">Campus Tatuapé</SelectItem>
                    <SelectItem value="paraiso">Campus Paraíso</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Curso
                </label>
                <Select value={course} onValueChange={setCourse}>
                  <SelectTrigger className="w-full h-12 text-base">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="administracao">Administração</SelectItem>
                    <SelectItem value="direito">Direito</SelectItem>
                    <SelectItem value="engenharia-civil">Engenharia Civil</SelectItem>
                    <SelectItem value="engenharia-computacao">Engenharia da Computação</SelectItem>
                    <SelectItem value="medicina">Medicina</SelectItem>
                    <SelectItem value="pedagogia">Pedagogia</SelectItem>
                    <SelectItem value="psicologia">Psicologia</SelectItem>
                    <SelectItem value="enfermagem">Enfermagem</SelectItem>
                  </SelectContent>
                </Select>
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

          {/* Decorative Image */}
          <div className="mt-8 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20" />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop"
                alt="Estudante"
                className="w-full h-64 object-cover"
              />
              {/* Decorative dots */}
              <div className="absolute bottom-6 left-6 grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseSelection;
