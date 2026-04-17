import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface VocabularyCardNewProps {
  word: string;
  translation: string;
  definition: string;
  partOfSpeech?: string;
}

export function VocabularyCardNew({
  word,
  translation,
  definition,
  partOfSpeech,
}: VocabularyCardNewProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all hover:border-white shadow-lg border-white/20 group">
      <CardContent className="p-5">
        <div className="mb-3">
          <h3 className="text-xl font-bold mb-1 text-white group-hover:scale-105 transition-transform origin-left">
            {word}
          </h3>
          <p className="text-sm text-white/80 italic font-medium">{translation}</p>
        </div>
        <div className="bg-white/10 dark:bg-black/20 rounded-lg p-3 mb-3 border border-white/10 backdrop-blur-sm">
          <p className="text-sm leading-relaxed text-white/95">{definition}</p>
        </div>
        {partOfSpeech && (
          <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-none">
            {partOfSpeech}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
