export interface AnswerOption {
  answerText: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  questionText: string;
  answerOptions: AnswerOption[];
}

export const quizData: QuizQuestion[] = [
  {
    questionText: "What is the capital of France?",
    answerOptions: [
      { answerText: "Paris", isCorrect: true },
      { answerText: "London", isCorrect: false },
      { answerText: "Berlin", isCorrect: false },
      { answerText: "Madrid", isCorrect: false },
    ],
  },
  {
    questionText: "Who wrote 'Hamlet'?",
    answerOptions: [
      { answerText: "William Shakespeare", isCorrect: true },
      { answerText: "Charles Dickens", isCorrect: false },
      { answerText: "Mark Twain", isCorrect: false },
      { answerText: "Leo Tolstoy", isCorrect: false },
    ],
  },
  {
    questionText: "What is 2 + 2?",
    answerOptions: [
      { answerText: "3", isCorrect: false },
      { answerText: "4", isCorrect: true },
      { answerText: "22", isCorrect: false },
      { answerText: "5", isCorrect: false },
    ],
  },
  {
    questionText: "Which planet is known as the Red Planet?",
    answerOptions: [
      { answerText: "Mars", isCorrect: true },
      { answerText: "Venus", isCorrect: false },
      { answerText: "Jupiter", isCorrect: false },
      { answerText: "Saturn", isCorrect: false },
    ],
  },
  {
    questionText: "What is the largest ocean on Earth?",
    answerOptions: [
      { answerText: "Pacific Ocean", isCorrect: true },
      { answerText: "Atlantic Ocean", isCorrect: false },
      { answerText: "Indian Ocean", isCorrect: false },
      { answerText: "Arctic Ocean", isCorrect: false },
    ],
  },
  {
    questionText: "Who painted the Mona Lisa?",
    answerOptions: [
      { answerText: "Leonardo da Vinci", isCorrect: true },
      { answerText: "Vincent van Gogh", isCorrect: false },
      { answerText: "Pablo Picasso", isCorrect: false },
      { answerText: "Claude Monet", isCorrect: false },
    ],
  },
  {
    questionText: "Which language is used for web apps?",
    answerOptions: [
      { answerText: "JavaScript", isCorrect: true },
      { answerText: "Python", isCorrect: false },
      { answerText: "C++", isCorrect: false },
      { answerText: "Java", isCorrect: false },
    ],
  },
  {
    questionText: "Which is the smallest prime number?",
    answerOptions: [
      { answerText: "2", isCorrect: true },
      { answerText: "1", isCorrect: false },
      { answerText: "0", isCorrect: false },
      { answerText: "3", isCorrect: false },
    ],
  },
  {
    questionText: "Which continent is the Sahara Desert located in?",
    answerOptions: [
      { answerText: "Africa", isCorrect: true },
      { answerText: "Asia", isCorrect: false },
      { answerText: "Australia", isCorrect: false },
      { answerText: "South America", isCorrect: false },
    ],
  },
  {
    questionText: "What gas do plants absorb from the atmosphere?",
    answerOptions: [
      { answerText: "Carbon Dioxide", isCorrect: true },
      { answerText: "Oxygen", isCorrect: false },
      { answerText: "Nitrogen", isCorrect: false },
      { answerText: "Hydrogen", isCorrect: false },
    ],
  },
  {
    questionText: "Which is the fastest land animal?",
    answerOptions: [
      { answerText: "Cheetah", isCorrect: true },
      { answerText: "Lion", isCorrect: false },
      { answerText: "Horse", isCorrect: false },
      { answerText: "Tiger", isCorrect: false },
    ],
  },
  {
    questionText: "What is the boiling point of water at sea level?",
    answerOptions: [
      { answerText: "100°C", isCorrect: true },
      { answerText: "90°C", isCorrect: false },
      { answerText: "80°C", isCorrect: false },
      { answerText: "120°C", isCorrect: false },
    ],
  },
  {
    questionText: "Which planet is closest to the Sun?",
    answerOptions: [
      { answerText: "Mercury", isCorrect: true },
      { answerText: "Venus", isCorrect: false },
      { answerText: "Earth", isCorrect: false },
      { answerText: "Mars", isCorrect: false },
    ],
  },
  {
    questionText: "Who invented the telephone?",
    answerOptions: [
      { answerText: "Alexander Graham Bell", isCorrect: true },
      { answerText: "Thomas Edison", isCorrect: false },
      { answerText: "Nikola Tesla", isCorrect: false },
      { answerText: "Guglielmo Marconi", isCorrect: false },
    ],
  },
  {
    questionText: "What is the chemical symbol for gold?",
    answerOptions: [
      { answerText: "Au", isCorrect: true },
      { answerText: "Ag", isCorrect: false },
      { answerText: "Gd", isCorrect: false },
      { answerText: "Go", isCorrect: false },
    ],
  },
  {
    questionText: "Which country gifted the Statue of Liberty to the USA?",
    answerOptions: [
      { answerText: "France", isCorrect: true },
      { answerText: "England", isCorrect: false },
      { answerText: "Germany", isCorrect: false },
      { answerText: "Italy", isCorrect: false },
    ],
  },
  {
    questionText: "How many continents are there on Earth?",
    answerOptions: [
      { answerText: "7", isCorrect: true },
      { answerText: "6", isCorrect: false },
      { answerText: "5", isCorrect: false },
      { answerText: "8", isCorrect: false },
    ],
  },
  {
    questionText: "What is the hardest natural substance on Earth?",
    answerOptions: [
      { answerText: "Diamond", isCorrect: true },
      { answerText: "Gold", isCorrect: false },
      { answerText: "Iron", isCorrect: false },
      { answerText: "Silver", isCorrect: false },
    ],
  },
  {
    questionText: "Which ocean is the largest?",
    answerOptions: [
      { answerText: "Pacific Ocean", isCorrect: true },
      { answerText: "Atlantic Ocean", isCorrect: false },
      { answerText: "Indian Ocean", isCorrect: false },
      { answerText: "Arctic Ocean", isCorrect: false },
    ],
  },
  {
    questionText: "Who is known as the father of computers?",
    answerOptions: [
      { answerText: "Charles Babbage", isCorrect: true },
      { answerText: "Alan Turing", isCorrect: false },
      { answerText: "Bill Gates", isCorrect: false },
      { answerText: "Steve Jobs", isCorrect: false },
    ],
  },
];
