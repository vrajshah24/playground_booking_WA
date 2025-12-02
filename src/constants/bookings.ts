import { Service, Step, User } from "@/types/bookings";


export const STORAGE_KEY = 'booking-form-data';

export const STEPS: Step[] = [
    { id: 1, name: 'Service', description: 'Choose service type' },
    { id: 2, name: 'Time', description: 'Select time slot' },
    { id: 3, name: 'User', description: 'Select user' },
    { id: 4, name: 'Payment', description: 'Confirm booking' }
];

export const MOCK_USERS: User[] = [
    { id: 'u1', name: 'John Doe' },
    { id: 'u2', name: 'Jane Smith' },
    { id: 'u3', name: 'Bob Johnson' }
];

export const SERVICE_PRICES: Record<Service, number> = {
    automatic: 100,
    manual: 200,
    rent: 300
};

export const SERVICE_OPTIONS = [
    { value: 'automatic' as Service, label: 'Automatic', description: 'Schedule training session in automatic car' },
    { value: 'manual' as Service, label: 'Manual', description: 'Schedule training session in manual car' },
    { value: 'rent' as Service, label: 'Rent', description: 'Rent a car' }
];