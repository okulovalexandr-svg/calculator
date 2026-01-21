import { useState, useCallback, useEffect } from "react";
import * as math from "mathjs";
import { HistorySidebar } from "@/components/HistorySidebar";
import { Keypad } from "@/components/Keypad";
import { Display } from "@/components/Display";
import { useCreateCalculation } from "@/hooks/use-calculations";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { History } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [lastCalculated, setLastCalculated] = useState(false);
  
  const { mutate: saveCalculation, isPending } = useCreateCalculation();
  const { toast } = useToast();

  const handleInput = useCallback((val: string) => {
    if (lastCalculated) {
      if (['+', '-', '*', '/'].includes(val)) {
        // Continue with result
        setExpression(result + val);
      } else {
        // Start fresh
        setExpression(val);
      }
      setLastCalculated(false);
      setResult("");
    } else {
      setExpression(prev => prev + val);
    }
  }, [lastCalculated, result]);

  const handleClear = useCallback(() => {
    setExpression("");
    setResult("");
    setLastCalculated(false);
  }, []);

  const handleDelete = useCallback(() => {
    if (lastCalculated) {
      handleClear();
    } else {
      setExpression(prev => prev.slice(0, -1));
    }
  }, [lastCalculated, handleClear]);

  const handleCalculate = useCallback(async () => {
    if (!expression) return;
    
    try {
      // Evaluate expression using mathjs for safety and precision
      const calculated = math.evaluate(expression);
      
      // Format number to avoid floating point ugliness but keep precision
      const formattedResult = math.format(calculated, { precision: 14 });
      
      setResult(String(formattedResult));
      setLastCalculated(true);
      
      // Save to backend
      saveCalculation({
        expression,
        result: String(formattedResult),
      });
      
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Invalid Expression",
        description: "Please check your calculation syntax.",
      });
    }
  }, [expression, saveCalculation, toast]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      
      if (/[0-9.]/.test(key)) handleInput(key);
      if (['+', '-', '*', '/', '(', ')'].includes(key)) handleInput(key);
      if (key === 'Enter') { e.preventDefault(); handleCalculate(); }
      if (key === 'Backspace') handleDelete();
      if (key === 'Escape') handleClear();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInput, handleDelete, handleClear, handleCalculate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        
        {/* Calculator Main Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-3xl shadow-2xl shadow-black/5 border border-border overflow-hidden relative"
        >
          {/* Mobile History Toggle */}
          <div className="absolute top-4 right-4 lg:hidden z-10">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full shadow-sm">
                  <History className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="p-0 w-80">
                <HistorySidebar 
                  onSelect={(val) => {
                    handleInput(val);
                  }}
                  className="border-none h-full" 
                />
              </SheetContent>
            </Sheet>
          </div>

          <Display expression={expression} result={result} className="h-48 sm:h-64" />
          
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
          
          <Keypad 
            onInput={handleInput}
            onClear={handleClear}
            onDelete={handleDelete}
            onCalculate={handleCalculate}
            isCalculating={isPending}
          />
        </motion.div>

        {/* Desktop History Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden lg:block h-[600px] bg-card rounded-3xl shadow-xl shadow-black/5 border border-border overflow-hidden sticky top-6"
        >
          <HistorySidebar 
            onSelect={(val) => {
              if (lastCalculated) {
                setExpression(val);
                setLastCalculated(false);
                setResult("");
              } else {
                setExpression(prev => prev + val);
              }
            }}
            className="h-full border-l-0 bg-transparent"
          />
        </motion.div>

      </div>
    </div>
  );
}
