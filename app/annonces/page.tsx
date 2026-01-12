"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnnouncementCard } from "@/components/announcement-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle, Loader, Search, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Announcement } from "@/types/database.types";

export default function AnnoncesPage() {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        async function fetchAnnouncements() {
            try {
                if (!supabase) return;
                const { data, error } = await supabase
                    .from('announcements')
                    .select('*')
                    .eq('status', 'Approved')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                setAnnouncements(data || []);
            } catch (error) {
                console.error("Error fetching:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchAnnouncements();
    }, []);

    const filtered = announcements.filter(a =>
        a.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.breeder_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-soft-cream">
            <Navbar />

            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
                    <div>
                        <h1 className="text-4xl font-black uppercase text-rich-black mb-4 font-display">
                            Espace Éleveurs
                        </h1>
                        <p className="text-lg text-gray-600 font-medium">
                            Trouvez des vendeurs de poulets près de chez vous.
                        </p>
                    </div>

                    <Link href="/annonces/nouveau">
                        <Button className="h-14 px-8 rounded-xl bg-brand-orange text-white hover:bg-brand-orange/90 font-black uppercase text-sm shadow-md flex items-center gap-3">
                            <PlusCircle className="w-5 h-5" />
                            Publier une Annonce
                        </Button>
                    </Link>
                </div>

                {/* Search */}
                <div className="mb-12 relative max-w-xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Rechercher par ville ou nom..."
                        className="w-full h-14 pl-12 pr-4 rounded-xl border border-gray-200 bg-white font-bold focus:border-brand-green outline-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="py-20 text-center">
                        <Loader className="w-10 h-10 text-brand-green animate-spin mx-auto mb-4" />
                        <p className="text-gray-500 font-bold uppercase">Chargement des annonces...</p>
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filtered.map((annonce) => (
                            <AnnouncementCard key={annonce.id} data={{
                                id: annonce.id,
                                breederName: annonce.breeder_name,
                                location: annonce.location,
                                weight: annonce.weight,
                                price: annonce.price,
                                availableCount: annonce.available_count
                            }} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-200">
                        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-xl font-bold text-gray-400 mb-6">Aucune annonce trouvée.</p>
                        <Link href="/annonces/nouveau">
                            <span className="text-brand-green font-black uppercase underline cursor-pointer">Soyez le premier à publier !</span>
                        </Link>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
