import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Product } from '@/types/database.types';

// Produits de secours si Supabase n'est pas disponible
const FALLBACK_PRODUCTS: Product[] = [
    {
        id: 'poulet-chair-excellence',
        created_at: new Date().toISOString(),
        name: 'Poulet de Chair Excellence',
        price: 3500,
        category: 'Excellence',
        description:
            'La référence pour vos repas de famille. Équilibré, tendre et prêt pour la cuisson. Issu de nos meilleures fermes locales.',
        features: [
            '1.6kg - 2.4kg au choix',
            'Hygiène & Tradition',
            'Livraison Express 3h',
            '100% Naturel',
        ],
        image_url: '/fresh_chicken_premium.png',
    },
];

// Hook pour récupérer tous les produits
export function useProducts() {
    return useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            if (!supabase) {
                return FALLBACK_PRODUCTS;
            }

            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: true });

            if (error) {
                console.error('Error fetching products:', error);
                // Return fallback instead of throwing
                return FALLBACK_PRODUCTS;
            }

            // Si pas de produits en DB, utiliser fallback
            if (!data || data.length === 0) {
                return FALLBACK_PRODUCTS;
            }

            return data as Product[];
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        placeholderData: FALLBACK_PRODUCTS, // Afficher fallback pendant le chargement
    });
}

// Hook pour récupérer un produit spécifique
export function useProduct(productId: string) {
    return useQuery({
        queryKey: ['products', productId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', productId)
                .single();

            if (error) throw error;
            return data as Product;
        },
        enabled: !!productId,
    });
}

// Hook pour filtrer les produits par catégorie
export function useProductsByCategory(category: string) {
    const { data: allProducts, ...rest } = useProducts();

    const filteredProducts =
        category === 'Tous'
            ? allProducts
            : allProducts?.filter((p) => p.category === category);

    return {
        data: filteredProducts,
        ...rest,
    };
}
