import { useNavigate } from "react-router-dom";

const Start = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold mb-6">Welcome to the Quiz!</h1>
      <button
        onClick={() => navigate("/quiz")}
        className="px-6 py-2 bg-blue-500 text-white rounded"
      >
        Start Quiz
      </button>
    </div>
  );
};

export default Start;
