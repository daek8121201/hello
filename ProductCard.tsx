import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Zap, Crown, Shield } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image?: string;
  features?: string[];
  isPopular?: boolean;
  cashAppLink: string;
}

export function ProductCard({
  name,
  category,
  price,
  description,
  image,
  features = [],
  isPopular = false,
  cashAppLink
}: ProductCardProps) {
  const { storeSettings } = useAdmin();
  
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "dino packs":
        return "🦖";
      case "advance packs":
        return "⚡";
      case "bundles":
        return "📦";
      case "reaper":
        return "💀";
      default:
        return "🎮";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "dino packs":
        return "text-glow-gold";
      case "advance packs":
        return "text-glow-purple";
      case "bundles":
        return "text-glow-cyan";
      case "reaper":
        return "text-destructive";
      default:
        return "text-foreground";
    }
  };

  return (
    <Card className="group relative overflow-hidden bg-card/90 border-border/50 hover-lift animate-fadeInUp backdrop-blur-sm">
      {/* Product Image */}
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>
      )}

      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-gradient-gold text-black font-orbitron font-bold animate-glow">
            <Crown className="w-3 h-3 mr-1" />
            Popular
          </Badge>
        </div>
      )}

      {/* Category Icon */}
      <div className="absolute top-3 left-3 z-10">
        <div className="w-8 h-8 rounded-lg bg-muted/80 flex items-center justify-center text-lg backdrop-blur-sm">
          {getCategoryIcon(category)}
        </div>
      </div>

      <CardHeader className={image ? "pt-6" : "pt-12"}>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline" className={`font-orbitron ${getCategoryColor(category)}`}>
            {category}
          </Badge>
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4 text-gold" />
            <span className="text-sm text-muted-foreground">Instant</span>
          </div>
        </div>
        <CardTitle className="font-cinzel text-xl group-hover:text-glow-gold transition-all duration-300">
          {name}
        </CardTitle>
        <p className="text-muted-foreground text-sm font-inter">
          {description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Features */}
        {features.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-orbitron font-bold text-gold flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Includes:
            </h4>
            <ul className="space-y-1">
              {features.slice(0, 3).map((feature, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-center">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
              {features.length > 3 && (
                <li className="text-sm text-gold">
                  +{features.length - 3} more items...
                </li>
              )}
            </ul>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div>
            <span className="text-2xl font-bold text-glow-gold font-orbitron">
              ${price}
            </span>
            <span className="text-sm text-muted-foreground ml-1">USD</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button 
          variant="epic" 
          className="flex-1 group"
          onClick={() => window.open(cashAppLink || `${storeSettings.cashAppLink}?amount=${price}&note=${encodeURIComponent(name)}`, '_blank')}
        >
          <ExternalLink className="w-4 h-4 mr-2 group-hover:animate-pulse" />
          Cash App
        </Button>
        <Button 
          variant="cosmic" 
          className="flex-1 group"
          onClick={() => window.open(`${storeSettings.paypalLink}/${price}`, '_blank')}
        >
          <ExternalLink className="w-4 h-4 mr-2 group-hover:animate-pulse" />
          PayPal
        </Button>
      </CardFooter>
    </Card>
  );
}