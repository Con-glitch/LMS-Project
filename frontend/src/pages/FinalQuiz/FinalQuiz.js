import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../axiosInstance";

const FinalQuiz = () => {
  const { courseId } = useParams();
  const [questionData, setQuestionData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await axiosInstance.get(`/final-quiz/${courseId}`);
        setQuestionData(response.data.finalQuiz);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || "Error fetching final quiz"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [courseId]);

  // Handle answer selection
  const handleAnswerSelect = (questionIndex, selectedOption) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionIndex]: selectedOption,
    }));
  };

  // Function to calculate the final score
  const calculateScore = () => {
    let correctAnswers = 0;
    questionData.questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctAnswers++;
      }
    });

    // Calculate percentage score
    return ((correctAnswers / questionData.questions.length) * 100).toFixed(2);
  };

  // Submit quiz answers
  const handleSubmit = async () => {
    const finalScore = calculateScore();
    setScore(finalScore); // Update UI with score

    try {
      const response = await axiosInstance.post(`/submit-quiz"`, {
        courseId,
        score: finalScore, // Send calculated score
      });

      setErrorMessage("");
      alert("Final quiz submitted successfully!");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Error submitting quiz");
    }
  };

  if (loading) return <p>Loading final quiz...</p>;
  if (errorMessage) return <p style={{ color: "red" }}>{errorMessage}</p>;

  return (
    <div>
      <h2>Final Quiz</h2>
      {questionData?.questions?.length > 0 ? (
        <div>
          {questionData.questions.map((question, index) => (
            <div key={index}>
              <p>{question.question}</p>
              {question.options.map((option, optIndex) => (
                <label key={optIndex} style={{ display: "block" }}>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    checked={answers[index] === option}
                    onChange={() => handleAnswerSelect(index, option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit}>Submit Quiz</button>
          {score !== null && <p>Your Score: {score}%</p>}
        </div>
      ) : (
        <p>No quiz available for this course.</p>
      )}
    </div>
  );
};

export default FinalQuiz;
