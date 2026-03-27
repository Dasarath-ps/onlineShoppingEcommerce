// app/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  CheckCircle,
} from "lucide-react";

// Types
interface Product {
  id: number;
  name: string;
  collection?: string; // ✅ make optional
  price: string;
  image: string;
  badge?: string;
  isBestseller?: boolean;
}

interface Article {
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

interface Boutique {
  city: string;
  address: string;
}

// Data
const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Midnight Silk Gown",
    collection: "Evening Collection",
    price: "$2,400",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    badge: "NEW",
  },
  {
    id: 2,
    name: "Velvet Rose Dress",
    collection: "Cocktail Collection",
    price: "$1,850",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
  },
  {
    id: 3,
    name: "Aurora Borealis",
    collection: "Haute Couture",
    price: "$4,200",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80",
    badge: "LIMITED",
  },
];

const newArrivals: Product[] = [
  {
    id: 4,
    name: "Crimson Velvet",
    price: "$1,650",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
  },
  {
    id: 5,
    name: "Pearl Essence",
    price: "$2,100",
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    isBestseller: true,
  },
  {
    id: 6,
    name: "Noir Sophisticate",
    price: "$1,920",
    image:
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80",
  },
  {
    id: 7,
    name: "Golden Hour",
    price: "$2,800",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
  },
  {
    id: 8,
    name: "Midnight Bloom",
    price: "$1,780",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
  },
];

const articles: Article[] = [
  {
    id: 1,
    category: "Fashion",
    date: "March 2024",
    title: "The Art of Evening Wear: A Modern Renaissance",
    excerpt:
      "Exploring how contemporary designers are reimagining classic silhouettes for the modern woman...",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
  },
  {
    id: 2,
    category: "Atelier",
    date: "March 2024",
    title: "Behind the Seams: Crafting the Perfect Gown",
    excerpt:
      "An exclusive look into the meticulous process of creating our signature silk evening gowns...",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
  },
];

const boutiques: Boutique[] = [
  { city: "Paris", address: "12 Rue de la Paix" },
  { city: "New York", address: "Madison Avenue" },
  { city: "London", address: "Bond Street" },
  { city: "Tokyo", address: "Ginza" },
];

