"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Loader, ShoppingBag } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function MarchePage() {
    const [products, setProducts] = useState(CATALOG_PRODUCTS); // Start with catalog
    const [sellerOffers, setSellerOffers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMarketData() {
            try {
                if (!supabase) return;

                // Fetch seller announcements to show in the market
                const { data: announcements, error } = await supabase
                    .from('announcements')
                    .select('*')
                    .eq('status', 'Approved') // Only approved listings
                    .order('created_at', { ascending: false });

                if (announcements) {
                    // Convert announcements to "Product" format for the card
                    const formattedOffers = announcements.map(a => ({
                        id: a.id,
                        name: `Poulet ${a.weight}kg`,
                        price: a.price,
                        description: `Vendu par ${a.breeder_name} à ${a.location}. Stock: ${a.available_count}`,
                        features: [a.location, `Stock: ${a.available_count}`, "Acheter au Vendeur"],
                        imageUrl: a.image_url || "/senegal_chicken_closeup.png",
                        sellerPhone: a.breeder_phone // Pass seller phone for direct contact
                    }));
                    setSellerOffers(formattedOffers);
                }
            } catch (err) {
                console.error("Fetch error:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchMarketData();
    }, []);

    return (
        <div className="min-h-screen bg-soft-cream selection:bg-brand-green selection:text-white">
            <Navbar />

            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-black uppercase text-rich-black mb-4 font-display">
                        Le Marché
                    </h1>
                    <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
                        Commandez nos poulets standards ou achetez directement aux éleveurs.
                    </p>
                </header>

                {/* SECTION 1: CATALOGUE OFFICIEL (Standard Weights) */}
                <section className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <ShoppingBag className="w-8 h-8 text-brand-green" />
                        <h2 className="text-2xl font-black uppercase text-rich-black">Catalogue Standard</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {/* SECTION 2: OFFRES DES ÉLEVEURS (Marketplace) */}
                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <Loader className="w-8 h-8 text-brand-orange" />
                        <h2 className="text-2xl font-black uppercase text-rich-black">Offres des Éleveurs</h2>
                    </div>

                    {loading ? (
                        <div className="py-10 text-center">
                            <Loader className="w-8 h-8 text-brand-orange animate-spin mx-auto mb-4" />
                            <p className="text-gray-400 font-bold uppercase tracking-widest">Chargement des offres...</p>
                        </div>
                    ) : sellerOffers.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {sellerOffers.map((offer) => (
                                <ProductCard key={offer.id} product={offer} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-10 rounded-3xl border border-gray-200 text-center">
                            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-lg font-bold text-gray-400">Aucune offre d'éleveur disponible pour le moment.</p>
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}

// CATALOGUE COMPLET (1.6kg -> 2.5kg)
const CATALOG_PRODUCTS = [
    {
        id: "poulet-1.6",
        name: "Poulet 1.6kg",
        price: 3000,
        description: "Poulet de chair standard, idéal pour les repas quotidiens.",
        features: ["Poids: 1.6kg", "Frais/Congelé", "Abattage Halal"],
        imageUrl: "/senegal_chicken_closeup.png"
    },
    {
        id: "poulet-1.8",
        name: "Poulet 1.8kg",
        price: 3300,
        description: "Le calibre le plus populaire. Chair tendre et savoureuse.",
        features: ["Poids: 1.8kg", "Best Seller", "Abattage Halal"],
        imageUrl: "/senegal_chicken_closeup.png"
    },
    {
        id: "poulet-2.0",
        name: "Poulet 2.0kg",
        price: 3600,
        description: "Gros poulet pour les familles nombreuses ou les fêtes.",
        features: ["Poids: 2.0kg", "Gros Calibre", "Abattage Halal"],
        imageUrl: "/senegal_chicken_closeup.png"
    },
    {
        id: "poulet-2.2",
        name: "Poulet 2.2kg",
        price: 3900,
        description: "Très gros poulet, excellent pour les rôtis.",
        features: ["Poids: 2.2kg", "Premium", "Abattage Halal"],
        imageUrl: "/senegal_chicken_closeup.png"
    },
    {
        id: "poulet-2.5",
        name: "Poulet 2.5kg",
        price: 4500,
        description: "Le Géant. Qualité exceptionnelle pour les grandes occasions.",
        features: ["Poids: 2.5kg", "Géant", "Abattage Halal"],
        imageUrl: "/senegal_chicken_closeup.png"
    }
];
