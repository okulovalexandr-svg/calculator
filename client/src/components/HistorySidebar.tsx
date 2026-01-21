import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Trash2, History, Clock } from "lucide-react";
import { useCalculations, useClearHistory } from "@/hooks/use-calculations";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

interface HistorySidebarProps {
  onSelect: (expression: string) => void;
  className?: string;
}

export function HistorySidebar({ onSelect, className = "" }: HistorySidebarProps) {
  const { data: calculations, isLoading } = useCalculations();
  const { mutate: clearHistory, isPending: isClearing } = useClearHistory();

  return (
    <div className={`flex flex-col h-full bg-card/50 backdrop-blur-sm border-l border-border/50 ${className}`}>
      <div className="p-4 border-b border-border/50 flex items-center justify-between sticky top-0 bg-card/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-2 text-foreground font-semibold">
          <History className="w-4 h-4 text-primary" />
          <span>History</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => clearHistory()}
          disabled={!calculations?.length || isClearing}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          title="Clear history"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted/50 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : !calculations?.length ? (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground text-sm text-center">
              <Clock className="w-8 h-8 mb-2 opacity-20" />
              <p>No calculations yet</p>
            </div>
          ) : (
            <AnimatePresence>
              {calculations.slice().reverse().map((calc) => (
                <motion.div
                  key={calc.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  layout
                  onClick={() => onSelect(calc.result)}
                  className="group relative p-3 rounded-lg bg-background border border-border/50 hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div className="text-xs text-muted-foreground mb-1 flex justify-between">
                    <span>{calc.expression} =</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {calc.createdAt && format(new Date(calc.createdAt), "HH:mm")}
                    </span>
                  </div>
                  <div className="text-lg font-mono font-medium text-foreground truncate">
                    {calc.result}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