// Components
const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(2);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? "bg-black/95" : "bg-black/80"} backdrop-blur-md border-b border-white/10`}
      >
        <div className="w-full px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="text-2xl font-serif tracking-widest text-[#D4AF37] font-semibold">
            LUMIÈRE
          </div>

          <div className="hidden md:flex space-x-12 text-sm tracking-widest uppercase">
            {["Collections", "New Arrivals", "Atelier", "Journal"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="relative hover:text-[#D4AF37] transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#D4AF37] after:transition-all hover:after:w-full"
                >
                  {item}
                </a>
              ),
            )}
          </div>

          <div className="flex items-center space-x-6">
            <button className="hover:text-[#D4AF37] transition-colors duration-300 p-2">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-[#D4AF37] transition-colors duration-300 relative p-2">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-black text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold text-[10px]">
                {cartCount}
              </span>
            </button>
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-black z-40 transform transition-transform duration-500 md:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl font-serif">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-8"
          >
            <X className="w-8 h-8" />
          </button>
          {["Collections", "New Arrivals", "Atelier", "Journal"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#D4AF37] transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&q=80"
          alt="Elegant evening dress"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-24 animate-fade-in">
        <div className="max-w-4xl">
          <p
            className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-6 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            Spring/Summer 2024
          </p>
          <h1
            className="font-serif text-5xl md:text-7xl lg:text-9xl leading-none mb-8 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            ETERNAL
            <br />
            <span className="italic text-[#D4AF37]">Elegance</span>
          </h1>
          <p
            className="text-gray-300 text-lg md:text-xl max-w-lg mb-12 font-light animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            Discover our curated collection of haute couture dresses, where
            timeless sophistication meets contemporary design.
          </p>
          <button
            className="group relative px-8 py-4 border border-[#D4AF37] text-[#D4AF37] overflow-hidden transition-all duration-300 hover:text-black animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="relative z-10 tracking-widest text-sm uppercase">
              Explore Collection
            </span>
            <div className="absolute inset-0 bg-[#D4AF37] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block animate-bounce">
        <div className="text-right">
          <p className="text-xs tracking-widest text-gray-400 mb-2">SCROLL</p>
          <div className="w-px h-16 bg-gradient-to-b from-[#D4AF37] to-transparent mx-auto" />
        </div>
      </div>
    </section>
  );
};

const Marquee: React.FC = () => {
  const items = [
    "Haute Couture",
    "Timeless Elegance",
    "Bespoke Tailoring",
    "Parisian Chic",
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap py-8 bg-neutral-900 border-y border-white/10">
      <div className="inline-block animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span
            key={index}
            className="mx-12 text-2xl font-serif text-[#D4AF37]/50"
          >
            {item}
            <span className="mx-12">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const FeaturedCollections: React.FC<{ onAddToCart: () => void }> = ({
  onAddToCart,
}) => {
  const [activeFilter, setActiveFilter] = useState("ALL");

  return (
    <section id="collections" className="py-24 px-6 lg:px-12 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <p className="text-[#D4AF37] tracking-widest text-sm uppercase mb-4">
              Curated Selection
            </p>
            <h2 className="font-serif text-4xl md:text-6xl">The Collections</h2>
          </div>
          <div className="mt-6 md:mt-0 flex space-x-4">
            {["ALL", "EVENING", "COCKTAIL"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 border text-sm tracking-widest transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-[#D4AF37] text-[#D4AF37]"
                    : "border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group cursor-pointer transition-all duration-500 hover:-translate-y-2 ${index === 1 ? "lg:mt-12" : ""}`}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={onAddToCart}
                    className="px-8 py-3 bg-white text-black tracking-widest text-sm uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Quick View
                  </button>
                </div>
                {product.badge && (
                  <div
                    className={`absolute top-4 right-4 text-black text-xs px-3 py-1 tracking-widest ${product.badge === "NEW" ? "bg-[#D4AF37]" : "border border-[#D4AF37] text-[#D4AF37]"}`}
                  >
                    {product.badge}
                  </div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-serif text-2xl mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{product.collection}</p>
                </div>
                <p className="text-[#D4AF37] font-serif text-xl">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Atelier: React.FC = () => {
  const stats = [
    { value: "100+", label: "Hours of Work" },
    { value: "15", label: "Artisans" },
    { value: "1890", label: "Since" },
  ];

  return (
    <section id="atelier" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
          alt="Atelier background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="Dressmaking process"
                className="w-full shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-[#D4AF37]/30 hidden lg:block" />
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#D4AF37]/10 hidden lg:block" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[#D4AF37] tracking-widest text-sm uppercase mb-6">
              The Atelier
            </p>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
              Crafted with
              <br />
              <span className="italic text-[#D4AF37]">Precision</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
              Each LUMIÈRE dress is a masterpiece of craftsmanship, requiring
              over 100 hours of meticulous handwork. Our atelier in Paris brings
              together the finest artisans, combining traditional techniques
              with contemporary innovation.
            </p>
            <div className="grid grid-cols-3 gap-8 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-3xl text-[#D4AF37] mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs tracking-widest text-gray-400 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <button className="group flex items-center space-x-4 text-[#D4AF37] hover:text-white transition-colors duration-300">
              <span className="tracking-widest text-sm uppercase">
                Discover Our Process
              </span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const NewArrivals: React.FC<{ onAddToCart: () => void }> = ({
  onAddToCart,
}) => {
  return (
    <section id="new-arrivals" className="py-24 bg-neutral-950 overflow-hidden">
      <div className="px-6 lg:px-12 mb-12">
        <p className="text-[#D4AF37] tracking-widest text-sm uppercase mb-4">
          Just Arrived
        </p>
        <h2 className="font-serif text-4xl md:text-6xl">New Arrivals</h2>
      </div>

      <div className="flex space-x-6 overflow-x-auto pb-8 px-6 lg:px-12 scrollbar-hide snap-x snap-mandatory">
        {newArrivals.map((product) => (
          <div
            key={product.id}
            className="flex-none w-80 snap-center group cursor-pointer"
          >
            <div className="relative aspect-[3/4] mb-4 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {product.isBestseller && (
                <div className="absolute top-4 left-4 bg-[#D4AF37] text-black text-xs px-2 py-1">
                  BESTSELLER
                </div>
              )}
              <button
                onClick={onAddToCart}
                className="absolute bottom-4 left-4 right-4 py-3 bg-white text-black text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
              >
                Add to Bag
              </button>
            </div>
            <h3 className="font-serif text-xl mb-1">{product.name}</h3>
            <p className="text-[#D4AF37]">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Journal: React.FC = () => {
  return (
    <section id="journal" className="py-24 px-6 lg:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] tracking-widest text-sm uppercase mb-4">
            The Journal
          </p>
          <h2 className="font-serif text-4xl md:text-6xl">Latest Stories</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[16/9] mb-6">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center space-x-4 mb-3 text-xs tracking-widest text-gray-400 uppercase">
                <span>{article.category}</span>
                <span className="w-1 h-1 bg-[#D4AF37] rounded-full" />
                <span>{article.date}</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                {article.title}
              </h3>
              <p className="text-gray-400 line-clamp-2">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Welcome to LUMIÈRE");
    setEmail("");
  };

  return (
    <section className="py-24 px-6 lg:px-12 bg-neutral-950 border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-5xl mb-6">
          Join the Inner Circle
        </h2>
        <p className="text-gray-400 mb-8 font-light">
          Be the first to discover new collections, exclusive events, and
          personalized styling advice.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="flex-1 px-6 py-4 bg-transparent border border-white/20 focus:border-[#D4AF37] outline-none transition-colors duration-300 text-white placeholder-gray-500 focus:ring-1 focus:ring-[#D4AF37]"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-[#D4AF37] text-black tracking-widest text-sm uppercase font-semibold hover:bg-white transition-colors duration-300"
          >
            Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-6">
          By subscribing, you agree to our Privacy Policy.
        </p>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
  ];

  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="text-2xl font-serif tracking-widest text-[#D4AF37] font-semibold mb-6">
              LUMIÈRE
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Defining elegance since 1890. Our commitment to exceptional
              craftsmanship and timeless design continues to inspire women
              around the world.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6">
              Collections
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                "Evening Gowns",
                "Cocktail Dresses",
                "Wedding Couture",
                "Accessories",
                "Lookbook",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6">
              Client Care
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                "Contact Us",
                "Shipping & Returns",
                "Size Guide",
                "Care Instructions",
                "Book Appointment",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6">
              Boutiques
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {boutiques.map((boutique) => (
                <li key={boutique.city}>
                  {boutique.city} — {boutique.address}
                </li>
              ))}
              <li>
                <a href="#" className="text-[#D4AF37] hover:underline">
                  View All Locations
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 LUMIÈRE. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  {item}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

const Toast: React.FC<{ isVisible: boolean }> = ({ isVisible }) => {
  return (
    <div
      className={`fixed bottom-8 right-8 bg-white text-black px-6 py-4 shadow-2xl z-50 transform transition-transform duration-300 flex items-center space-x-3 ${isVisible ? "translate-y-0" : "translate-y-24"}`}
    >
      <CheckCircle className="w-5 h-5 text-green-600" />
      <span className="text-sm tracking-widest uppercase">
        Added to your collection
      </span>
    </div>
  );
};

// Main Page Component
const Home: React.FC = () => {
  const [cartCount, setCartCount] = useState(2);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <main className="font-sans bg-[#0a0a0a] text-white antialiased overflow-x-hidden">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@200;300;400;500;600&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .font-serif {
          font-family: "Cormorant Garamond", serif;
        }

        .font-sans {
          font-family: "Montserrat", sans-serif;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
        }

        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>

      <Navbar />
      <Hero />
      <Marquee />
      <FeaturedCollections onAddToCart={handleAddToCart} />
      <Atelier />
      <NewArrivals onAddToCart={handleAddToCart} />
      <Journal />
      <Newsletter />
      <Footer />
      <Toast isVisible={showToast} />
    </main>
  );
};

export default Home;
