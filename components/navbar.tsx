"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { ShoppingBag, Menu, X, Home, Store, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Simplified Navigation Items
    const navItems = [
        { label: "Accueil", href: "/", icon: <Home className="w-5 h-5" /> },
        { label: "Acheter", href: "/marche", icon: <ShoppingBag className="w-5 h-5" /> },
        { label: "Vendre", href: "/annonces", icon: <Store className="w-5 h-5" /> },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm py-4">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                
                {/* Logo Section */}
                <Link href="/" className="relative h-12 w-40 shrink-0">
                    <Image
                        src="/logo_guinar.png"
                        alt="Guinar Market"
                        fill
                        className="object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Nav - BIG AND CLEAR */}
                <div className="hidden lg:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 text-lg font-bold text-gray-700 hover:text-brand-green transition-colors uppercase px-4 py-2 rounded-xl hover:bg-gray-50"
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                    
                    {/* Dashboard Access Link (Subtle) */}
                    <Link href="/admin" className="ml-4 text-sm font-bold text-gray-400 hover:text-gray-900 border-l pl-6 border-gray-200">
                        Admin
                    </Link>
                </div>

                {/* Mobile Menu Button - LARGE TOUCH TARGET */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden w-12 h-12 flex items-center justify-center bg-gray-100 text-rich-black rounded-xl"
                >
                    {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Menu (Full Screen Simple) */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute top-[100%] left-0 right-0 bg-white border-b border-gray-200 shadow-xl p-6 flex flex-col gap-4 lg:hidden"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-brand-green/10 active:bg-brand-green/20"
                            >
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-rich-black shadow-sm">
                                    {item.icon}
                                </div>
                                <span className="text-xl font-black uppercase text-rich-black">{item.label}</span>
                            </Link>
                        ))}
                         <Link
                            href="/admin"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center gap-4 p-4 mt-4"
                        >
                            <User className="w-6 h-6 text-gray-400" />
                            <span className="text-sm font-bold text-gray-400 uppercase">Espace Admin</span>
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
