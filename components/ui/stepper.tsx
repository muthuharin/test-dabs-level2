import { cn } from "@/lib/utils";

interface StepperProps {
  currentStep: number;
  totalSteps: number;
}

export function Stepper({ currentStep, totalSteps }: StepperProps) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="relative flex items-center py-4">
      {/* Gray line — full width behind everything */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 rounded-full bg-muted-foreground/25" />

      {/* Blue line on top — progress based on current step */}
      <div
        className="absolute top-1/2 -translate-y-1/2 left-0 h-0.5 rounded-full bg-primary z-[1]"
        style={{
          width:
            currentStep >= totalSteps
              ? "100%"
              : `${20 + (currentStep / totalSteps) * 60}%`,
        }}
      />

      {/* Leading spacer */}
      <div className="w-[20%]" />

      {steps.map((step, index) => (
        <div key={step} className="contents">
          {/* Step circle */}
          <div
            className={cn(
              "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
              step <= currentStep
                ? "bg-primary text-primary-foreground"
                : "border-2 border-muted-foreground/30 bg-background text-muted-foreground"
            )}
          >
            {step}
          </div>

          {/* Spacer between steps (not after the last one) */}
          {index < totalSteps - 1 && <div className="flex-1" />}
        </div>
      ))}

      {/* Trailing spacer */}
      <div className="w-[20%]" />
    </div>
  );
}
