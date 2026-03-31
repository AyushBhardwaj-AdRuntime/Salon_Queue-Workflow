import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Salons from "./pages/Salons";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CustomerCheckin from "./pages/CustomerCheckin";
import BookAppointment from "./pages/BookAppointment";
import QueueDisplay from "./pages/QueueDisplay";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const showBackButton = location.pathname !== "/";

  return (
    <>
      {showBackButton && (
        <div className="fixed right-4 bottom-4 z-50">
          <button
            onClick={() => navigate(-1)}
            className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-neutral-50"
          >
            ← Back
          </button>
        </div>
      )}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/salons" element={<Salons />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/checkin/:salonId" element={<CustomerCheckin />} />
        <Route path="/book/:salonId" element={<BookAppointment />} />
        <Route path="/display/:salonId" element={<QueueDisplay />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
