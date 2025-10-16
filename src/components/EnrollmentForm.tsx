import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const EnrollmentForm = () => {
  const [course, setCourse] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [campus, setCampus] = useState("");

  return (
    <div className="max-w-2xl mx-auto bg-primary/90 backdrop-blur-sm rounded-lg p-8 shadow-elevated">
      <h3 className="text-2xl md:text-3xl font-bold text-accent text-center mb-6">
        INSCREVA-SE!
      </h3>

      <div className="space-y-4">
        <Select value={course} onValueChange={setCourse}>
          <SelectTrigger className="w-full h-14 bg-muted text-muted-foreground text-base font-medium">
            <SelectValue placeholder="SELECIONE UM CURSO" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="administracao">Administração</SelectItem>
            <SelectItem value="direito">Direito</SelectItem>
            <SelectItem value="engenharia">Engenharia</SelectItem>
            <SelectItem value="medicina">Medicina</SelectItem>
            <SelectItem value="pedagogia">Pedagogia</SelectItem>
          </SelectContent>
        </Select>

        <Select value={state} onValueChange={setState}>
          <SelectTrigger className="w-full h-14 bg-muted text-muted-foreground text-base font-medium">
            <SelectValue placeholder="SELECIONE UM ESTADO" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="sp">São Paulo</SelectItem>
            <SelectItem value="rj">Rio de Janeiro</SelectItem>
            <SelectItem value="mg">Minas Gerais</SelectItem>
            <SelectItem value="ba">Bahia</SelectItem>
            <SelectItem value="rs">Rio Grande do Sul</SelectItem>
          </SelectContent>
        </Select>

        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="w-full h-14 bg-muted text-muted-foreground text-base font-medium">
            <SelectValue placeholder="SELECIONE UMA CIDADE" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="saopaulo">São Paulo</SelectItem>
            <SelectItem value="campinas">Campinas</SelectItem>
            <SelectItem value="santos">Santos</SelectItem>
            <SelectItem value="sorocaba">Sorocaba</SelectItem>
          </SelectContent>
        </Select>

        <Select value={campus} onValueChange={setCampus}>
          <SelectTrigger className="w-full h-14 bg-muted text-muted-foreground text-base font-medium">
            <SelectValue placeholder="SELECIONE UM POLO/CAMPUS" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="paulista">Av. Paulista</SelectItem>
            <SelectItem value="marques">Marquês de São Vicente</SelectItem>
            <SelectItem value="vergueiro">Vergueiro</SelectItem>
            <SelectItem value="tatuape">Tatuapé</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
