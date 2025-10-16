import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Menu, FileText, BookOpen } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const AdmissionType = () => {
  const navigate = useNavigate();

  const handleAdmissionTypeSelect = (type: string) => {
    // Store the selected admission type if needed
    console.log("Selected admission type:", type);
    
    if (type === "enem") {
      navigate("/selecao-curso");
    } else {
      navigate("/candidato");
    }
  };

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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg p-8 shadow-elevated">
            <div className="mb-8">
              <div className="w-12 h-1 bg-destructive mb-4"></div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                maria, selecione seu tipo de ingresso
              </h1>
            </div>

            <div className="space-y-4">
              {/* ENEM Option */}
              <Card
                onClick={() => handleAdmissionTypeSelect("enem")}
                className="p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-primary"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    ENEM
                  </h3>
                </div>
              </Card>

              {/* Prova Online Option */}
              <Card
                onClick={() => handleAdmissionTypeSelect("prova-online")}
                className="p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-primary"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Prova online
                  </h3>
                </div>
              </Card>
            </div>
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

export default AdmissionType;
