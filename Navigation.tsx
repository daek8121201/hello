import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag, Shield, Info, MessageCircle, Settings } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { storeSettings } = useAdmin();

  const navItems = [
    { id: "home", label: "Home", icon: ShoppingBag },
    { id: "shop", label: "Shop", icon: ShoppingBag },
    { id: "rules", label: "Rules", icon: Shield },
    { id: "info", label: "Server Info", icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer hover-glow"
            onClick={() => onNavigate("home")}
          >
            <div className="w-8 h-8 bg-gradient-gold rounded-lg flex items-center justify-center glow-gold">
              <ShoppingBag className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="font-cinzel font-bold text-lg text-glow-gold">
                {storeSettings.storeName.split(' | ')[0]}
              </h1>
              <p className="text-xs text-muted-foreground font-orbitron">
                {storeSettings.storeName.split(' | ').slice(1).join(' | ')}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-gold text-black glow-gold"
                      : "text-foreground hover:text-gold hover:bg-muted/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-orbitron">{item.label}</span>
                </button>
              );
            })}
            
            <Button 
              variant="neon" 
              size="sm"
              onClick={() => onNavigate("admin")}
              className="font-orbitron"
            >
              <Settings className="w-4 h-4 mr-2" />
              Admin
            </Button>
            
            <Button 
              variant="epic" 
              size="sm" 
              className="ml-4"
              onClick={() => window.open(storeSettings.discordLink, "_blank")}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Discord
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/50 py-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-gold text-black glow-gold"
                        : "text-foreground hover:text-gold hover:bg-muted/50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-orbitron">{item.label}</span>
                  </button>
                );
              })}
              
              <Button 
                variant="neon" 
                size="sm"
                onClick={() => {
                  onNavigate("admin");
                  setIsMenuOpen(false);
                }}
                className="font-orbitron mt-4"
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin
              </Button>
              
              <Button 
                variant="epic" 
                size="sm" 
                className="mt-2"
                onClick={() => {
                  window.open(storeSettings.discordLink, "_blank");
                  setIsMenuOpen(false);
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Discord Server
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}