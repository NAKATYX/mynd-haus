import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/MainLayout";
import Dashboard from "./pages/Dashboard";
import Guilds from "./pages/Guilds";
import Quests from "./pages/Quests";
import Collaborations from "./pages/Collaborations";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/guilds" element={<Guilds />} />
            <Route path="/quests" element={<Quests />} />
            <Route path="/collaborations" element={<Collaborations />} />
            <Route path="/treasury" element={<div className="p-6"><h1 className="text-2xl font-bold">Treasury Coming Soon</h1></div>} />
            <Route path="/profile" element={<div className="p-6"><h1 className="text-2xl font-bold">Profile Coming Soon</h1></div>} />
            <Route path="/toolkits" element={<div className="p-6"><h1 className="text-2xl font-bold">Toolkits Coming Soon</h1></div>} />
            <Route path="/leaderboard" element={<div className="p-6"><h1 className="text-2xl font-bold">Leaderboard Coming Soon</h1></div>} />
            <Route path="/explore" element={<div className="p-6"><h1 className="text-2xl font-bold">Explore Coming Soon</h1></div>} />
            <Route path="/zk-credentials" element={<div className="p-6"><h1 className="text-2xl font-bold">ZK Credentials Coming Soon</h1></div>} />
            <Route path="/bridge" element={<div className="p-6"><h1 className="text-2xl font-bold">Cross-Chain Bridge Coming Soon</h1></div>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
