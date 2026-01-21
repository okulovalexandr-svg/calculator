import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface KeypadProps {
  onInput: (val: string) => void;
  onClear: () => void;
  onDelete: () => void;
  onCalculate: () => void;
  isCalculating?: boolean;
}

export function Keypad({ onInput, onClear, onDelete, onCalculate, isCalculating }: KeypadProps) {
  const keys = [
    { label: "C", action: onClear, variant: "destructive" as const, span: 1 },
    { label: "(", action: () => onInput("("), variant: "secondary" as const, span: 1 },
    { label: ")", action: () => onInput(")"), variant: "secondary" as const, span: 1 },
    { label: "÷", action: () => onInput("/"), variant: "secondary" as const, span: 1 },
    
    { label: "7", action: () => onInput("7"), variant: "default" as const, span: 1 },
    { label: "8", action: () => onInput("8"), variant: "default" as const, span: 1 },
    { label: "9", action: () => onInput("9"), variant: "default" as const, span: 1 },
    { label: "×", action: () => onInput("*"), variant: "secondary" as const, span: 1 },
    
    { label: "4", action: () => onInput("4"), variant: "default" as const, span: 1 },
    { label: "5", action: () => onInput("5"), variant: "default" as const, span: 1 },
    { label: "6", action: () => onInput("6"), variant: "default" as const, span: 1 },
    { label: "-", action: () => onInput("-"), variant: "secondary" as const, span: 1 },
    
    { label: "1", action: () => onInput("1"), variant: "default" as const, span: 1 },
    { label: "2", action: () => onInput("2"), variant: "default" as const, span: 1 },
    { label: "3", action: () => onInput("3"), variant: "default" as const, span: 1 },
    { label: "+", action: () => onInput("+"), variant: "secondary" as const, span: 1 },
    
    { label: "0", action: () => onInput("0"), variant: "default" as const, span: 1 },
    { label: ".", action: () => onInput("."), variant: "default" as const, span: 1 },
    { label: "⌫", action: onDelete, variant: "destructive" as const, span: 1 },
    { label: "=", action: onCalculate, variant: "primary" as const, span: 1 },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 p-4 sm:p-6 bg-card/30">
      {keys.map((key) => {
        let styles = "h-14 sm:h-16 text-lg sm:text-xl font-medium rounded-2xl transition-all active:scale-95";
        
        if (key.variant === "primary") {
          styles = cn(styles, "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/30");
        } else if (key.variant === "secondary") {
          styles = cn(styles, "bg-primary/10 text-primary hover:bg-primary/20");
        } else if (key.variant === "destructive") {
          styles = cn(styles, "bg-destructive/10 text-destructive hover:bg-destructive/20");
        } else {
          styles = cn(styles, "bg-background text-foreground hover:bg-accent hover:text-accent-foreground border border-border/50 hover:border-border shadow-sm");
        }

        return (
          <Button
            key={key.label}
            onClick={key.action}
            disabled={isCalculating && key.variant === "primary"}
            className={styles}
            variant="ghost"
          >
            {key.label}
          </Button>
        );
      })}
    </div>
  );
}
