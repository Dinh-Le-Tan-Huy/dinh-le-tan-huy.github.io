import { useSyncExternalStore } from 'react';

export const useMediaQuery = (query: string): boolean =>
    useSyncExternalStore(
        (onStoreChange) => {
            const mq = window.matchMedia(query);
            mq.addEventListener('change', onStoreChange);
            return () => mq.removeEventListener('change', onStoreChange);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
