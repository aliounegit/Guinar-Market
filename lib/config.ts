// Configuration centralisée de l'application

export const APP_CONFIG = {
    name: 'Guinar Market',
    description: 'Première plateforme de volaille haut de gamme au Sénégal',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',

    whatsapp: {
        number: '221786037913',
        formatNumber: (number: string) => number.replace(/\s/g, ''),
    },

    admin: {
        // TODO: Replace with Supabase Auth
        pin: '2024',
    },

    delivery: {
        zones: [
            { name: "Dakar Plateau/Médina", fee: 1500 },
            { name: "Dakar VDN/Almadies", fee: 2000 },
            { name: "Pikine/Guédiawaye", fee: 1000 },
            { name: "Rufisque Ville", fee: 1000 },
            { name: "Rufisque (Camp Militaire/Bargny)", fee: 1500 },
            { name: "Diamniadio/AIBD", fee: 3000 },
            { name: "Mbour/Thiès", fee: 5000 },
        ],
    },

    payment: {
        methods: [
            { name: 'Wave' as const, color: 'bg-[#00d0ff]' },
            { name: 'Orange Money' as const, color: 'bg-[#ff7900]' },
            { name: 'Espèces' as const, color: 'bg-gray-800' },
        ],
    },

    weights: {
        options: (basePrice: number) => [
            { label: "1.6 kg", price: basePrice },
            { label: "1.7 kg", price: basePrice + 250 },
            { label: "1.8 kg", price: basePrice + 500 },
            { label: "1.9 kg", price: basePrice + 750 },
            { label: "2.0 kg", price: basePrice + 1000 },
            { label: "2.2 kg", price: basePrice + 1500 },
            { label: "2.3 kg", price: basePrice + 1750 },
            { label: "2.4 kg", price: basePrice + 2000 },
        ],
    },
} as const;

// Validation des variables d'environnement
export function validateEnv() {
    const required = [
        'NEXT_PUBLIC_SUPABASE_URL',
        'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    ];

    const missing = required.filter(key => !process.env[key]);

    if (missing.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missing.join(', ')}`
        );
    }
}
