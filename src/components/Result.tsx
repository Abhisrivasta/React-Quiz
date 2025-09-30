import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 0 };

  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold mb-6">Quiz Completed!</h1>
      <p className="text-xl mb-4">
        Your Score: {score} / {total}
      </p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-2 bg-green-500 text-white rounded"
      >
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
