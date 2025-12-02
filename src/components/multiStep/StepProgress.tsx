'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Step } from '@/types/bookings';

interface StepProgressProps {
  currentStep: number;
  steps: Step[];
}

const StepProgress = ({ currentStep, steps }: StepProgressProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${currentStep > step.id
                  ? 'bg-green-500 border-green-500'
                  : currentStep === step.id
                    ? 'bg-blue-500 border-blue-500'
                    : 'bg-white border-gray-300'
                }`}>
                {currentStep > step.id ? (
                  <CheckCircle2 className="w-6 h-6 text-white" />
                ) : (
                  <span className={`text-sm font-semibold ${currentStep === step.id ? 'text-white' : 'text-gray-400'
                    }`}>
                    {step.id}
                  </span>
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                  {step.name}
                </p>
                <p className="text-xs text-gray-500 hidden sm:block">{step.description}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-8 transition-all ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default StepProgress;
