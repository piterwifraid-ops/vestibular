import { MessageCircle, Phone, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-background border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Contact Buttons - Left Side */}
          <div className="flex items-center gap-2">
            <Button
              variant="success"
              size="icon"
              className="rounded-xl"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Button
              variant="success"
              size="icon"
              className="rounded-xl"
              aria-label="Telefone"
            >
              <Phone className="h-5 w-5" />
            </Button>
          </div>

          {/* Action Buttons - Right Side */}
          <div className="flex items-center gap-2">
            <Button 
              variant="default" 
              className="font-semibold rounded-lg"
              onClick={() => navigate("/candidato")}
            >
              Candidato(a)
            </Button>
            <Button variant="secondary" className="font-semibold rounded-lg">
              Sou Aluno(a)
            </Button>
          </div>
        </div>

        {/* Logo and Navigation Row */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <h1 className="text-4xl md:text-5xl font-black text-accent tracking-tight">
              UNIP
            </h1>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
};
