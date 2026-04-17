import { VocabularyCardNew } from "../VocabularyCardNew";
import { vocabularyData } from "../../data/vocabulary-complete";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface UnitContentProps {
  unitId: number;
}

export function UnitContent({ unitId }: UnitContentProps) {
  const unit = vocabularyData.find((u) => u.id === unitId);
  
  if (!unit) {
    return (
      <div className="flex items-center justify-center p-12">
        <p className="text-xl font-medium text-muted-foreground">Unit not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:text-left text-center">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
              <Badge variant="outline" className="text-sm">Unit {unit.id}</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{unit.title}</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Master the vocabulary essential for this unit's topics and themes.
            </p>
          </div>
          <Badge variant="secondary" className="text-base sm:text-lg px-4 py-2 self-center">
            {unit.partA.length + unit.partB.length} words
          </Badge>
        </div>
      </div>

      {/* Vocabulary Cards */}
      <Tabs defaultValue="partA" className="space-y-6">
        <TabsList className="grid w-full max-w-md mx-auto sm:mx-0 grid-cols-2">
          <TabsTrigger value="partA">Part A ({unit.partA.length})</TabsTrigger>
          <TabsTrigger value="partB">Part B ({unit.partB.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="partA" className="space-y-6 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {unit.partA.map((item, index) => (
              <VocabularyCardNew
                key={`${item.word}-${index}`}
                word={item.word}
                translation={item.translation}
                definition={item.definition}
                partOfSpeech={item.partOfSpeech}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="partB" className="space-y-6 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {unit.partB.map((item, index) => (
              <VocabularyCardNew
                key={`${item.word}-${index}`}
                word={item.word}
                translation={item.translation}
                definition={item.definition}
                partOfSpeech={item.partOfSpeech}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
