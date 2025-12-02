'use client';

import { MOCK_USERS, SERVICE_PRICES } from '@/constants/bookings';
import StepNavigation from '../StepNavigation';
import { BookingData } from '@/types/bookings';

interface StepPaymentProps {
  data: BookingData;
  onPrev: () => void;
  onSubmit: () => void;
}

const StepPayment = ({ data, onPrev, onSubmit }: StepPaymentProps) => {
  const totalAmount = data.service ? SERVICE_PRICES[data.service] : 0;
  const userName = MOCK_USERS.find(u => u.id === data.userId)?.name || '';

  return (
    <div className="space-y-6">
      <div className="p-4 border rounded-lg space-y-3">
        <h3 className="font-semibold text-lg">Booking Summary</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Service:</span>
            <span className="font-medium capitalize">{data.service}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Time:</span>
            <span className="font-medium">{data.startTime} - {data.endTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">User:</span>
            <span className="font-medium">{userName}</span>
          </div>
        </div>

        <div className="pt-3 border-t">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Total Amount:</span>
            <span className="text-2xl font-bold text-blue-600">₹{totalAmount}</span>
          </div>
        </div>
      </div>

      <StepNavigation
        onPrev={onPrev}
        onSubmit={onSubmit}
        isLastStep={true}
      />
    </div>
  );
}

export default StepPayment;
