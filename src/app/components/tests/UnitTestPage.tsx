import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { Brain, CheckCircle2, CircleHelp, RotateCcw } from "lucide-react";
import { vocabularyData } from "../../data/vocabulary-complete";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { cn } from "../ui/utils";
import { buildUnitQuestions } from "../../lib/test-utils";
import { PredictionOverlay } from "./PredictionOverlay";
import { ResultsModal } from "./ResultsModal";

export function UnitTestPage() {
  const params = useParams();
  const unitId = Number(params.unitId);
  const unit = vocabularyData.find((item) => item.id === unitId);
  const questions = useMemo(() => buildUnitQuestions(unitId), [unitId]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [userGuess, setUserGuess] = useState<number | null>(null);
  const [showResultsModal, setShowResultsModal] = useState(false);

  if (!unit) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Test not found</CardTitle>
          <CardDescription>This unit test does not exist.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const correctCount = questions.filter((question, index) => answers[index] === question.correctAnswer).length;
  const scorePercent = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setIsPredicting(false);
    setUserGuess(null);
    setShowResultsModal(false);
  };

  const handleSubmitGuess = () => {
    setIsPredicting(false);
    setIsSubmitted(true);
    setShowResultsModal(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isPredicting) {
    return (
      <PredictionOverlay 
        questionsCount={questions.length}
        userGuess={userGuess}
        setUserGuess={setUserGuess}
        onSubmitGuess={handleSubmitGuess}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Brain className="h-8 w-8 text-primary" />
            <Badge variant="outline">Unit {unit.id} Test</Badge>
          </div>
          <div>
            <h1 className="text-3xl font-bold">{unit.title}</h1>
            <p className="text-muted-foreground">
              Choose the correct word for each definition.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link to="/tests">All Tests</Link>
          </Button>
          <Button variant="secondary" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((question, questionIndex) => {
          const selectedAnswer = answers[questionIndex];
          const isCorrect = selectedAnswer === question.correctAnswer;

          return (
            <Card key={`${unit.id}-${questionIndex}`} className="border-white/20 bg-card shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-white font-bold">
                  <CircleHelp className="h-5 w-5 text-white/90" />
                  Question {questionIndex + 1}
                </CardTitle>
                <CardDescription className="text-white/90 font-medium">{question.prompt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => {
                    const isSelected = selectedAnswer === option;
                    const showCorrect = isSubmitted && option === question.correctAnswer;
                    const showWrong = isSubmitted && isSelected && option !== question.correctAnswer;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => !isSubmitted && setAnswers((current) => ({ ...current, [questionIndex]: option }))}
                        className={cn(
                          "rounded-xl border p-4 text-left transition-all duration-200 shadow-sm",
                          isSelected ? "border-white bg-white text-primary shadow-md" : "border-white/20 bg-white/10 text-white hover:bg-white/20",
                          showCorrect && "border-white bg-white text-green-600 font-bold",
                          showWrong && "border-white/60 bg-red-500/80 text-white",
                        )}
                        disabled={isSubmitted}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-semibold">{option}</span>
                          {showCorrect ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : null}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isSubmitted ? (
                  <p className={cn("mt-4 text-sm font-bold px-3 py-1.5 rounded-md inline-block", isCorrect ? "bg-white/90 text-green-600" : "bg-white/90 text-red-600")}>
                    {isCorrect
                      ? "Correct answer."
                      : `Correct answer: ${question.correctAnswer}`}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-card p-6 shadow-xl text-white">
        <div>
          <h2 className="text-xl font-bold">Finish the unit test</h2>
          <p className="text-sm text-white/90">
            Submit when you are ready to check your answers.
          </p>
        </div>
        <Button onClick={() => setIsPredicting(true)} disabled={Object.keys(answers).length !== questions.length || isSubmitted} className="bg-white text-primary hover:bg-white/90 shadow-lg font-bold">
          Submit Test
        </Button>
      </div>

      <ResultsModal 
        isOpen={showResultsModal}
        onOpenChange={setShowResultsModal}
        questionsCount={questions.length}
        correctCount={correctCount}
        userGuess={userGuess}
        scorePercent={scorePercent}
      />
    </div>
  );
}
