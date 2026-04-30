import { CheckCircle2 } from 'lucide-react';

export interface Step {
  number: number;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  details?: string[];
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function StepProgress({ steps, currentStep, onStepClick }: StepProgressProps) {
  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
        <div
          className="absolute left-4 top-0 w-0.5 bg-primary transition-all duration-500"
          style={{ height: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />

        <div className="space-y-6 relative">
          {steps.map((step, index) => {
            const isCurrent = index === currentStep;
            const isCompleted = index < currentStep;
            const isClickable = onStepClick && (isCompleted || isCurrent);

            return (
              <div
                key={index}
                className={`flex gap-4 ${isClickable ? 'cursor-pointer' : ''}`}
                onClick={() => isClickable && onStepClick(index)}
              >
                {/* Step Circle */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-primary border-primary'
                        : isCurrent
                        ? 'bg-primary border-primary animate-pulse'
                        : 'bg-background border-border'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
                    ) : (
                      <span className={isCurrent ? 'text-primary-foreground' : 'text-muted-foreground'}>
                        {step.number}
                      </span>
                    )}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className={isCurrent ? 'text-primary' : ''}>{step.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                    </div>
                    {isCurrent && (
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded">
                        In Progress
                      </span>
                    )}
                    {isCompleted && (
                      <span className="text-xs px-2 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded">
                        Completed
                      </span>
                    )}
                  </div>

                  {step.details && (isCurrent || isCompleted) && (
                    <ul className="space-y-1 mt-3 text-sm text-muted-foreground">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Dots (Optional - for quick navigation) */}
      <div className="flex items-center justify-center gap-2 pt-4 border-t border-border">
        {steps.map((_, index) => (
          <button
            key={index}
            onClick={() => onStepClick && onStepClick(index)}
            disabled={!onStepClick || index > currentStep}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentStep
                ? 'w-8 bg-primary'
                : index < currentStep
                ? 'bg-primary/50 hover:bg-primary'
                : 'bg-muted'
            } ${index <= currentStep && onStepClick ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            aria-label={`Go to step ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
