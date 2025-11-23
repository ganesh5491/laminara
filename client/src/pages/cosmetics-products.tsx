// src/pages/cosmetics-products.tsx
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Sparkles,
  Search,
  Heart,
  ShoppingCart,
  Eye,
  ArrowRight,
  Droplet,
  Leaf,
  TestTube,
  Shield,
} from "lucide-react";

/* ---------------------------
   SAMPLE PRODUCT DATA
   --------------------------- */
const cosmeticsProducts = [
  {
    id: 101,
    name: "Liminara Vita C Serum",
    skinType: ["dry", "normal"],
    concern: ["Dullness", "Pigmentation"],
    benefit: "Boosts radiance, reduces pigmentation",
    price: "₹799",
    category: "Serums",
    texture: "serum",
    activeIngredient: ["Niacinamide (Vitamin B3)", "Vitamin C"],
    dermatologyTested: true,
    collection: "Clinical",
  },
  {
    id: 102,
    name: "Hydrating Face Cream",
    skinType: ["dry", "normal"],
    concern: ["Dryness"],
    benefit: "Deep hydration, 24-hour moisture lock",
    price: "₹649",
    category: "Face Care",
    texture: "cream",
    activeIngredient: ["Hyaluronic Acid"],
    dermatologyTested: true,
    collection: "Everyday",
  },
  {
    id: 103,
    name: "Anti-Aging Night Cream",
    skinType: ["dry", "normal", "combination"],
    concern: ["Fine Lines"],
    benefit: "Reduces wrinkles, firms skin overnight",
    price: "₹1,299",
    category: "Face Care",
    texture: "cream",
    activeIngredient: ["Retinol", "Peptides"],
    dermatologyTested: true,
    collection: "Clinical",
  },
  {
    id: 104,
    name: "Organic Aloe Gel",
    skinType: ["dry", "normal", "oily", "combination"],
    concern: ["Sensitivity", "Redness"],
    benefit: "Soothes irritation, natural healing",
    price: "₹399",
    category: "Face Care",
    texture: "gel",
    activeIngredient: [],
    dermatologyTested: true,
    collection: "Organic",
  },
  {
    id: 105,
    name: "Hair Growth Serum",
    skinType: [],
    concern: [],
    benefit: "Stimulates growth, reduces hair fall",
    price: "₹899",
    category: "Hair Care",
    texture: "serum",
    activeIngredient: [],
    dermatologyTested: true,
    collection: "Clinical",
  },
  {
    id: 106,
    name: "Nourishing Hair Oil",
    skinType: [],
    concern: ["Dryness"],
    benefit: "Deep conditioning, strengthens roots",
    price: "₹549",
    category: "Hair Care",
    texture: "oil",
    activeIngredient: [],
    dermatologyTested: true,
    collection: "Organic",
  },
];

/* ---------------------------
   Skin Finder Quiz
   - calls onComplete(filters)
   --------------------------- */
