// Types pour les composants et l'application

export interface DeliveryZone {
    name: string;
    fee: number;
}

export interface WeightOption {
    label: string;
    price: number;
}

export interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    description: string;
    features: string[];
    imageUrl: string;
}

export interface AnnouncementCardProps {
    id: string;
    breederName: string;
    location: string;
    weight: string;
    price: number;
    availableCount: number;
    description?: string;
}

export interface OrderFormData {
    customerName: string;
    customerPhone: string;
    productName: string;
    totalPrice: number;
    quantity: number;
    withDelivery: boolean;
    deliveryLocation: string;
    deliveryFee: number;
    paymentMethod: 'Wave' | 'Orange Money' | 'Espèces';
}

export interface AnnouncementFormData {
    breeder_name: string;
    weight: string;
    available_count: string;
    price: string;
    location: string;
    breeder_phone: string;
}
