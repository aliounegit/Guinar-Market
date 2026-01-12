"use client";

import { Button } from "@/components/ui/button";
import { whatsappLinkGenerator } from "@/lib/utils";
import { MapPin, MessageCircle, User, Package, Scale, DollarSign } from "lucide-react";

interface AnnouncementProps {
    id: string;
    breederName: string;
    location: string;
    weight: string;
    price: number;
    availableCount: number;
    imageUrl?: string;
    description?: string;
}

export function AnnouncementCard({ data }: { data: AnnouncementProps }) {
    const phone = "221770000000"; // Should be data.breederPhone but using generic for now if not available
    const whatsappLink = whatsappLinkGenerator(
        phone,
        `Salaam ${data.breederName}, je suis intéressé par vos poulets sur Guinar Market. Stock: ${data.availableCount}, Poids: ${data.weight}kg.`
    );

    return (
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                        <User className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-black text-lg text-rich-black uppercase leading-none mb-1">
                            {data.breederName}
                        </h3>
                        <div className="flex items-center gap-1 text-gray-500 text-xs font-bold uppercase">
                            <MapPin className="w-3 h-3" />
                            {data.location}
                        </div>
                    </div>
                </div>
                <span className="bg-green-100 text-green-700 text-[10px] font-black px-3 py-1 rounded-full uppercase">
                    Vérifié
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-2xl">
                <div className="flex flex-col">
                    <span className="flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase">
                        <Scale className="w-3 h-3" /> Poids
                    </span>
                    <span className="font-black text-xl text-rich-black">{data.weight} kg</span>
                </div>
                <div className="flex flex-col">
                    <span className="flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase">
                        <Package className="w-3 h-3" /> Stock
                    </span>
                    <span className="font-black text-xl text-rich-black">{data.availableCount}</span>
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto pt-2">
                <div>
                    <span className="block text-[10px] font-black text-gray-400 uppercase">Prix / Unité</span>
                    <span className="font-black text-2xl text-brand-orange">
                        {data.price.toLocaleString()} F
                    </span>
                </div>
                <Button asChild className="h-12 px-6 rounded-xl bg-brand-green hover:bg-brand-green/90 text-white font-black uppercase text-xs shadow-md">
                    <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        Contacter
                    </a>
                </Button>
            </div>
        </div>
    );
}
