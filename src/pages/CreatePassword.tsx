import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

const CreatePassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [validations, setValidations] = useState({
    hasLetter: false,
    hasNumber: false,
    hasValidLength: false,
  });

  useEffect(() => {
    setValidations({
      hasLetter: /[a-zA-Z]/.test(password),
      hasNumber: /\d/.test(password),
      hasValidLength: password.length >= 8 && password.length <= 40,
    });
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validations.hasLetter || !validations.hasNumber || !validations.hasValidLength) {
      return;
    }

    if (password !== confirmPassword) {
      alert("As senhas não correspondem");
      return;
    }

    // Navigate to admission type selection
    navigate("/tipo-ingresso");
  };

  const isFormValid = 
    validations.hasLetter && 
    validations.hasNumber && 
    validations.hasValidLength && 
    password === confirmPassword &&
    confirmPassword.length > 0;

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
        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-lg p-8 shadow-elevated">
            <div className="mb-8">
              <div className="w-12 h-1 bg-destructive mb-4"></div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Maria, crie uma senha
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Senha
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 text-base pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                  Confirme sua senha
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12 text-base pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="space-y-3 py-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={validations.hasLetter}
                    disabled
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label className="text-sm text-foreground">
                    Pelo menos uma letra.
                  </Label>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={validations.hasNumber}
                    disabled
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label className="text-sm text-foreground">
                    Pelo menos um número.
                  </Label>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={validations.hasValidLength}
                    disabled
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label className="text-sm text-foreground">
                    Tamanho entre 8 e 40 caracteres.
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={!isFormValid}
                className="w-full h-14 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg"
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

export default CreatePassword;
