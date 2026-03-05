import { Badge } from '../ui/Badge';

const topicColors = {
  'Arithmetic & Number Theory': 'blue',
  'Geometry': 'purple',
  'Patterns & Sequences': 'green',
  'Word Problems & Logic': 'yellow',
  'Algebra (simple equations)': 'red',
  'Combinatorics & Counting': 'blue',
  'Time, Speed & Distance': 'gray',
};

const difficultyLabels = { 1: 'Лесен', 2: 'Среден', 3: 'Труден' };
const difficultyColors = { 1: 'green', 2: 'yellow', 3: 'red' };

export function ProblemCard({ question, questionNumber, totalQuestions }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-sm text-gray-500">
          Въпрос {questionNumber} от {totalQuestions}
        </span>
        <div className="flex gap-2 flex-wrap">
          <Badge color={topicColors[question.topic] || 'gray'}>{question.topic}</Badge>
          <Badge color={difficultyColors[question.difficulty]}>
            {difficultyLabels[question.difficulty]}
          </Badge>
          <Badge color="blue">{question.points} т.</Badge>
        </div>
      </div>

      <p className="text-lg font-medium text-gray-900 leading-relaxed">
        {question.text}
      </p>

      {question.image && question.image_description && (
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-blue-50">
          <div className="flex items-start gap-2">
            <span className="text-blue-500 text-lg shrink-0">🖼</span>
            <div>
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Изображение</p>
              <p className="text-sm text-blue-800">{question.image_description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
