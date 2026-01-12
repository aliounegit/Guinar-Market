import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ProductCard } from '@/components/product-card'

// Helper pour wrapper avec providers
function renderWithProviders(ui: React.ReactElement) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            {ui}
        </QueryClientProvider>
    )
}

describe('ProductCard', () => {
    const mockProduct = {
        id: 'test-1',
        name: 'Poulet Test',
        price: 3500,
        description: 'Un poulet de test',
        features: ['Feature 1', 'Feature 2'],
        imageUrl: '/test.png',
    }

    it('should render product name', () => {
        renderWithProviders(<ProductCard product={mockProduct} />)
        expect(screen.getByText('Poulet Test')).toBeInTheDocument()
    })

    it('should render product price', () => {
        renderWithProviders(<ProductCard product={mockProduct} />)
        expect(screen.getByText(/3500/)).toBeInTheDocument()
    })

    it('should render all features', () => {
        renderWithProviders(<ProductCard product={mockProduct} />)
        expect(screen.getByText('Feature 1')).toBeInTheDocument()
        expect(screen.getByText('Feature 2')).toBeInTheDocument()
    })

    it('should show order button', () => {
        renderWithProviders(<ProductCard product={mockProduct} />)
        const orderButton = screen.getByText(/commander/i)
        expect(orderButton).toBeInTheDocument()
    })
})
