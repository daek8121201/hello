import { Shield, AlertTriangle, Crown, Users, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ruleCategories = [
  {
    title: "General Server Rules",
    icon: Shield,
    color: "text-glow-gold",
    rules: [
      "No griefing or harassment of other players",
      "Respect all tribe members and admins", 
      "English only in global chat",
      "No spamming or excessive caps in chat",
      "Report bugs and exploits to admins immediately",
      "No real money trading outside official store"
    ]
  },
  {
    title: "PvP Guidelines", 
    icon: Zap,
    color: "text-glow-purple",
    rules: [
      "No foundation wiping or excessive griefing",
      "Raid cooldown: 24 hours between raids on same tribe",
      "No blocking of caves, obelisks, or spawn points",
      "Offline raiding is allowed but discouraged",
      "No killing passive tames without reason",
      "Clean up after raids - don't leave mess"
    ]
  },
  {
    title: "Building & Claiming",
    icon: Users,
    color: "text-glow-cyan",
    rules: [
      "Max 3 bases per tribe on each map",
      "No building on metal/crystal/obsidian spawns",
      "Pillaring allowed for protection, not griefing",
      "Auto-demolish after 7 days of inactivity",
      "Leave room for other players to build",
      "No massive lag-inducing structures"
    ]
  },
  {
    title: "Violations & Punishments",
    icon: AlertTriangle,
    color: "text-destructive",
    rules: [
      "1st Warning: Verbal warning + explanation",
      "2nd Warning: 24 hour temp ban",
      "3rd Warning: 7 day temp ban", 
      "Major violations: Immediate permanent ban",
      "Appeals can be made on Discord",
      "Admin decisions are final"
    ]
  }
];

export function Rules() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-cosmic">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="w-12 h-12 text-glow-gold" />
            <h1 className="font-cinzel font-bold text-4xl md:text-6xl text-glow-gold">
              SERVER RULES
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter">
            Follow these guidelines to ensure a great experience for all survivors on VARG Fibercraft.
          </p>
          <div className="mt-6">
            <Badge className="bg-gradient-gold text-black font-orbitron font-bold text-lg px-4 py-2">
              <Crown className="w-4 h-4 mr-2" />
              Last Updated: September 2024
            </Badge>
          </div>
        </div>

        {/* Rules Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {ruleCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index} 
                className="bg-card/90 border-border/50 hover-lift animate-fadeInUp backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 font-cinzel">
                    <IconComponent className={`w-6 h-6 ${category.color}`} />
                    <span className={category.color}>{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.rules.map((rule, ruleIndex) => (
                      <li key={ruleIndex} className="flex items-start space-x-3 font-inter">
                        <span className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Important Notice */}
        <div className="max-w-4xl mx-auto animate-slideInRight">
          <Card className="bg-gradient-purple/20 border-purple/50 glow-purple">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3 font-cinzel text-glow-purple">
                <AlertTriangle className="w-6 h-6" />
                Important Notice
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-inter">
              <p className="text-foreground">
                <strong>Admin Discretion:</strong> Admins reserve the right to make judgment calls on situations not explicitly covered in these rules. 
                The goal is to maintain a fun, fair environment for all players.
              </p>
              <p className="text-foreground">
                <strong>Rule Changes:</strong> Rules may be updated as needed. Major changes will be announced in Discord. 
                It's your responsibility to stay updated on current rules.
              </p>
              <p className="text-foreground">
                <strong>Reporting:</strong> Use Discord tickets to report rule violations with evidence (screenshots/video). 
                False reports may result in punishment.
              </p>
              <div className="pt-4 border-t border-border/50">
                <p className="text-center text-gold font-orbitron font-bold">
                  Questions? Ask admins in Discord - we're here to help!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}