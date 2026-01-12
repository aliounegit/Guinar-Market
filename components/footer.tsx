"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-100 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">

                {/* Brand */}
                <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="relative h-12 w-40">
                        <Image
                            src="/logo_guinar.png"
                            alt="Guinar Market"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <p className="text-gray-500 font-medium text-sm max-w-xs">
                        La plateforme simple pour acheter et vendre des poulets au Sénégal.
                    </p>
                </div>

                {/* Links */}
                <div className="flex gap-8 text-sm font-bold uppercase text-gray-600">
                    <Link href="/" className="hover:text-brand-green">Accueil</Link>
                    <Link href="/marche" className="hover:text-brand-green">Acheter</Link>
                    <Link href="/annonces" className="hover:text-brand-green">Vendre</Link>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-2">
                    <a href="https://wa.me/221770000000" className="flex items-center gap-3 bg-green-50 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors">
                        <Phone className="w-4 h-4 text-green-600" />
                        <span className="font-bold text-green-700 text-sm">WhatsApp : 77 000 00 00</span>
                    </a>
                    <div className="flex items-center justify-center md:justify-start gap-3 px-4 py-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-500 text-sm">contact@guinar.sn</span>
                    </div>
                </div>

            </div>

            <div className="mt-16 pt-8 border-t border-gray-50 text-center">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                    &copy; {new Date().getFullYear()} Guinar Market. Fait avec ❤️ au Sénégal.
                </p>
                <Link href="/admin" className="inline-block mt-4 text-[10px] text-gray-300 hover:text-gray-500 uppercase font-black">
                    Admin
                </Link>
            </div>
        </footer>
    );
}
