import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface AnswerOption {
  answerText: string;
  isCorrect: boolean;
}

interface QuizQuestion {
  questionText: string;
  answerOptions: AnswerOption[];
}

type MyQuiz = QuizQuestion[];

const Quiz = ({ questionData }: { questionData: MyQuiz }) => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number | null }>({});
  const [score, setScore] = useState(0);

  const navigate = useNavigate();
  const quiz = questionData[index];

  const handleOptionChange = (i: number, isCorrect: boolean) => {
    if (answers[index] === undefined && isCorrect) {
      setScore(score + 1);
    }

    setAnswers({
      ...answers,
      [index]: i,
    });
  };

  const handleNext = () => {
    if (index < questionData.length - 1) {
      setIndex(index + 1);
    } else {
      navigate("/result", { state: { score, total: questionData.length } });
    }
  };

  const handlePrevious = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-center text-2xl font-bold mb-4">QuizApp</h1>

      <h2 className="text-lg mb-2">
        {index + 1}. {quiz.questionText}
      </h2>

      <ol className="mb-4 space-y-2">
        {quiz.answerOptions.map((option, i) => (
          <li key={i}>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name={`question-${index}`}
                checked={answers[index] === i}
                onChange={() => handleOptionChange(i, option.isCorrect)}
                disabled={answers[index] !== undefined}
              />
              <span>{option.answerText}</span>
            </label>
          </li>
        ))}
      </ol>

      <div className="flex justify-between mb-4">
        <button
          onClick={handlePrevious}
          disabled={index === 0}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          {index === questionData.length - 1 ? "Finish" : "Next"}
        </button>
      </div>

    </div>
  );
};

export default Quiz;
