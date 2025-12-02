'use client';

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import StepNavigation from '../StepNavigation';
import { BookingData } from '@/types/bookings';

interface StepTimeSelectProps {
  value: { startTime?: string; endTime?: string };
  onNext: (data: Partial<BookingData>) => void;
  onPrev: () => void;
}

const StepTimeSelect = ({ value, onNext, onPrev }: StepTimeSelectProps) => {
  const [startTime, setStartTime] = useState<string>(value.startTime || '');
  const [endTime, setEndTime] = useState<string>(value.endTime || '');

  const times = Array.from({ length: 24 }, (_, h) =>
    `${String(h).padStart(2, '0')}:00`
  );

  const handleStartTimeChange = (time: string): void => {
    setStartTime(time);
    const [h] = time.split(':').map(Number);
    const endHour = (h + 1) % 24;
    setEndTime(`${String(endHour).padStart(2, '0')}:00`);
  };

  const handleNext = (): void => {
    if (startTime) {
      onNext({ startTime, endTime });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Start Time</Label>
        <Select value={startTime} onValueChange={handleStartTimeChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select start time" />
          </SelectTrigger>
          <SelectContent>
            {times.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {endTime && (
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600">End Time</p>
          <p className="text-lg font-semibold">{endTime}</p>
        </div>
      )}

      <StepNavigation
        onNext={handleNext}
        onPrev={onPrev}
        canGoNext={!!startTime}
      />
    </div>
  );
}

export default StepTimeSelect;