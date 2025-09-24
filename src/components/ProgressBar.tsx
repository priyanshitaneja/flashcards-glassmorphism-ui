interface ProgressBarProps {
  known: number;
  learning: number;
  new_cards: number;
  total: number;
}

export default function ProgressBar({ known, learning, new_cards, total }: ProgressBarProps) {
  const knownPercent = (known / total) * 100;
  const learningPercent = (learning / total) * 100;
  const newPercent = (new_cards / total) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-gray-600 mb-2">
        <span>Progress</span>
        <span>{Math.round(knownPercent)}% mastered</span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div className="h-full flex">
          {/* Known (Green) */}
          <div
            className="bg-green-500 transition-all duration-500"
            style={{ width: `${knownPercent}%` }}
          ></div>
          {/* Learning (Orange) */}
          <div
            className="bg-orange-400 transition-all duration-500"
            style={{ width: `${learningPercent}%` }}
          ></div>
          {/* New (Gray) */}
          <div
            className="bg-gray-300 transition-all duration-500"
            style={{ width: `${newPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
          <span>Known: {known}</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-orange-400 rounded-full mr-1"></div>
          <span>Learning: {learning}</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
          <span>New: {new_cards}</span>
        </div>
      </div>
    </div>
  );
}
