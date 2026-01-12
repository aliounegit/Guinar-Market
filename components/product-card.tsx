"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { whatsappLinkGenerator, cn } from "@/lib/utils";
import { Check, Truck, ShoppingCart, Loader, X } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { orderSchema } from "@/lib/validations/schemas";
import type { ProductCardProps } from "@/types";

interface ProductProps {
    product: ProductCardProps & { sellerPhone?: string };
}

export function ProductCard({ product }: ProductProps) {
    // Simplified Weight Options - Just one or two clear ones if possible, but we'll keep the logic generic
    // We default to the product price

    // We will simplify: The user sees the base price.
    // If they want to change details, they can do it in the modal.

    const [isOrdering, setIsOrdering] = useState(false);
    const [showForm, setShowForm] = useState(false);

    // Form Inputs
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [address, setAddress] = useState("");

    const totalPrice = product.price * quantity;

    const handleOrder = async () => {
        if (!customerName || !customerPhone || !address) {
            toast.error("Remplissez tout svp", { description: "Nom, Téléphone et Adresse sont obligatoires." });
            return;
        }

        setIsOrdering(true);

        try {
            // 1. Build the WhatsApp Message
            const message = `*NOUVELLE COMMANDE* 🍗%0A%0A*Client:* ${customerName}%0A*Tel:* ${customerPhone}%0A*Adresse:* ${address}%0A%0A*Produit:* ${product.name}%0A*Quantité:* ${quantity}%0A*Prix Total:* ${totalPrice.toLocaleString()} FCFA%0A%0A Je confirme ma commande.`;

            // 2. Try to save to Supabase (Optional for user flow, but good for admin)
            if (supabase) {
                await supabase.from('orders').insert([{
                    customer_name: customerName,
                    customer_phone: customerPhone,
                    product_name: product.name,
                    total_price: totalPrice,
                    quantity: quantity,
                    delivery_location: address,
                    status: 'Pending',
                    payment_method: 'Espèces', // Default
                    with_delivery: true
                }]);
            }

            // 3. Open WhatsApp
            const targetPhone = product.sellerPhone || "221786037913";
            const link = `https://wa.me/${targetPhone}?text=${message}`;
            window.open(link, '_blank');

            setShowForm(false);
            setCustomerName("");
            setCustomerPhone("");
            setAddress("");
            toast.success("Redirection vers WhatsApp...");

        } catch (error) {
            console.error(error);
            toast.error("Erreur", { description: "Une erreur est survenue." });
        } finally {
            setIsOrdering(false);
        }
    };

    return (
        <>
            <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                {/* Image */}
                <div className="relative h-64 w-full bg-gray-100">
                    <Image
                        src={product.imageUrl || "/placeholder.png"}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                    <div className="mb-4">
                        <h3 className="text-2xl font-black text-rich-black uppercase leading-tight mb-2">
                            {product.name}
                        </h3>
                        {product.description && (
                            <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                {product.description}
                            </p>
                        )}
                        < div className="flex flex-wrap gap-2 mb-6">
                            {product.features?.slice(0, 3).map((feat, i) => (
                                <span key={i} className="bg-brand-green/10 text-brand-green text-[10px] font-black uppercase px-3 py-1 rounded-full">
                                    {feat}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-400 uppercase">Prix Unitaire</span>
                            <span className="text-2xl font-black text-brand-orange">
                                {product.price.toLocaleString()} F
                            </span>
                        </div>
                        <Button
                            onClick={() => setShowForm(true)}
                            className="h-14 px-8 rounded-xl bg-brand-green hover:bg-brand-green/90 text-white font-black uppercase"
                        >
                            Commander
                        </Button>
                    </div>
                </div>
            </div>

            {/* Simple Modal Form */}
            {showForm && (
                <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => setShowForm(false)}
                            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <X className="w-6 h-6 text-gray-500" />
                        </button>

                        <h3 className="text-2xl font-black uppercase text-center mb-8">Finaliser la Commande</h3>

                        <div className="space-y-6">
                            {/* Quantity */}
                            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <span className="font-bold text-gray-500 uppercase text-sm">Quantité</span>
                                <div className="flex items-center gap-6">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-xl hover:bg-gray-50">-</button>
                                    <span className="text-2xl font-black w-8 text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-xl hover:bg-gray-50">+</button>
                                </div>
                            </div>

                            {/* Inputs */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-2">Votre Nom</label>
                                    <input
                                        type="text"
                                        value={customerName}
                                        onChange={e => setCustomerName(e.target.value)}
                                        placeholder="Ex: Moussa Diop"
                                        className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:border-brand-green focus:ring-0 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-2">Téléphone (WhatsApp)</label>
                                    <input
                                        type="tel"
                                        value={customerPhone}
                                        onChange={e => setCustomerPhone(e.target.value)}
                                        placeholder="Ex: 77 123 45 67"
                                        className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:border-brand-green focus:ring-0 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-2">Adresse de Livraison</label>
                                    <input
                                        type="text"
                                        value={address}
                                        onChange={e => setAddress(e.target.value)}
                                        placeholder="Ex: Maristes, Cité Fadia..."
                                        className="w-full h-14 px-5 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:border-brand-green focus:ring-0 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Total & Action */}
                            <div className="pt-6 border-t border-gray-100">
                                <div className="flex justify-between items-end mb-6">
                                    <span className="text-sm font-bold text-gray-400 uppercase">Total à Payer</span>
                                    <span className="text-3xl font-black text-brand-green">
                                        {(product.price * quantity).toLocaleString()} F
                                    </span>
                                </div>

                                <Button
                                    onClick={handleOrder}
                                    disabled={isOrdering}
                                    className="w-full h-16 rounded-2xl bg-brand-green hover:bg-brand-green/90 text-white font-black text-lg uppercase shadow-lg flex items-center justify-center gap-3"
                                >
                                    {isOrdering ? <Loader className="animate-spin" /> : <Truck className="w-6 h-6" />}
                                    Commander sur WhatsApp
                                </Button>
                                <p className="text-center text-xs text-gray-400 mt-4 font-medium">
                                    Vous ne paierez qu'à la livraison.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
