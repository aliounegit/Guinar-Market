import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import type { Order, NewOrder, UpdateOrder } from '@/types/database.types';

// Hook pour récupérer toutes les commandes
export function useOrders() {
    return useQuery({
        queryKey: ['orders'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching orders:', error);
                throw error;
            }

            return data as Order[];
        },
        staleTime: 30000, // 30 secondes
    });
}

// Hook pour récupérer une commande spécifique
export function useOrder(orderId: string) {
    return useQuery({
        queryKey: ['orders', orderId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('id', orderId)
                .single();

            if (error) throw error;
            return data as Order;
        },
        enabled: !!orderId,
    });
}

// Hook pour créer une commande
export function useCreateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (order: Omit<NewOrder, 'id' | 'created_at'>) => {
            const { data, error } = await supabase
                .from('orders')
                .insert([order])
                .select()
                .single();

            if (error) {
                console.error('Supabase error:', error);
                throw error;
            }

            return data as Order;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['orders'] });
            toast.success('Commande créée avec succès!', {
                description: `Commande #${data.id.slice(0, 8)}...`,
            });
        },
        onError: (error: any) => {
            console.error('Error creating order:', error);
            toast.error('Erreur lors de la création', {
                description: error.message || 'Veuillez réessayer',
            });
        },
    });
}

// Hook pour mettre à jour le statut d'une commande
export function useUpdateOrderStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({
            orderId,
            status,
        }: {
            orderId: string;
            status: 'Pending' | 'Delivering' | 'Completed';
        }) => {
            const { data, error } = await supabase
                .from('orders')
                .update({ status })
                .eq('id', orderId)
                .select()
                .single();

            if (error) throw error;
            return data as Order;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['orders'] });
            queryClient.invalidateQueries({ queryKey: ['orders', data.id] });
            toast.success('Statut mis à jour', {
                description: `Commande passée à "${data.status}"`,
            });
        },
        onError: (error: any) => {
            toast.error('Erreur lors de la mise à jour', {
                description: error.message,
            });
        },
    });
}

// Hook pour les statistiques des commandes
export function useOrderStats() {
    return useQuery({
        queryKey: ['orders', 'stats'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('total_price, delivery_location, status');

            if (error) throw error;

            const orders = data as Order[];
            const totalRevenue = orders.reduce((sum, order) => sum + order.total_price, 0);
            const pendingCount = orders.filter((o) => o.status === 'Pending').length;
            const completedCount = orders.filter((o) => o.status === 'Completed').length;

            const zoneCounts = orders.reduce((acc: Record<string, number>, order) => {
                const zone = order.delivery_location || 'Dakar';
                acc[zone] = (acc[zone] || 0) + 1;
                return acc;
            }, {});

            const topZone =
                Object.entries(zoneCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

            return {
                totalRevenue,
                totalOrders: orders.length,
                pendingCount,
                completedCount,
                topZone,
            };
        },
        staleTime: 60000, // 1 minute
    });
}
