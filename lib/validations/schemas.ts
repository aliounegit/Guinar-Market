import { z } from 'zod';

// Schéma de validation pour les commandes
export const orderSchema = z.object({
    customer_name: z
        .string()
        .min(2, 'Le nom doit contenir au moins 2 caractères')
        .max(100, 'Le nom est trop long'),

    customer_phone: z
        .string()
        .regex(
            /^(77|78|76|70|75)\d{7}$/,
            'Numéro invalide. Format attendu: 77XXXXXXX'
        ),

    product_name: z.string().min(1, 'Produit requis'),

    total_price: z
        .number()
        .positive('Le prix doit être positif')
        .int('Le prix doit être un nombre entier'),

    quantity: z
        .number()
        .int('La quantité doit être un nombre entier')
        .positive('La quantité doit être positive')
        .max(100, 'Quantité maximale: 100'),

    with_delivery: z.boolean(),

    delivery_location: z.string(),

    delivery_fee: z
        .number()
        .int()
        .min(0, 'Les frais de livraison ne peuvent pas être négatifs'),

    payment_method: z.enum(['Wave', 'Orange Money', 'Espèces'], {
        message: 'Méthode de paiement invalide',
    }),

    status: z.enum(['Pending', 'Delivering', 'Completed']).default('Pending'),
});

export type OrderFormData = z.infer<typeof orderSchema>;

// Schéma de validation pour les annonces
export const announcementSchema = z.object({
    breeder_name: z
        .string()
        .min(3, 'Le nom doit contenir au moins 3 caractères')
        .max(100, 'Le nom est trop long'),

    breeder_phone: z
        .string()
        .regex(
            /^(77|78|76|70|75)\d{7}$/,
            'Numéro invalide. Format attendu: 77XXXXXXX'
        )
        .optional()
        .or(z.literal('')),

    location: z
        .string()
        .min(2, 'La localisation doit contenir au moins 2 caractères')
        .max(100, 'La localisation est trop longue'),

    weight: z
        .string()
        .regex(/^\d+(\.\d{1,2})?$/, 'Poids invalide. Exemple: 1.85'),

    price: z
        .number()
        .positive('Le prix doit être positif')
        .int('Le prix doit être un nombre entier')
        .max(1000000, 'Prix trop élevé'),

    available_count: z
        .number()
        .int('La quantité doit être un nombre entier')
        .positive('La quantité doit être positive')
        .max(100000, 'Quantité trop élevée'),

    status: z.enum(['Pending', 'Approved', 'Rejected']).default('Pending'),

    description: z.string().max(500, 'Description trop longue').optional(),
});

export type AnnouncementFormData = z.infer<typeof announcementSchema>;

// Schéma pour la mise à jour du statut de commande
export const updateOrderStatusSchema = z.object({
    orderId: z.string().uuid('ID de commande invalide'),
    status: z.enum(['Pending', 'Delivering', 'Completed']),
});

// Schéma pour l'approbation d'annonce
export const updateAnnouncementStatusSchema = z.object({
    announcementId: z.string().uuid('ID d\'annonce invalide'),
    status: z.enum(['Pending', 'Approved', 'Rejected']),
});
