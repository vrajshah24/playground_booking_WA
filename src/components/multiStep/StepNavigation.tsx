'use client';

import { Button } from '@/components/ui/button';

interface StepNavigationProps {
    onNext?: () => void;
    onPrev?: () => void;
    onSubmit?: () => void;
    canGoNext?: boolean;
    isLastStep?: boolean;
    showPrev?: boolean;
}

const StepNavigation = ({
    onNext,
    onPrev,
    onSubmit,
    canGoNext = true,
    isLastStep = false,
    showPrev = true
}: StepNavigationProps) => {
    return (
        <div className="flex gap-3">
            {showPrev && onPrev && (
                <Button variant="outline" onClick={onPrev} className="flex-1">
                    Back
                </Button>
            )}
            {isLastStep && onSubmit ? (
                <Button onClick={onSubmit} className="flex-1 bg-green-600 hover:bg-green-700">
                    Confirm Booking
                </Button>
            ) : onNext ? (
                <Button onClick={onNext} disabled={!canGoNext} className="flex-1">
                    Next
                </Button>
            ) : null}
        </div>
    );
}

export default StepNavigation;