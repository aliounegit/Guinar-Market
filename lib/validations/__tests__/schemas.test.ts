import { orderSchema, announcementSchema } from '@/lib/validations/schemas'

describe('Order Schema Validation', () => {
    it('should validate a correct order', () => {
        const validOrder = {
            customer_name: 'Amadou Diallo',
            customer_phone: '771234567',
            product_name: 'Poulet Excellence',
            total_price: 5000,
            quantity: 2,
            with_delivery: true,
            delivery_location: 'Dakar Plateau',
            delivery_fee: 1500,
            payment_method: 'Wave' as const,
            status: 'Pending' as const,
        }

        const result = orderSchema.safeParse(validOrder)
        expect(result.success).toBe(true)
    })

    it('should reject invalid phone number', () => {
        const invalidOrder = {
            customer_name: 'Test',
            customer_phone: '123456', // Trop court
            product_name: 'Test',
            total_price: 1000,
            quantity: 1,
            with_delivery: false,
            delivery_location: 'Test',
            delivery_fee: 0,
            payment_method: 'Wave' as const,
            status: 'Pending' as const,
        }

        const result = orderSchema.safeParse(invalidOrder)
        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].path).toContain('customer_phone')
        }
    })

    it('should reject negative quantity', () => {
        const invalidOrder = {
            customer_name: 'Test',
            customer_phone: '771234567',
            product_name: 'Test',
            total_price: 1000,
            quantity: -1, // Négatif
            with_delivery: false,
            delivery_location: 'Test',
            delivery_fee: 0,
            payment_method: 'Wave' as const,
            status: 'Pending' as const,
        }

        const result = orderSchema.safeParse(invalidOrder)
        expect(result.success).toBe(false)
    })
})

describe('Announcement Schema Validation', () => {
    it('should validate a correct announcement', () => {
        const validAnnouncement = {
            breeder_name: 'Ferme Diop',
            breeder_phone: '771234567',
            location: 'Thiès',
            weight: '1.85',
            price: 3500,
            available_count: 100,
            status: 'Pending' as const,
        }

        const result = announcementSchema.safeParse(validAnnouncement)
        expect(result.success).toBe(true)
    })

    it('should reject invalid weight format', () => {
        const invalidAnnouncement = {
            breeder_name: 'Test',
            location: 'Test',
            weight: 'abc', // Format invalide
            price: 1000,
            available_count: 10,
            status: 'Pending' as const,
        }

        const result = announcementSchema.safeParse(invalidAnnouncement)
        expect(result.success).toBe(false)
    })

    it('should accept optional phone number', () => {
        const announcement = {
            breeder_name: 'Test',
            location: 'Test',
            weight: '1.8',
            price: 1000,
            available_count: 10,
            status: 'Pending' as const,
            // breeder_phone est optionnel
        }

        const result = announcementSchema.safeParse(announcement)
        expect(result.success).toBe(true)
    })
})
