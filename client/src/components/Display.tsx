import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface DisplayProps {
  expression: string;
  result: string;
  className?: string;
}

export function Display({ expression, result, className }: DisplayProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  const expressionRef = useRef<HTMLDivElement>(null);

  // Auto scroll to end when content changes
  useEffect(() => {
    if (expressionRef.current) {
      expressionRef.current.scrollLeft = expressionRef.current.scrollWidth;
    }
  }, [expression]);

  return (
    <div className={cn("flex flex-col justify-end items-end p-6 sm:p-8 space-y-2 bg-gradient-to-b from-background to-muted/30", className)}>
      <div 
        ref={expressionRef}
        className="w-full text-right text-muted-foreground text-lg sm:text-xl font-mono overflow-x-auto scrollbar-none whitespace-nowrap opacity-80"
      >
        {expression || "0"}
      </div>
      <div 
        ref={resultRef}
        className="w-full text-right text-4xl sm:text-5xl md:text-6xl font-bold font-mono text-foreground tracking-tighter break-all"
      >
        {result || "0"}
      </div>
    </div>
  );
}
