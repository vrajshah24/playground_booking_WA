'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import StepProgress from './StepProgress';
import StepServiceSelect from './steps/StepServiceSelect';
import StepTimeSelect from './steps/StepTimeSelect';
import StepUserSelect from './steps/StepUserSelect';
import StepPayment from './steps/StepPayment';
import { useFormStorage } from '@/hooks/useFormStorage';
import { STEPS } from '@/constants/bookings';
import { BookingData } from '@/types/bookings';

const MultiStepBookingForm = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const { formData, saveData, clearData } = useFormStorage();

  const handleNext = (stepData: Partial<BookingData>): void => {
    saveData(stepData);
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  };

  const handlePrev = (): void => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (): void => {
    console.log('Final Submission:', formData);
    alert('Booking submitted successfully!');
    clearData();
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <StepProgress currentStep={currentStep} steps={STEPS} />

        <Card>
          <CardHeader>
            <CardTitle>{STEPS[currentStep - 1].name}</CardTitle>
            <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && (
              <StepServiceSelect value={formData.service} onNext={handleNext} />
            )}
            {currentStep === 2 && (
              <StepTimeSelect
                value={{ startTime: formData.startTime, endTime: formData.endTime }}
                onNext={handleNext}
                onPrev={handlePrev}
              />
            )}
            {currentStep === 3 && (
              <StepUserSelect
                value={formData.userId}
                onNext={handleNext}
                onPrev={handlePrev}
              />
            )}
            {currentStep === 4 && (
              <StepPayment
                data={formData}
                onPrev={handlePrev}
                onSubmit={handleSubmit}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default MultiStepBookingForm;