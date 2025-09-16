import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, ShoppingBag } from "lucide-react";
import { useState } from "react";
import rexPackImg from "@/assets/rex-pack.jpg";
import reaperPackImg from "@/assets/reaper-pack.jpg";

// Mock data - in real app this would come from database
const products = [
  {
    id: "1",
    name: "Alpha Rex Pack",
    category: "Dino Packs",
    price: 15,
    description: "Dominate the Island with a perfect Alpha Rex and premium saddle",
    image: rexPackImg,
    features: [
      "Level 450 Alpha Rex",
      "Ascendant Rex Saddle (Armor: 124)",
      "50x Raw Mutton",
      "Premium Breeding Stats"
    ],
    isPopular: true,
    cashAppLink: "https://cash.app/$YourTag?amount=15&note=Alpha%20Rex%20Pack"
  },
  {
    id: "2",
    name: "Reaper King Bundle",
    category: "Reaper",
    price: 25,
    description: "Unleash hell with a perfect Reaper King setup",
    image: reaperPackImg,
    features: [
      "Level 450 Reaper King",
      "Perfect Breeding Stats",
      "Radiation Protection",
      "Element x100"
    ],
    cashAppLink: "https://cash.app/$YourTag?amount=25&note=Reaper%20King%20Bundle"
  },
  {
    id: "3",
    name: "Starter Advance Pack",
    category: "Advance Packs",
    price: 10,
    description: "Perfect for new survivors looking to get ahead fast",
    features: [
      "Level 105 Character",
      "Full Ascendant Gear Set",
      "100x Element",
      "Tek Engrams Unlocked"
    ],
    isPopular: true,
    cashAppLink: "https://cash.app/$YourTag?amount=10&note=Starter%20Advance%20Pack"
  },
  {
    id: "4",
    name: "Wyvern Squadron",
    category: "Dino Packs",
    price: 20,
    description: "Command the skies with multiple perfect wyverns",
    features: [
      "3x Level 450 Wyverns (Fire, Ice, Lightning)",
      "Ascendant Saddles for all",
      "Breeding Pairs Available",
      "Milk x50"
    ],
    cashAppLink: "https://cash.app/$YourTag?amount=20&note=Wyvern%20Squadron"
  },
  {
    id: "5",
    name: "Ultimate God Pack",
    category: "Bundles",
    price: 50,
    description: "Everything you need to become the apex survivor",
    features: [
      "All Dino Packs Included",
      "Level 105 Character",
      "All Tek Engrams",
      "Element x1000",
      "Base Starter Kit",
      "VIP Discord Role"
    ],
    isPopular: true,
    cashAppLink: "https://cash.app/$YourTag?amount=50&note=Ultimate%20God%20Pack"
  },
  {
    id: "6",
    name: "Tek Tier Advance",
    category: "Advance Packs",
    price: 18,
    description: "Master advanced technology instantly",
    features: [
      "All Tek Engrams Unlocked",
      "Element x500",
      "Tek Gear Set",
      "Tek Dino Collection"
    ],
    cashAppLink: "https://cash.app/$YourTag?amount=18&note=Tek%20Tier%20Advance"
  }
];

const categories = ["All", "Dino Packs", "Advance Packs", "Bundles", "Reaper"];

export function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        default: // popular
          return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      }
    });

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-cosmic">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <h1 className="font-cinzel font-bold text-4xl md:text-6xl text-glow-gold mb-4">
            ARK STORE
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-inter">
            Premium packs and items for the ultimate ARK experience. 
            All purchases are instant delivery via Discord.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 animate-slideInRight">
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card/50 border-border/50"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "epic" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="font-orbitron"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center justify-center space-x-4">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-card border border-border rounded-md px-3 py-1 text-sm font-orbitron"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-cinzel text-muted-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-16 text-center animate-fadeInUp">
          <div className="bg-card/50 border border-border/50 rounded-xl p-8 max-w-2xl mx-auto backdrop-blur-sm">
            <h3 className="font-cinzel font-bold text-2xl text-glow-gold mb-4">
              Custom Requests?
            </h3>
            <p className="text-muted-foreground mb-6 font-inter">
              Need something specific? Contact us on Discord for custom packs and special deals!
            </p>
            <Button variant="cosmic" size="lg">
              Contact Admin
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}