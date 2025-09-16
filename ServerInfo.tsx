import { Server, Users, Zap, Map, Clock, Cpu, Wifi, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const serverStats = [
  { label: "Server Uptime", value: "24/7", icon: Clock, color: "text-glow-gold" },
  { label: "Max Players", value: "70", icon: Users, color: "text-glow-purple" },
  { label: "Current Online", value: "42", icon: Wifi, color: "text-glow-cyan" },
  { label: "Cluster Size", value: "5 Maps", icon: Map, color: "text-glow-gold" },
];

const serverSettings = [
  { setting: "Experience Multiplier", value: "1000x" },
  { setting: "Taming Speed", value: "50x" },
  { setting: "Harvesting", value: "25x" },
  { setting: "Maturation", value: "50x" },
  { setting: "Egg Hatch Speed", value: "100x" },
  { setting: "Mating Interval", value: "0.01x" },
  { setting: "Max Player Level", value: "105" },
  { setting: "Max Dino Level", value: "450" },
];

const mapRotation = [
  { name: "The Island", status: "Current", season: "Cave of the Massive", color: "bg-gradient-gold" },
  { name: "Scorched Earth", status: "Next", season: "Cave of the Skylord", color: "bg-gradient-purple" },
  { name: "Aberration", status: "Upcoming", season: "Cave of the Lost", color: "bg-gradient-cosmic" },
  { name: "Extinction", status: "Upcoming", season: "Cave of the Titan", color: "bg-muted" },
  { name: "Genesis", status: "Upcoming", season: "Cave of Origins", color: "bg-muted" },
];

export function ServerInfo() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-cosmic">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Server className="w-12 h-12 text-glow-gold" />
            <h1 className="font-cinzel font-bold text-4xl md:text-6xl text-glow-gold">
              SERVER INFO
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter">
            Everything you need to know about VARG Fibercraft servers and current events.
          </p>
        </div>

        {/* Server Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-slideInRight">
          {serverStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="bg-card/90 border-border/50 hover-lift text-center backdrop-blur-sm">
                <CardContent className="pt-6">
                  <IconComponent className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold font-orbitron text-glow-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-inter">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Current Season */}
          <Card className="bg-gradient-gold/20 border-gold/50 glow-gold animate-fadeInUp">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3 font-cinzel text-glow-gold">
                <Crown className="w-6 h-6" />
                Cave of the Season
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-inter">
              <div className="text-center">
                <h3 className="text-2xl font-bold font-cinzel text-glow-gold mb-2">
                  CAVE OF THE MASSIVE
                </h3>
                <Badge className="bg-gradient-purple text-foreground font-orbitron mb-4">
                  The Island - Active Now
                </Badge>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-gold" />
                  Special loot drops with exclusive items
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-gold" />
                  Double XP weekends
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-gold" />
                  Exclusive cave boss battles
                </li>
                <li className="flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-gold" />
                  Legendary artifact rewards
                </li>
              </ul>
              <div className="pt-4 border-t border-gold/50">
                <p className="text-center text-sm text-gold">
                  Season ends: October 15th, 2024
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Server Settings */}
          <Card className="bg-card/90 border-border/50 animate-fadeInUp backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3 font-cinzel text-glow-purple">
                <Cpu className="w-6 h-6" />
                Server Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 font-inter">
                {serverSettings.map((setting, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">{setting.setting}</span>
                    <Badge variant="outline" className="font-orbitron text-gold">
                      {setting.value}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Rotation */}
        <Card className="bg-card/90 border-border/50 mb-12 animate-slideInRight backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3 font-cinzel text-glow-cyan">
              <Map className="w-6 h-6" />
              Map Rotation & Wipe Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {mapRotation.map((map, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border border-border/50 text-center hover-lift ${map.color}`}
                >
                  <h4 className="font-cinzel font-bold mb-2">{map.name}</h4>
                  <Badge 
                    className={`mb-2 font-orbitron ${
                      map.status === "Current" 
                        ? "bg-gradient-gold text-black" 
                        : map.status === "Next"
                        ? "bg-gradient-purple text-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {map.status}
                  </Badge>
                  <p className="text-sm text-muted-foreground font-inter">{map.season}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-muted-foreground font-inter mb-4">
                Maps rotate every 2 months. Wipe notifications sent 1 week in advance.
              </p>
              <Button variant="cosmic">
                View Wipe Calendar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Connection Info */}
        <Card className="bg-gradient-purple/20 border-purple/50 glow-purple animate-fadeInUp">
          <CardHeader>
            <CardTitle className="flex items-center space-x-3 font-cinzel text-glow-purple">
              <Wifi className="w-6 h-6" />
              Connection Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 font-inter">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-orbitron font-bold text-gold mb-2">Server Details</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Server Name:</strong> VARG Fibercraft 1000x | ASE | CA</p>
                  <p><strong>Region:</strong> North America (West Coast)</p>
                  <p><strong>Cluster:</strong> Cross-ARK transfers enabled</p>
                  <p><strong>Mods:</strong> S+ Structures Plus, Awesome Spyglass</p>
                </div>
              </div>
              <div>
                <h4 className="font-orbitron font-bold text-gold mb-2">How to Connect</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>1. Open ARK: Survival Evolved</p>
                  <p>2. Go to "Join ARK" → "Unofficial"</p>
                  <p>3. Search for "VARG Fibercraft"</p>
                  <p>4. Select server and join!</p>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-border/50 text-center">
              <Button variant="epic" size="lg">
                Join Discord for Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}