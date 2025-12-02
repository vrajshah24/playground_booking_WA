'use client';

import { STORAGE_KEY } from '@/constants/bookings';
import { BookingData } from '@/types/bookings';
import { useState, useEffect } from 'react';

interface UseFormStorageReturn {
    formData: BookingData;
    saveData: (newData: Partial<BookingData>) => BookingData;
    clearData: () => void;
}

export function useFormStorage(initialData: BookingData = {}): UseFormStorageReturn {
    const [formData, setFormData] = useState<BookingData>(initialData);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setFormData(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse saved data');
            }
        }
    }, []);

    const saveData = (newData: Partial<BookingData>): BookingData => {
        const updated = { ...formData, ...newData };
        setFormData(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
    };

    const clearData = (): void => {
        localStorage.removeItem(STORAGE_KEY);
        setFormData({});
    };

    return { formData, saveData, clearData };
}
