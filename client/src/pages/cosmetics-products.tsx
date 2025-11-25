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
import { InteractiveCard } from "@/components/ui/InteractiveCard";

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

import c1 from "../../public/images/c1.jpg";
import c2 from "../../public/images/c2.jpg";
import c3 from "../../public/images/c3.jpg";
import c4 from "../../public/images/c4.jpg";
import c5 from "../../public/images/c5.jpg";
import c6 from "../../public/images/c6.jpg";

/* ------------------------------------
   Sample Product Data
------------------------------------ */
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
    image: c1,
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
    image: c2,
  },
  {
    id: 103,
    name: "Skincare Cream",
    skinType: ["dry", "normal", "combination"],
    concern: ["Fine Lines"],
    benefit: "Reduces wrinkles, firms skin overnight",
    price: "₹1,299",
    category: "Face Care",
    texture: "cream",
    activeIngredient: ["Retinol", "Peptides"],
    dermatologyTested: true,
    collection: "Clinical",
    image: c3,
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
    image: c4,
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
    image: c5,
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
    image: c6,
  },
];

/* ------------------------------------
   Skin Finder Quiz
------------------------------------ */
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
      if (mid === "Flaky patches") filters.skinType = "dry";

      onComplete(filters);
    }
  };

  return (
    <div className="space-y-6 w-full">
      {step < questions.length ? (
        <>
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              {questions.map((_, i) => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i <= step ? "bg-pink-600" : "bg-gray-200"}`} />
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
          <h3 className="text-2xl font-bold">Analyzing Your Profile...</h3>
          <p className="text-muted-foreground">We're finding the perfect products for your skin!</p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------
   Precision Sidebar
------------------------------------ */
function PrecisionSidebar({ onChange }: { onChange?: (filters: any) => void }) {
  const concernsOptions = ["Dullness", "Fine Lines", "Dryness", "Pigmentation", "Sensitivity", "Redness"];
  const ingredients = ["Niacinamide (Vitamin B3)", "Vitamin C", "Hyaluronic Acid", "Retinol", "Peptides"];

  const textures = [
    { id: "serum", label: "Serum", icon: dropletIcon },
    { id: "cream", label: "Cream", icon: creamIcon },
    { id: "gel", label: "Gel", icon: gelIcon },
    { id: "oil", label: "Oil", icon: oilIcon },
  ];

  const [selectedConcerns, setSelectedConcerns] = useState<Set<string>>(new Set());
  const [concernIndex, setConcernIndex] = useState(0);
  const [skinType, setSkinType] = useState("");
  const [sensitive, setSensitive] = useState(false);
  const [texture, setTexture] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState<string[]>([]);
  const [skinTypeValue, setSkinTypeValue] = useState(50);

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

  React.useEffect(() => onChange && onChange(filters), [filters]);

  function skinTypeFromValue(v: number) {
    if (v <= 24) return "dry";
    if (v <= 49) return "normal";
    if (v <= 74) return "combination";
    return "oily";
  }

  function toggleConcernByIndex(idx: number) {
    const option = concernsOptions[idx];
    const newSet = new Set(selectedConcerns);
    newSet.has(option) ? newSet.delete(option) : newSet.add(option);
    setSelectedConcerns(newSet);
    setConcernIndex(idx);
  }

  return (
    <div className="w-full lg:w-80 p-4 lg:sticky lg:top-24">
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
        {/* -------------------- Concern -------------------- */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Concern</h4>

          <div className="grid grid-cols-2 gap-2 mb-3">
            {concernsOptions.map((c, idx) => (
              <button
                key={c}
                onClick={() => toggleConcernByIndex(idx)}
                className={`text-xs px-3 py-2 rounded-md border transition ${selectedConcerns.has(c)
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-pink-400"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mb-3">
            <input
              type="range"
              min={0}
              max={concernsOptions.length - 1}
              step={1}
              value={concernIndex}
              onChange={(e) => setConcernIndex(Number(e.target.value))}
              onMouseUp={() => toggleConcernByIndex(concernIndex)}
              className="w-full"
            />
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {selectedConcerns.size ? (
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

        {/* -------------------- Skin Type -------------------- */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Skin Type</h4>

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

          <div className="flex gap-2 mt-2 text-xs">
            {["dry", "normal", "combination", "oily"].map((type) => (
              <span
                key={type}
                className={`px-2 py-1 rounded-md ${skinType === type ? "bg-pink-100 border border-pink-200" : "text-gray-500"
                  }`}
              >
                {type}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <span className="text-xs">Sensitive?</span>
            <input
              type="checkbox"
              checked={sensitive}
              onChange={() => setSensitive((p) => !p)}
              className="w-5 h-5"
            />
          </div>
        </section>

        {/* -------------------- Texture -------------------- */}
        <section className="mb-6 pb-6 border-b border-gray-200">
          <h4 className="text-xs font-medium text-gray-600 mb-3">Shop By Texture</h4>

          <div className="grid grid-cols-4 gap-3">
            {textures.map((t) => (
              <button
                key={t.id}
                onClick={() => setTexture(t.id)}
                className={`p-3 rounded-lg border transition ${texture === t.id
                  ? "border-pink-300 bg-pink-50 text-pink-600"
                  : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
              >
                <div className="w-6 h-6 mx-auto">{t.icon()}</div>
                <p className="text-[10px] mt-1 text-center">{t.label}</p>
              </button>
            ))}
          </div>
        </section>

        {/* -------------------- Ingredients -------------------- */}
        <section>
          <h4 className="text-xs font-medium text-gray-600 mb-3">Active Ingredient</h4>

          <div className="flex flex-col gap-2">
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
                />
                <span className="text-xs">{ing}</span>
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------
   Texture Icons
------------------------------------ */
function dropletIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2s5 5 5 9a5 5 0 11-10 0c0-4 5-9 5-9z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function creamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function gelIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="6" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function oilIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3c2 2 4 4.5 4 7a4 4 0 11-8 0c0-2.5 2-5 4-7z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* ------------------------------------
   MAIN PAGE — FULLY RESPONSIVE NOW
------------------------------------ */
function CosmeticsProducts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<any>({});
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const filteredProducts = cosmeticsProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesConcerns =
      !filters.concerns?.length || filters.concerns.some((c: string) => product.concern.includes(c));
    const matchesSkinType = !filters.skinType || product.skinType.includes(filters.skinType);
    const matchesTexture = !filters.texture || product.texture === filters.texture;
    const matchesIngredient =
      !filters.ingredient?.length || filters.ingredient.some((ing: string) => product.activeIngredient.includes(ing));

    return matchesSearch && matchesConcerns && matchesSkinType && matchesTexture && matchesIngredient;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* -------------------- Hero -------------------- */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-pink-50/30 py-10 border-b top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-pink-100 rounded-xl">
              <Sparkles className="h-8 w-8 text-pink-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Skin-Smart Cosmetics</h1>
              <p className="text-sm text-muted-foreground">{filteredProducts.length} products available</p>
            </div>
          </div>

          <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
            <DialogTrigger asChild>
              <Button className="bg-pink-600 hover:bg-pink-700 text-white w-auto">
                <TestTube className="mr-2 h-5 w-5" />
                Skin Finder Quiz
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md w-[90%]">
              <DialogHeader>
                <DialogTitle className="text-2xl">Skin Finder Quiz</DialogTitle>
                <DialogDescription>Find the best products for your skin</DialogDescription>
              </DialogHeader>
              <SkinFinderQuiz onComplete={(f) => {
                setFilters(f);
                setTimeout(() => setIsQuizOpen(false), 300);
              }} />
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* -------------------- Content -------------------- */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mobile Filters Button */}
        <div className="lg:hidden mb-4">
          <Dialog open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <DialogTrigger asChild>
              <Button className="bg-pink-600 hover:bg-pink-700 text-white w-auto">
                <Sparkles className="mr-2 h-5 w-5" />
                SHOP WITH PRECISION
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg w-[95%] max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-xl">SHOP WITH PRECISION</DialogTitle>
                <DialogDescription>Filter products by your preferences</DialogDescription>
              </DialogHeader>
              <PrecisionSidebar onChange={(f) => {
                setFilters(f);
              }} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* SIDEBAR - Desktop Only */}
          <div className="hidden lg:block">
            <PrecisionSidebar onChange={setFilters} />
          </div>

          {/* MAIN PRODUCTS */}
          <div className="flex-1">
            {/* SEARCH */}
            <div className="mb-6 w-full">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search cosmetics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-6 text-lg w-full"
                />
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                >
                  <InteractiveCard
                    InteractiveColor="#ec4899"
                    tailwindBgClass="bg-white"
                    className="h-full"
                    borderRadius="12px"
                    rotationFactor={0.3}
                  >
                    <Card className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
                      <div className="relative rounded-lg overflow-hidden bg-gray-50">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-52 object-cover"
                        />

                        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100">
                          <Heart className="h-4 w-4 text-pink-600" />
                        </button>
                      </div>

                      {product.dermatologyTested && (
                        <div className="mt-3">
                          <Badge variant="outline" className="border-green-600 text-green-700 text-xs">
                            <Shield className="h-3 w-3 mr-1" /> Derma Tested
                          </Badge>
                        </div>
                      )}

                      <h3 className="text-lg font-semibold mt-3">{product.name}</h3>
                      <Badge className="mt-2 mb-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white text-xs px-3 py-1 rounded-full">
                        {product.collection} Collection
                      </Badge>


                      <div className="flex items-center justify-between border-t pt-4">
                        <span className="text-xl font-bold text-pink-600">{product.price}</span>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>

                          <Button size="sm" className="bg-pink-600 hover:bg-pink-700">
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Add
                          </Button>
                        </div>
                      </div>

                      <Button variant="ghost" className="w-full mt-3 text-gray-600 hover:bg-gray-100">
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Card>

                  </InteractiveCard>
                </motion.div>
              ))}
            </div>

            {/* NO RESULTS */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CosmeticsProducts;
