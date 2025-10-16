import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CandidateRegistration from "./pages/CandidateRegistration";
import CreatePassword from "./pages/CreatePassword";
import AdmissionType from "./pages/AdmissionType";
import CourseSelection from "./pages/CourseSelection";
import EnemScores from "./pages/EnemScores";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/criar-senha" element={<CreatePassword />} />
          <Route path="/tipo-ingresso" element={<AdmissionType />} />
          <Route path="/selecao-curso" element={<CourseSelection />} />
          <Route path="/notas-enem" element={<EnemScores />} />
          <Route path="/candidato" element={<CandidateRegistration />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
