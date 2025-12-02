export type Service = 'automatic' | 'manual' | 'rent';

export interface BookingData {
    service?: Service;
    startTime?: string;
    endTime?: string;
    userId?: string;
    totalAmount?: number;
}

export interface Step {
    id: number;
    name: string;
    description: string;
}

export interface User {
    id: string;
    name: string;
}

export interface ServiceOption {
    value: Service;
    label: string;
    description: string;
}