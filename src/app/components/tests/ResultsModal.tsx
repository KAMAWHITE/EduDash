import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

interface ResultsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  questionsCount: number;
  correctCount: number;
  userGuess: number | null;
  scorePercent: number;
}

export function ResultsModal({
  isOpen,
  onOpenChange,
  questionsCount,
  correctCount,
  userGuess,
  scorePercent,
}: ResultsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl bg-card text-white border-white/20 p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl font-bold">Test Results Summary</DialogTitle>
          <DialogDescription className="text-white/80 text-lg">
            Great job! You have completed the test. Here is how you did.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
            <div className="rounded-2xl bg-white/5 p-4 sm:p-6 border border-white/10 text-center">
              <p className="text-[10px] text-white/60 font-bold tracking-[0.2em] mb-2 uppercase">Total Questions</p>
              <p className="text-4xl sm:text-5xl font-black text-white">{questionsCount}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4 sm:p-6 border border-white/10 text-center">
              <p className="text-[10px] text-white/60 font-bold tracking-[0.2em] mb-2 uppercase">Your Prediction</p>
              <p className="text-4xl sm:text-5xl font-black text-white">{userGuess}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/10 p-4 sm:p-6 border border-white/20 text-center">
              <p className="text-[10px] text-white/60 font-bold tracking-[0.2em] mb-1 uppercase">Correct Answers</p>
              <p className="text-3xl sm:text-4xl font-black text-white">{correctCount}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 sm:p-6 border border-white/20 text-center">
              <p className="text-[10px] text-white/60 font-bold tracking-[0.2em] mb-1 uppercase">Actual Percent</p>
              <p className="text-3xl sm:text-4xl font-black text-white">{scorePercent}%</p>
            </div>
          </div>
        </div>
        <DialogFooter className="mt-8">
          <Button
            className="w-full h-14 bg-white text-primary hover:bg-white/90 text-lg font-bold rounded-xl shadow-xl transition-all active:scale-95"
            onClick={() => onOpenChange(false)}
          >
            View Detailed Results
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
