"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Send, Loader, Info } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { announcementSchema } from "@/lib/validations/schemas";

export default function NewAnnoncePage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        breeder_name: "",
        weight: "",
        available_count: "",
        price: "",
        location: "",
        breeder_phone: "221"
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);

        try {
            if (!supabase) throw new Error("Erreur de connexion");

            // Simple conversion
            const count = parseInt(formData.available_count);
            const price = parseInt(formData.price);

            // Zod Validation (re-using existing schema)
            const validatedData = announcementSchema.parse({
                breeder_name: formData.breeder_name,
                weight: formData.weight,
                available_count: count,
                price: price,
                location: formData.location,
                breeder_phone: formData.breeder_phone,
                status: 'Pending' as const
            });

            const { error } = await supabase
                .from('announcements')
                .insert([validatedData as any])
                .select()
                .single();

            if (error) throw error;

            toast.success("Annonce publiée !", { description: "Elle sera visible après validation." });
            setTimeout(() => window.location.href = "/annonces", 1500);

        } catch (error: any) {
            console.error(error);
            if (error.name === 'ZodError') {
                toast.error("Erreur", { description: error.errors[0].message });
            } else {
                toast.error("Erreur", { description: "Vérifiez vos informations." });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-soft-cream">
            <Navbar />

            <main className="pt-32 pb-20 px-6 max-w-2xl mx-auto">
                <Link href="/annonces" className="flex items-center gap-2 text-gray-500 hover:text-brand-green mb-8 font-bold text-sm uppercase">
                    <ArrowLeft className="w-4 h-4" />
                    Retour
                </Link>

                <h1 className="text-3xl md:text-4xl font-black uppercase text-rich-black mb-8">
                    Vendre mes Poulets
                </h1>

                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        <div>
                            <label className="block text-xs font-black text-gray-500 uppercase mb-2">Votre Nom (ou Nom de la Ferme)</label>
                            <input
                                required
                                className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none"
                                placeholder="Ex: Moussa Diop"
                                value={formData.breeder_name}
                                onChange={(e) => setFormData({ ...formData, breeder_name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-2">Poids Moyen (kg)</label>
                                <input
                                    required
                                    className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none"
                                    placeholder="Ex: 1.8"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-2">Nombre de Poulets</label>
                                <input
                                    type="number"
                                    required
                                    className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none"
                                    placeholder="Ex: 500"
                                    value={formData.available_count}
                                    onChange={(e) => setFormData({ ...formData, available_count: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-2">Prix par Poulet (FCFA)</label>
                                <input
                                    type="number"
                                    required
                                    className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none text-brand-orange"
                                    placeholder="Ex: 3000"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-2">Ville / Quartier</label>
                                <input
                                    required
                                    className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none"
                                    placeholder="Ex: Dakar, Parcelles"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-500 uppercase mb-2">Numéro Téléphone (WhatsApp)</label>
                            <input
                                required
                                className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-4 font-bold focus:border-brand-green outline-none"
                                placeholder="+221 ..."
                                value={formData.breeder_phone}
                                onChange={(e) => setFormData({ ...formData, breeder_phone: e.target.value })}
                            />
                        </div>

                        <div className="bg-blue-50 p-4 rounded-xl flex gap-4 items-start">
                            <Info className="w-6 h-6 text-blue-500 shrink-0" />
                            <p className="text-xs text-blue-700 font-medium">
                                En publiant, vous acceptez d'être contacté sur WhatsApp par les clients.
                            </p>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-16 rounded-xl bg-brand-green hover:bg-brand-green/90 text-white font-black uppercase text-lg shadow-md mt-2"
                        >
                            {loading ? <Loader className="animate-spin" /> : <div className="flex items-center gap-2"><Send className="w-5 h-5" /> Publier l'Annonce</div>}
                        </Button>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}
