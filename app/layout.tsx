import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { QueryProvider } from "@/lib/providers/query-provider";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const syne = Syne({
    variable: "--font-syne",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Guinar Market 🇸🇳 | L'Excellence de la Volaille d'Elite",
    description: "Première plateforme de volaille haut de gamme au Sénégal. Poulets de chair sélectionnés (1.6kg - 2.0kg+), abattage traditionnel et livraison prestige.",
    keywords: ["poulet", "sénégal", "élevage", "dakar", "volaille", "marché"],
    authors: [{ name: "Guinar Market Team" }],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className="scroll-smooth">
            <body
                className={`${inter.variable} ${syne.variable} font-sans antialiased bg-gray-50 text-gray-900`}
            >
                <QueryProvider>
                    {children}
                    <Toaster />
                </QueryProvider>
            </body>
        </html>
    );
}
