"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
    Loader, Check, X, MapPin, Phone
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import type { Order, Announcement } from "@/types/database.types";
import { cn } from "@/lib/utils";

export default function AdminPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(false);

    // Auth
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [pin, setPin] = useState("");

    // Tabs
    const [activeTab, setActiveTab] = useState<"orders" | "announcements">("orders");

    const handlePinSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === "2024") { // Hardcoded for demo
            setIsAuthorized(true);
        } else {
            toast.error("Code erroné");
        }
    };

    async function fetchData() {
        setLoading(true);
        try {
            if (!supabase) return;

            // Simple fetch, everything desc
            const { data: ord } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
            const { data: ann } = await supabase.from('announcements').select('*').order('created_at', { ascending: false });

            setOrders(ord || []);
            setAnnouncements(ann || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isAuthorized) fetchData();
    }, [isAuthorized]);

    // Actions
    const updateOrder = async (id: string, status: string) => {
        if (!supabase) return;
        await supabase.from('orders').update({ status }).eq('id', id);
        toast.success("Mise à jour effectuée");
        fetchData();
    };

    const handleAnnouncement = async (id: string, status: string) => {
        if (!supabase) return;
        if (status === 'Rejected') {
            if (!confirm("Supprimer l'annonce ?")) return;
            await supabase.from('announcements').delete().eq('id', id);
            toast.info("Annonce supprimée");
        } else {
            await supabase.from('announcements').update({ status: 'Approved' }).eq('id', id);
            toast.success("Annonce validée");
        }
        fetchData();
    };

    if (!isAuthorized) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center p-6">
                    <form onSubmit={handlePinSubmit} className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl w-full max-w-sm text-center">
                        <h1 className="text-2xl font-black uppercase text-rich-black mb-2">Accès Admin</h1>
                        <p className="text-gray-500 text-sm mb-8">Entrez le code PIN pour gérer le site</p>
                        <input
                            type="password"
                            className="w-full h-16 text-center text-2xl tracking-[0.5em] font-black border-2 border-gray-100 rounded-xl mb-6 focus:border-brand-green outline-none"
                            value={pin}
                            onChange={e => setPin(e.target.value)}
                            maxLength={4}
                            placeholder="...."
                            autoFocus
                        />
                        <Button className="w-full h-14 bg-rich-black text-white rounded-xl uppercase font-black hover:bg-brand-green">
                            Entrer
                        </Button>
                    </form>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 py-32">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                    <h1 className="text-3xl font-black uppercase">Tableau de Bord</h1>
                    <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                        <button
                            onClick={() => setActiveTab("orders")}
                            className={cn("px-6 py-3 rounded-lg font-bold text-sm uppercase transition-colors", activeTab === "orders" ? "bg-rich-black text-white" : "text-gray-400 hover:text-black")}
                        >
                            Commandes ({orders.length})
                        </button>
                        <button
                            onClick={() => setActiveTab("announcements")}
                            className={cn("px-6 py-3 rounded-lg font-bold text-sm uppercase transition-colors", activeTab === "announcements" ? "bg-rich-black text-white" : "text-gray-400 hover:text-black")}
                        >
                            Validations ({announcements.filter(a => a.status === 'Pending').length})
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="py-20 text-center"><Loader className="w-10 h-10 animate-spin mx-auto text-gray-300" /></div>
                ) : (
                    <>
                        {activeTab === "orders" && (
                            <div className="bg-white rounded-[2rem] border border-gray-200 overflow-hidden shadow-sm">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-gray-50 uppercase text-gray-400 font-bold border-b border-gray-100">
                                            <tr>
                                                <th className="px-6 py-4">Date</th>
                                                <th className="px-6 py-4">Client</th>
                                                <th className="px-6 py-4">Commande</th>
                                                <th className="px-6 py-4">Montant</th>
                                                <th className="px-6 py-4">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {orders.map(order => (
                                                <tr key={order.id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="font-bold text-rich-black">{order.customer_name}</div>
                                                        <div className="text-xs text-brand-green flex items-center gap-1"><Phone className="w-3 h-3" /> {order.customer_phone}</div>
                                                        <div className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {order.delivery_location}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="font-bold">{order.product_name}</div>
                                                        <div className="text-xs text-gray-500">Qté: {order.quantity}</div>
                                                    </td>
                                                    <td className="px-6 py-4 font-black text-brand-orange">
                                                        {order.total_price?.toLocaleString()} F
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <select
                                                            value={order.status}
                                                            onChange={(e) => updateOrder(order.id, e.target.value)}
                                                            className="bg-gray-100 border-none rounded-lg text-xs font-bold uppercase py-2 px-3 outline-none cursor-pointer"
                                                        >
                                                            <option value="Pending">En Attente</option>
                                                            <option value="Processing">En Cours</option>
                                                            <option value="Completed">Livré</option>
                                                            <option value="Cancelled">Annulé</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === "announcements" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {announcements.map(ann => (
                                    <div key={ann.id} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col gap-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-black uppercase">{ann.breeder_name}</h3>
                                            <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full uppercase", ann.status === 'Approved' ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700")}>
                                                {ann.status}
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-600 space-y-1">
                                            <p>📍 {ann.location}</p>
                                            <p>⚖️ {ann.weight} kg</p>
                                            <p>📦 {ann.available_count} poulets</p>
                                            <p>💰 {ann.price?.toLocaleString()} FCFA</p>
                                            <p>📞 {ann.breeder_phone}</p>
                                        </div>
                                        <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100">
                                            <Button onClick={() => handleAnnouncement(ann.id, 'Approved')} className="flex-1 bg-brand-green hover:bg-brand-green/90 h-10 rounded-xl text-xs uppercase font-black">
                                                <Check className="w-4 h-4 mr-1" /> Valider
                                            </Button>
                                            <Button onClick={() => handleAnnouncement(ann.id, 'Rejected')} variant="outline" className="flex-1 border-red-200 text-red-500 hover:bg-red-50 h-10 rounded-xl text-xs uppercase font-black">
                                                <X className="w-4 h-4 mr-1" /> Rejeter
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}
