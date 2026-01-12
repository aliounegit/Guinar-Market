import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import type { Announcement, NewAnnouncement } from '@/types/database.types';

// Hook pour récupérer toutes les annonces approuvées
export function useAnnouncements() {
    return useQuery({
        queryKey: ['announcements'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('announcements')
                .select('*')
                .eq('status', 'Approved')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching announcements:', error);
                throw error;
            }

            return data as Announcement[];
        },
        staleTime: 30000, // 30 secondes
    });
}

// Hook pour récupérer toutes les annonces (admin)
export function useAllAnnouncements() {
    return useQuery({
        queryKey: ['announcements', 'all'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('announcements')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data as Announcement[];
        },
        staleTime: 30000,
    });
}

// Hook pour créer une annonce
export function useCreateAnnouncement() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (announcement: Omit<NewAnnouncement, 'id' | 'created_at'>) => {
            const { data, error } = await supabase
                .from('announcements')
                .insert([announcement as any]) // Type assertion needed until Supabase types are generated
                .select()
                .single();

            if (error) {
                console.error('Supabase error:', error);
                throw error;
            }

            return data as Announcement;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['announcements'] });
            toast.success('Mashallah ! Votre annonce est en ligne 🇸🇳', {
                description: 'Elle sera visible après approbation',
            });
        },
        onError: (error: any) => {
            console.error('Error creating announcement:', error);
            toast.error('Erreur lors de la publication', {
                description: error.message || 'Veuillez réessayer',
            });
        },
    });
}

// Hook pour approuver une annonce
export function useApproveAnnouncement() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (announcementId: string) => {
            const { data, error } = await supabase
                .from('announcements')
                .update({ status: 'Approved' })
                .eq('id', announcementId)
                .select()
                .single();

            if (error) throw error;
            return data as Announcement;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['announcements'] });
            toast.success('Annonce approuvée', {
                description: 'Elle est maintenant visible publiquement',
            });
        },
        onError: (error: any) => {
            toast.error('Erreur lors de l\'approbation', {
                description: error.message,
            });
        },
    });
}

// Hook pour rejeter/supprimer une annonce
export function useRejectAnnouncement() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (announcementId: string) => {
            const { error } = await supabase
                .from('announcements')
                .delete()
                .eq('id', announcementId);

            if (error) throw error;
            return announcementId;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['announcements'] });
            toast.success('Annonce rejetée', {
                description: 'Elle a été supprimée',
            });
        },
        onError: (error: any) => {
            toast.error('Erreur lors du rejet', {
                description: error.message,
            });
        },
    });
}

// Hook pour les statistiques des annonces
export function useAnnouncementStats() {
    return useQuery({
        queryKey: ['announcements', 'stats'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('announcements')
                .select('available_count, breeder_name, status');

            if (error) throw error;

            const announcements = data as Announcement[];
            const totalBirds = announcements.reduce(
                (sum, ann) => sum + ann.available_count,
                0
            );
            const activeBreeders = new Set(announcements.map((a) => a.breeder_name)).size;
            const pendingCount = announcements.filter((a) => a.status === 'Pending').length;
            const approvedCount = announcements.filter((a) => a.status === 'Approved').length;

            return {
                totalBirds,
                activeBreeders,
                totalAnnouncements: announcements.length,
                pendingCount,
                approvedCount,
            };
        },
        staleTime: 60000, // 1 minute
    });
}
