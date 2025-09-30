import { type JSX } from "react";
import "./App.css";
import Quiz from "./components/Quiz";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Result from "./components/Result";
import Start from "./components/Start";

function App(): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
