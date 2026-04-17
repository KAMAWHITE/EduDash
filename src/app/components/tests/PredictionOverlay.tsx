import { Button } from "../ui/button";
import { cn } from "../ui/utils";

interface PredictionOverlayProps {
  questionsCount: number;
  userGuess: number | null;
  setUserGuess: (guess: number) => void;
  onSubmitGuess: () => void;
}

export function PredictionOverlay({
  questionsCount,
  userGuess,
  setUserGuess,
  onSubmitGuess,
}: PredictionOverlayProps) {
  return (
    <div className="fixed top-[73px] left-0 lg:left-64 right-0 bottom-0 z-30 flex items-center justify-center bg-orange-600 p-4">
      <div className="w-full max-w-2xl space-y-6 sm:space-y-8 text-center">
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white px-2">
            What do you think was your score in this test?
          </h2>
          <p className="text-lg sm:text-xl text-white/80">
            Select the number of questions you believe you answered correctly.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
          {Array.from({ length: questionsCount + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setUserGuess(i)}
              className={cn(
                "h-12 w-12 sm:h-16 sm:w-16 rounded-xl sm:rounded-2xl text-xl sm:text-2xl font-bold transition-all duration-300 shadow-lg border-2",
                userGuess === i
                  ? "bg-white text-orange-600 border-white scale-110"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              )}
            >
              {i}
            </button>
          ))}
        </div>

        <div className="pt-8">
          <Button
            size="lg"
            disabled={userGuess === null}
            onClick={onSubmitGuess}
            className="bg-white text-orange-600 hover:bg-white/90 px-12 py-6 text-xl font-bold shadow-2xl transition-transform active:scale-95"
          >
            Check My Real Score
          </Button>
        </div>
      </div>
    </div>
  );
}
