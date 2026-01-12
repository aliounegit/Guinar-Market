import { memo, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';

/**
 * HOC pour mémoiser un composant
 * Utiliser pour les composants qui re-render souvent avec les mêmes props
 */
export function withMemo<P extends object>(
    Component: React.ComponentType<P>,
    propsAreEqual?: (prevProps: P, nextProps: P) => boolean
) {
    return memo(Component, propsAreEqual);
}

/**
 * Hook pour mémoiser des calculs coûteux
 */
export function useMemoizedValue<T>(
    factory: () => T,
    deps: React.DependencyList
): T {
    return useMemo(factory, deps);
}

/**
 * Hook pour mémoiser des callbacks
 */
export function useMemoizedCallback<T extends (...args: any[]) => any>(
    callback: T,
    deps: React.DependencyList
): T {
    return useCallback(callback, deps) as T;
}

/**
 * Debounce hook pour limiter les appels fréquents
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}

/**
 * Hook pour lazy loading d'images
 */
export function useLazyImage(src: string) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
            setImageSrc(src);
            setIsLoading(false);
        };
    }, [src]);

    return { imageSrc, isLoading };
}

// Import nécessaire pour useDebounce
import { useState, useEffect } from 'react';
