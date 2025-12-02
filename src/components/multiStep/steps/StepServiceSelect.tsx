'use client';

import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import StepNavigation from '../StepNavigation';
import { SERVICE_OPTIONS } from '@/constants/bookings';
import { BookingData, Service } from '@/types/bookings';

interface StepServiceSelectProps {
  value?: Service;
  onNext: (data: Partial<BookingData>) => void;
}

const StepServiceSelect = ({ value, onNext }: StepServiceSelectProps) => {
  const [selected, setSelected] = useState<Service | undefined>(value);

  const handleNext = (): void => {
    if (selected) {
      onNext({ service: selected });
    }
  };

  return (
    <div className="space-y-6">
      <RadioGroup value={selected} onValueChange={(v) => setSelected(v as Service)}>
        {SERVICE_OPTIONS.map((service) => (
          <div key={service.value} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
            <RadioGroupItem value={service.value} id={service.value} className="mt-1" />
            <Label htmlFor={service.value} className="cursor-pointer flex-1">
              <div className="font-medium">{service.label}</div>
              <div className="text-sm text-gray-500">{service.description}</div>
            </Label>
          </div>
        ))}
      </RadioGroup>

      <StepNavigation
        onNext={handleNext}
        canGoNext={!!selected}
        showPrev={false}
      />
    </div>
  );
}

export default StepServiceSelect;