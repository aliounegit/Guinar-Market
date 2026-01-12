// Types générés depuis le schéma Supabase
// Ces types correspondent exactement à la structure de la base de données

export interface Database {
    public: {
        Tables: {
            orders: {
                Row: {
                    id: string;
                    created_at: string;
                    customer_name: string;
                    customer_phone: string;
                    product_name: string;
                    total_price: number;
                    quantity: number;
                    with_delivery: boolean;
                    delivery_location: string;
                    delivery_fee: number;
                    payment_method: 'Wave' | 'Orange Money' | 'Espèces';
                    status: 'Pending' | 'Delivering' | 'Completed';
                };
                Insert: {
                    id?: string;
                    created_at?: string;
                    customer_name: string;
                    customer_phone: string;
                    product_name: string;
                    total_price: number;
                    quantity?: number;
                    with_delivery?: boolean;
                    delivery_location?: string;
                    delivery_fee?: number;
                    payment_method: 'Wave' | 'Orange Money' | 'Espèces';
                    status?: 'Pending' | 'Delivering' | 'Completed';
                };
                Update: {
                    id?: string;
                    created_at?: string;
                    customer_name?: string;
                    customer_phone?: string;
                    product_name?: string;
                    total_price?: number;
                    quantity?: number;
                    with_delivery?: boolean;
                    delivery_location?: string;
                    delivery_fee?: number;
                    payment_method?: 'Wave' | 'Orange Money' | 'Espèces';
                    status?: 'Pending' | 'Delivering' | 'Completed';
                };
            };
            announcements: {
                Row: {
                    id: string;
                    created_at: string;
                    breeder_name: string;
                    breeder_phone: string | null;
                    location: string;
                    weight: string;
                    price: number;
                    available_count: number;
                    status: 'Pending' | 'Approved' | 'Rejected';
                    description: string | null;
                };
                Insert: {
                    id?: string;
                    created_at?: string;
                    breeder_name: string;
                    breeder_phone?: string | null;
                    location: string;
                    weight: string;
                    price: number;
                    available_count: number;
                    status?: 'Pending' | 'Approved' | 'Rejected';
                    description?: string | null;
                };
                Update: {
                    id?: string;
                    created_at?: string;
                    breeder_name?: string;
                    breeder_phone?: string | null;
                    location?: string;
                    weight?: string;
                    price?: number;
                    available_count?: number;
                    status?: 'Pending' | 'Approved' | 'Rejected';
                    description?: string | null;
                };
            };
            products: {
                Row: {
                    id: string;
                    created_at: string;
                    name: string;
                    price: number;
                    category: string;
                    description: string;
                    features: string[];
                    image_url: string;
                };
                Insert: {
                    id?: string;
                    created_at?: string;
                    name: string;
                    price: number;
                    category: string;
                    description: string;
                    features: string[];
                    image_url: string;
                };
                Update: {
                    id?: string;
                    created_at?: string;
                    name?: string;
                    price?: number;
                    category?: string;
                    description?: string;
                    features?: string[];
                    image_url?: string;
                };
            };
        };
    };
}

// Types d'entités pour utilisation dans l'application
export type Order = Database['public']['Tables']['orders']['Row'];
export type NewOrder = Database['public']['Tables']['orders']['Insert'];
export type UpdateOrder = Database['public']['Tables']['orders']['Update'];

export type Announcement = Database['public']['Tables']['announcements']['Row'];
export type NewAnnouncement = Database['public']['Tables']['announcements']['Insert'];
export type UpdateAnnouncement = Database['public']['Tables']['announcements']['Update'];

export type Product = Database['public']['Tables']['products']['Row'];
export type NewProduct = Database['public']['Tables']['products']['Insert'];
export type UpdateProduct = Database['public']['Tables']['products']['Update'];

// Types utilitaires
export type PaymentMethod = 'Wave' | 'Orange Money' | 'Espèces';
export type OrderStatus = 'Pending' | 'Delivering' | 'Completed';
export type AnnouncementStatus = 'Pending' | 'Approved' | 'Rejected';
