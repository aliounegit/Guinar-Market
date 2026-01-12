"use client";

import Image from "next/image";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ShoppingBag,
  Store,
  Phone,
  CheckCircle,
  Truck,
  Wallet
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-soft-cream">
      <Navbar />

      <main className="pt-32 pb-20">
        {/* --- HERO SIMPLIFIÉ --- */}
        <section className="px-6 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-black text-rich-black uppercase leading-tight mb-6 font-display">
              Achetez ou Vendez <br />
              <span className="text-brand-green">Vos Poulets</span> Facilement.
            </h1>

            <p className="text-xl text-gray-600 mb-12 font-medium max-w-2xl mx-auto">
              La plateforme simple pour les éleveurs et les clients au Sénégal.
              Qualité garantie, sans complications.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Link href="/marche" className="w-full md:w-auto">
                <button className="w-full md:w-auto px-10 py-6 rounded-2xl bg-brand-green text-white font-black text-xl hover:bg-brand-green/90 transition-all shadow-lg flex items-center justify-center gap-4">
                  <ShoppingBag className="w-8 h-8" />
                  ACHETER DU POULET
                </button>
              </Link>

              <Link href="/annonces" className="w-full md:w-auto">
                <button className="w-full md:w-auto px-10 py-6 rounded-2xl bg-white border-2 border-brand-orange text-brand-orange font-black text-xl hover:bg-brand-orange hover:text-white transition-all shadow-md flex items-center justify-center gap-4">
                  <Store className="w-8 h-8" />
                  JE SUIS ÉLEVEUR
                </button>
              </Link>
            </div>
          </div>

          {/* --- HERO IMAGE (FROZEN POULTRY) --- */}
          <div className="mt-12 max-w-5xl mx-auto relative h-64 md:h-96 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white group">
            <div className="absolute inset-0 bg-rich-black/20 z-10 group-hover:bg-transparent transition-all" />
            <Image
              src="/senegal_freezer_display.png"
              alt="Congélateur Poulets Sénégal"
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 flex items-end justify-center pb-8 z-20">
              <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-brand-green font-black uppercase tracking-widest text-xs md:text-sm shadow-lg border border-brand-green/20">
                Disponibles en Gros & Détail
              </span>
            </div>
          </div>
        </section>

        {/* --- COMMENT ÇA MARCHE (SIMPLE) --- */}
        <section className="bg-white py-16 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-black text-center uppercase mb-12 font-display text-rich-black">
              Comment ça marche ?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Step 1 */}
              <div className="bg-soft-cream p-8 rounded-3xl text-center border border-gray-100">
                <div className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-10 h-10 text-brand-green" />
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase">1. Commandez</h3>
                <p className="text-gray-600 font-medium">
                  Choisissez votre produit et cliquez sur "Commander". Tout se passe sur WhatsApp.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-soft-cream p-8 rounded-3xl text-center border border-gray-100">
                <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Truck className="w-10 h-10 text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase">2. On vous livre</h3>
                <p className="text-gray-600 font-medium">
                  Nous confirmons votre commande et livrons chez vous en moins de 3 heures.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-soft-cream p-8 rounded-3xl text-center border border-gray-100">
                <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="w-10 h-10 text-brand-gold" />
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase">3. Payez à l'arrivée</h3>
                <p className="text-gray-600 font-medium">
                  Vérifiez la qualité du poulet, puis payez par Orange Money, Wave ou Espèces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- POURQUOI NOUS CHOISIR --- */}
        <section className="py-16 px-6 max-w-5xl mx-auto">
          <div className="bg-brand-green text-white rounded-[3rem] p-10 md:p-16 text-center shadow-xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

            <h2 className="text-3xl md:text-5xl font-black uppercase mb-8 relative z-10 font-display">
              Qualité Garantie
            </h2>
            <p className="text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto text-white/90 relative z-10">
              Nos poulets sont "Halal", nourris sainement, et viennent directement des meilleures fermes du Sénégal.
            </p>

            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-xl border border-white/20">
                <CheckCircle className="w-6 h-6 text-brand-gold" />
                <span className="font-bold">100% Local</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-xl border border-white/20">
                <CheckCircle className="w-6 h-6 text-brand-gold" />
                <span className="font-bold">Frais du Jour</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-xl border border-white/20">
                <CheckCircle className="w-6 h-6 text-brand-gold" />
                <span className="font-bold">Prix Juste</span>
              </div>
            </div>
          </div>
        </section>

        {/* --- APPEL A L'ACTION FINAL --- */}
        <section className="px-6 text-center pb-20">
          <h2 className="text-3xl font-black uppercase text-rich-black mb-8 font-display">
            Besoin d'aide ?
          </h2>
          <a href="https://wa.me/221770000000" target="_blank" className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-lg">
            <Phone className="w-6 h-6" />
            CONTACTER SUR WHATSAPP
          </a>
        </section>

      </main>

      <Footer />
    </div>
  );
}
