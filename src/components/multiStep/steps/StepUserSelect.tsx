'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import StepNavigation from '../StepNavigation';
import { MOCK_USERS } from '@/constants/bookings';
import { BookingData } from '@/types/bookings';

interface StepUserSelectProps {
  value?: string;
  onNext: (data: Partial<BookingData>) => void;
  onPrev: () => void;
}

const StepUserSelect = ({ value, onNext, onPrev }: StepUserSelectProps) => {
  const [selected, setSelected] = useState<string>(value || '');

  const handleNext = (): void => {
    if (selected) {
      onNext({ userId: selected });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {MOCK_USERS.map((user) => (
          <Button
            key={user.id}
            variant={selected === user.id ? 'default' : 'outline'}
            className="w-full justify-start h-auto py-4"
            onClick={() => setSelected(user.id)}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selected === user.id ? 'bg-white text-blue-500' : 'bg-gray-200 text-gray-600'
                }`}>
                {user.name.charAt(0)}
              </div>
              <span className="font-medium">{user.name}</span>
            </div>
          </Button>
        ))}
      </div>

      <StepNavigation
        onNext={handleNext}
        onPrev={onPrev}
        canGoNext={!!selected}
      />
    </div>
  );
}

export default StepUserSelect;