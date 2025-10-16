import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const CandidateRegistration = () => {
  const navigate = useNavigate();
  const [cpf, setCpf] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const formatCPF = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 11) {
      return cleaned
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return cpf;
  };

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 11) {
      return cleaned
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
    return phone;
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      alert("Por favor, aceite os termos de uso e política de privacidade");
      return;
    }
    // Handle form submission
    console.log({ cpf, fullName, phone, email, acceptTerms });
  };

  return (
    <div className="min-h-screen w-full bg-background">
      {/* Header */}
      <header className="w-full bg-gradient-hero py-6 px-4">
        <div className="container mx-auto">
          <button
            onClick={() => navigate("/")}
            className="text-accent text-2xl md:text-3xl font-black tracking-tight"
          >
            UNIP
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
          {/* Form Section */}
          <div className="w-full">
            <div className="mb-8">
              <div className="w-12 h-1 bg-destructive mb-4"></div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Cadastre-se
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="cpf" className="text-sm font-medium text-foreground">
                  CPF
                </Label>
                <Input
                  id="cpf"
                  type="text"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={handleCPFChange}
                  className="h-12 text-base"
                  maxLength={14}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Nome completo
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Maria Souza de Lima"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-12 text-base"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Celular
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(DDD) 00000-0000"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="h-12 text-base"
                  maxLength={15}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="maria@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base"
                  required
                />
              </div>

              <div className="flex items-start space-x-3 py-4">
                <Checkbox
                  id="terms"
                  checked={acceptTerms}
                  onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  className="mt-1"
                />
                <Label
                  htmlFor="terms"
                  className="text-sm leading-relaxed cursor-pointer text-foreground"
                >
                  Declaro que concordo com os termos de uso e{" "}
                  <a href="#" className="underline text-primary">
                    política de privacidade
                  </a>{" "}
                  nos termos da Lei.
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full h-14 text-base font-medium bg-primary/20 text-primary hover:bg-primary/30 border-2 border-primary rounded-lg"
              >
                Continuar
              </Button>
            </form>
          </div>

          {/* Image Section - Hidden on mobile */}
          <div className="hidden md:block relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20" />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=800&fit=crop"
                alt="Estudante trabalhando"
                className="w-full h-[600px] object-cover"
              />
              {/* Decorative dots */}
              <div className="absolute bottom-8 left-8 grid grid-cols-3 gap-3">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-full bg-accent" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CandidateRegistration;
