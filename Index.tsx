import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Shop } from "@/pages/Shop";
import { Rules } from "@/pages/Rules";
import { ServerInfo } from "@/pages/ServerInfo";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminPanel } from "@/components/AdminPanel";
import { useAdmin } from "@/contexts/AdminContext";

const Index = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const { isAdminAuthenticated } = useAdmin();

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    // Smooth scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "shop":
        return <Shop />;
      case "rules":
        return <Rules />;
      case "info":
        return <ServerInfo />;
      case "admin":
        if (isAdminAuthenticated) {
          return <AdminPanel />;
        } else {
          return <AdminLogin onLoginSuccess={() => setCurrentPage("admin")} />;
        }
      default:
        return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-cosmic">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      {renderPage()}
      
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--gold)) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-gold rounded-full animate-pulse-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;
