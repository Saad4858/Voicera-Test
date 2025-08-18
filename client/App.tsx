import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import CallLogs from "./pages/CallLogs";
import AgentManagement from "./pages/AgentManagement";
import TestAgent from "./pages/TestAgent";
import AgentConfiguration from "./pages/AgentConfiguration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Main Application Routes */}
          <Route
            path="/"
            element={
              <Layout>
                <Dashboard />
              </Layout>
            }
          />
          <Route
            path="/bookings"
            element={
              <Layout>
                <Bookings />
              </Layout>
            }
          />
          <Route
            path="/call-logs"
            element={
              <Layout>
                <CallLogs />
              </Layout>
            }
          />
          <Route
            path="/agent-management"
            element={
              <Layout>
                <AgentManagement />
              </Layout>
            }
          />
          <Route
            path="/test-agent"
            element={
              <Layout>
                <TestAgent />
              </Layout>
            }
          />

          {/* Agent Configuration - Full Screen */}
          <Route path="/agent-configuration" element={<AgentConfiguration />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <Layout>
                <NotFound />
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