function SkinFinderQuiz({ onComplete }: { onComplete: (filters: any) => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    {
      question: "What's your primary skin concern?",
      options: ["Dryness", "Oiliness", "Aging", "Pigmentation", "Sensitivity"],
    },
    {
      question: "How does your skin feel by midday?",
      options: ["Tight & Dry", "Oily T-zone", "Balanced", "Flaky patches"],
    },
    {
      question: "How often do you experience breakouts?",
      options: ["Rarely", "Occasionally", "Frequently", "Never"],
    },
  ];

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [`q${step}`]: answer };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // map quiz answers to filters and call onComplete
      const filters: any = {
        concerns: [],
        skinType: "",
        sensitive: false,
        ingredient: [],
      };

      const primary = newAnswers.q0;
      if (primary === "Dryness") {
        filters.concerns.push("Dryness");
        filters.ingredient.push("Hyaluronic Acid");
      } else if (primary === "Oiliness") {
        filters.skinType = "oily";
        filters.ingredient.push("Niacinamide (Vitamin B3)");
      } else if (primary === "Aging") {
        filters.concerns.push("Fine Lines");
        filters.ingredient.push("Retinol", "Peptides");
      } else if (primary === "Pigmentation") {
        filters.concerns.push("Pigmentation", "Dullness");
        filters.ingredient.push("Vitamin C", "Niacinamide (Vitamin B3)");
      } else if (primary === "Sensitivity") {
        filters.concerns.push("Sensitivity", "Redness");
        filters.sensitive = true;
      }

      const mid = newAnswers.q1;
      if (mid === "Tight & Dry") filters.skinType = "dry";
      if (mid === "Oily T-zone") filters.skinType = "combination";
      if (mid === "Balanced") filters.skinType = "normal";
      if (mid === "Flaky patches") {
        filters.skinType = "dry";
        if (!filters.concerns.includes("Dryness")) filters.concerns.push("Dryness");
      }

      onComplete(filters);
    }
  };

  return (
    <div className="space-y-6">
      {step < questions.length ? (
        <>
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${i <= step ? "bg-pink-600" : "bg-gray-200"}`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Question {step + 1} of {questions.length}
            </p>
          </div>

          <h3 className="text-xl font-semibold mb-4">{questions[step].question}</h3>

          <div className="grid gap-3">
            {questions[step].options.map((option, i) => (
              <Button
                key={i}
                variant="outline"
                className="justify-start text-left h-auto py-4 hover:border-pink-600 hover:bg-pink-50"
                onClick={() => handleAnswer(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-8">
          <Sparkles className="h-16 w-16 text-pink-600 mx-auto mb-4 animate-pulse" />
          <h3 className="text-2xl font-bold text-liminara-charcoal mb-4">Analyzing Your Profile...</h3>
          <p className="text-muted-foreground mb-6">We're finding the perfect products for your skin!</p>
        </div>
      )}
    </div>
  );
}

/* ---------------------------
   PrecisionSidebar (updated)
   --------------------------- */
function PrecisionSidebar({ onChange }: { onChange?: (filters: any) => void }) {
  const concernsOptions = ["Dullness", "Fine Lines", "Dryness", "Pigmentation", "Sensitivity", "Redness"];

  const textures = [
    { id: "serum", label: "Serum", icon: dropletIcon },
    { id: "cream", label: "Cream", icon: creamIcon },
    { id: "gel", label: "Gel", icon: gelIcon },
    { id: "oil", label: "Oil", icon: oilIcon },
  ];

  const ingredients = ["Niacinamide (Vitamin B3)", "Vitamin C", "Hyaluronic Acid", "Retinol", "Peptides"];

  const [selectedConcerns, setSelectedConcerns] = useState<Set<string>>(new Set());
  const [concernIndex, setConcernIndex] = useState(0);
  const [skinType, setSkinType] = useState<string>("");
  const [sensitive, setSensitive] = useState(false);
  const [texture, setTexture] = useState<string>("");
  const [selectedIngredient, setSelectedIngredient] = useState<string[]>([]);
  const [skinTypeValue, setSkinTypeValue] = useState<number>(50);

  const filters = useMemo(
    () => ({
      concerns: Array.from(selectedConcerns),
      concernIndex,
      skinType,
      sensitive,
      texture,
      ingredient: selectedIngredient,
      skinTypeValue,
    }),
    [selectedConcerns, concernIndex, skinType, sensitive, texture, selectedIngredient, skinTypeValue]
  );

  React.useEffect(() => onChange && onChange(filters), [filters, onChange]);

  function skinTypeFromValue(v: number) {
    if (v <= 24) return "dry";
    if (v <= 49) return "normal";
    if (v <= 74) return "combination";
    return "oily";
  }

  function toggleConcernByIndex(idx: number) {
    const clamped = Math.max(0, Math.min(concernsOptions.length - 1, idx));
    const option = concernsOptions[clamped];
    const newSet = new Set(selectedConcerns);
    newSet.has(option) ? newSet.delete(option) : newSet.add(option);
    setSelectedConcerns(newSet);
    setConcernIndex(clamped);
  }

  function handleConcernSliderChange(e: React.ChangeEvent<HTMLInputElement>) {
    const rounded = Math.round(Number(e.target.value));
    setConcernIndex(rounded);
  }

  // When releasing the slider, toggle the concern at current index
  function commitConcernIndex() {
    toggleConcernByIndex(concernIndex);
  }

  return (
    <div className="w-full md:w-80 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">SHOP WITH PRECISION</h3>
        <button
          onClick={() => {
            setSelectedConcerns(new Set());
            setSkinType("");
            setTexture("");
            setSensitive(false);
            setSelectedIngredient([]);
            setSkinTypeValue(50);
            setConcernIndex(0);
          }}
          className="text-pink-500 text-xs"
        >
          Clear All
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
        {/* Shop by Concern */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Concern</h4>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {concernsOptions.map((c, idx) => {
              const active = selectedConcerns.has(c);
              return (
                <motion.button
                  key={c}
                  onClick={() => toggleConcernByIndex(idx)}
                  whileTap={{ scale: 0.96 }}
                  className={`text-xs px-3 py-2 rounded-md border transition-all ${
                    active ? "bg-pink-600 text-white border-pink-600" : "bg-white text-gray-700 border-gray-300 hover:border-pink-400"
                  }`}
                >
                  {c}
                </motion.button>
              );
            })}
          </div>

          {/* Concern slider */}
          <div className="mb-3">
            <div className="text-[11px] text-gray-500 mb-2">
              Quick toggle: <span className="font-medium text-gray-700">{concernsOptions[concernIndex]}</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={concernsOptions.length - 1}
                step={1}
                value={concernIndex}
                onChange={handleConcernSliderChange}
                onMouseUp={commitConcernIndex}
                onTouchEnd={commitConcernIndex}
                className="w-full"
                aria-label="Concern selector"
              />
              <span className="text-xs w-10 text-right">
                {concernIndex + 1}/{concernsOptions.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {Array.from(selectedConcerns).length ? (
              Array.from(selectedConcerns).map((c) => (
                <span key={c} className="px-2 py-1 bg-pink-50 border border-pink-200 rounded-md">
                  {c}
                </span>
              ))
            ) : (
              <span className="text-gray-400">No concerns selected</span>
            )}
          </div>
        </section>

        {/* Shop By Skin Type */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Skin Type</h4>

          <div className="flex items-center gap-2 mb-2">
            <input
              type="range"
              min={0}
              max={100}
              value={skinTypeValue}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSkinTypeValue(v);
                setSkinType(skinTypeFromValue(v));
              }}
              className="w-full"
            />
            <span className="text-xs w-10 text-right">{skinTypeValue}</span>
          </div>

          <div className="flex gap-2 text-xs">
            {["dry", "normal", "combination", "oily"].map((type) => (
              <span key={type} className={`px-2 py-1 rounded-md ${skinType === type ? "bg-pink-50 border border-pink-200" : ""}`}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <span className="text-xs text-gray-600">Sensitive?</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={sensitive} onChange={() => setSensitive((p) => !p)} />
              <div className="w-10 h-6 bg-gray-200 rounded-full peer-checked:bg-pink-500 transition" />
            </label>
          </div>
        </section>

        {/* Texture */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Texture</h4>
          <div className="flex gap-3">
            {textures.map((t) => (
              <button
                key={t.id}
                onClick={() => setTexture(t.id)}
                className={`p-3 rounded-lg border transition ${texture === t.id ? "border-pink-300 bg-pink-50 text-pink-600" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
                title={t.label}
              >
                <div className="w-6 h-6">{t.icon()}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Active Ingredients */}
        <section>
          <h4 className="text-xs font-medium text-gray-600 mb-3">Active Ingredient</h4>
          <div className="flex flex-col gap-2 text-xs">
            {ingredients.map((ing) => (
              <label key={ing} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedIngredient.includes(ing)}
                  onChange={() => {
                    const updated = new Set(selectedIngredient);
                    updated.has(ing) ? updated.delete(ing) : updated.add(ing);
                    setSelectedIngredient(Array.from(updated));
                  }}
                  className="w-4 h-4"
                />
                <span className="text-xs text-gray-700">{ing}</span>
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ---------------------------
   Texture icons
   (simple inline svgs)
   --------------------------- */
function dropletIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <path d="M12 2s5 5 5 9a5 5 0 11-10 0c0-4 5-9 5-9z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function creamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function gelIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <rect x="4" y="6" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function oilIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <path d="M12 3c2 2 4 4.5 4 7a4 4 0 11-8 0c0-2.5 2-5 4-7z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* ---------------------------
   Main page
   --------------------------- */
export default function CosmeticsProducts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<any>({});
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // handle quiz results
  const handleQuizComplete = (quizFilters: any) => {
    setFilters(quizFilters);
    // close dialog (dialog uses controlled prop in this file)
    setTimeout(() => setIsQuizOpen(false), 300);
  };

  // filtered products based on sidebar filters + search
  const filteredProducts = cosmeticsProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesConcerns =
      !filters.concerns?.length || filters.concerns.some((concern: string) => product.concern.includes(concern));

    const matchesSkinType = !filters.skinType || product.skinType.includes(filters.skinType);

    const matchesSensitive = !filters.sensitive || product.skinType.includes("Sensitive Skin");

    const matchesTexture = !filters.texture || product.texture === filters.texture;

    const matchesIngredient =
      !filters.ingredient?.length || filters.ingredient.some((ing: string) => product.activeIngredient.includes(ing));

    return matchesSearch && matchesConcerns && matchesSkinType && matchesSensitive && matchesTexture && matchesIngredient;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Category Hero */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-pink-50/30 py-12 border-b  top-16 z-30 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-pink-100 rounded-xl">
                <Sparkles className="h-8 w-8 text-pink-600" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-liminara-charcoal">Skin-Smart Cosmetics</h1>
                <p className="text-sm text-muted-foreground">{filteredProducts.length} products available</p>
              </div>
            </div>

            <div>
              <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white">
                    <TestTube className="mr-2 h-5 w-5" />
                    Skin Finder Quiz
                  </Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">Skin Finder Quiz</DialogTitle>
                    <DialogDescription>Answer a few questions to find products perfect for your skin</DialogDescription>
                  </DialogHeader>

                  <SkinFinderQuiz onComplete={handleQuizComplete} />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <PrecisionSidebar onChange={setFilters} />

          <div className="flex-1">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search cosmetics..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="pl-12 py-6 text-lg"
                />
              </div>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.04 }}>
                  <Card className="p-6 hover-lift group h-full flex flex-col">
                    <div className="aspect-square bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                      <Sparkles className="h-20 w-20 text-pink-600" />
                      <div className="absolute top-3 right-3">
                        <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                          <Heart className="h-4 w-4 text-pink-600" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-2 mb-3 flex-wrap">
                      {product.dermatologyTested && (
                        <Badge variant="outline" className="border-green-600 text-green-700 text-xs">
                          <Shield className="h-3 w-3 mr-1" />
                          Derma Tested
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-liminara-charcoal mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-grow">{product.benefit}</p>

                    <div className="mb-4">
                      <Badge className="bg-gradient-to-r from-pink-600 to-purple-600 text-white">{product.collection} Collection</Badge>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-2xl font-bold text-pink-600">{product.price}</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="group/btn">
                          <Eye className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                        </Button>
                        <Button size="sm" className="bg-pink-600 hover:bg-pink-700">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>

                    <Link to={`/product/${product.id}`}>
                      <Button variant="ghost" className="w-full mt-3 group-hover:bg-pink-50">
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* No results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-liminara-charcoal mb-2">No products found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Collections section */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-display font-bold text-liminara-charcoal mb-4">Our Collections</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Clinical",
                icon: TestTube,
                description: "Advanced formulations with active ingredients for targeted skin concerns",
                color: "from-blue-500 to-blue-600",
                bgColor: "from-blue-50 to-blue-100",
              },
              {
                name: "Organic",
                icon: Leaf,
                description: "Natural, plant-based ingredients for gentle, sustainable skincare",
                color: "from-green-500 to-green-600",
                bgColor: "from-green-50 to-green-100",
              },
              {
                name: "Everyday",
                icon: Droplet,
                description: "Essential daily care products for all skin types and routines",
                color: "from-pink-500 to-pink-600",
                bgColor: "from-pink-50 to-pink-100",
              },
            ].map((collection, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <Card className={`p-8 hover-lift bg-gradient-to-br ${collection.bgColor}`}>
                  <div className={`inline-flex p-4 bg-gradient-to-br ${collection.color} rounded-2xl mb-6`}>
                    <collection.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-liminara-charcoal mb-3">{collection.name}</h3>
                  <p className="text-muted-foreground mb-6">{collection.description}</p>
                  <Button variant="outline" className="w-full group">
                    Explore {collection.name}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Transparency */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-100">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-100 rounded-xl">
                      <Shield className="h-8 w-8 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-liminara-charcoal">Safety First</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Patch Test Guidance</h3>
                      <p className="text-muted-foreground">
                        Always perform a patch test 24 hours before first use. Apply a small amount to your inner forearm and check for any reaction.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Cruelty-Free Commitment</h3>
                      <p className="text-muted-foreground">All Liminara cosmetics are 100% cruelty-free. We never test on animals and use only ethical suppliers.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-100 rounded-xl">
                      <TestTube className="h-8 w-8 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-liminara-charcoal">Transparency</h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Full Ingredient Lists</h3>
                      <p className="text-muted-foreground">Every product page includes complete INCI ingredient lists with explanations of key actives and their benefits.</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Dermatologist Tested</h3>
                      <p className="text-muted-foreground">All formulations undergo rigorous dermatological testing to ensure safety and efficacy for all skin types.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  View Full Ingredient Transparency Report
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
