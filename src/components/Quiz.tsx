import { quizData } from '../data';
import Question from './Question';

const Quiz = () => {
  return (
    <div>
      <ul>
        <Question questionData={quizData} />
      </ul>
    </div>
  )
}

export default Quiz
