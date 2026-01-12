'use client';

import { Toaster as Sonner } from 'sonner';

export function Toaster() {
    return (
        <Sonner
            position="top-right"
            toastOptions={{
                style: {
                    background: 'white',
                    color: '#0f172a',
                    border: '1px solid #e2e8f0',
                    borderRadius: '1rem',
                    padding: '1rem',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                },
                className: 'font-sans',
            }}
            richColors
            closeButton
        />
    );
}
