import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../axiosInstance";
import ReactMarkdown from "react-markdown";
import NotFound from "../pages/404NotFoud/NotFound";

const Section = () => {
  const { courseId, sectionId } = useParams();
  const [sectionData, setSectionData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSectionData = async () => {
      try {
        const response = await axiosInstance.get(
          `/course/${courseId}/section/${sectionId}`
        );
        setSectionData(response.data);
      } catch (error) {
        setError(true);
        setErrorMessage("Complete the previous lecture to access this section");
        console.error("Error fetching section data", error);
      }
    };

    fetchSectionData();
  }, [courseId, sectionId]);

  const handleChange = (questionIndex, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      Object.keys(answers).length !== sectionData?.section?.questions.length
    ) {
      setErrorMessage("Please answer all questions before submitting.");
      return;
    }

    const totalQuestions = sectionData?.section?.questions.length;
    let correctCount = 0;

    sectionData?.section?.questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const calculatedScore = (correctCount / totalQuestions) * 100;
    setScore(calculatedScore);

    try {
      const payload = {
        courseId,
        sectionId,
        score: calculatedScore, // Pass correct score value
      };

      const res = await axiosInstance.post("/complete-section", payload);

      if (res.status === 200) {
        setErrorMessage(
          `Section completed successfully! Your score is ${calculatedScore.toFixed(
            2
          )}%`
        );
      } else {
        setErrorMessage(`Failed to complete section: ${res.data.message}`);
      }
    } catch (error) {
      setError(true);
      if (error.response) {
        const status = error.response.status;
        // Handle all 4xx errors
        if (status >= 400 && status < 500) {
          setErrorMessage(
            error.response.data.message || "Client error occurred."
          );
        } else {
          setErrorMessage("An unexpected error occurred. Please try again.");
        }
      } else {
        setErrorMessage("Network error. Please check your connection.");
      }
      console.error("Error submitting score", error);
      <NotFound message={"An error occurred while submitting your score."} />;
    }
  };

  return (
    <div style={{ margin: "20px auto 0 auto", width: "90%" }}>
      {error ? (
        `${errorMessage}`
      ) : (
        <div>
          <h1>{sectionData?.section.title}</h1>
          <ReactMarkdown>{sectionData?.section.content}</ReactMarkdown>
        </div>
      )}

      {sectionData?.section.questions && (
        <div style={{ marginTop: "20px" }}>
          {error && <p style={{ color: "red" }}>{errorMessage}</p>}
          <h2>Questions</h2>
          <form
            onSubmit={handleSubmit}
            style={{ margin: "20px auto", width: "98%" }}
          >
            {sectionData.section.questions.map((question, index) => (
              <div key={index} style={{ marginBottom: "15px" }}>
                <p>
                  {index + 1}. {question.questionText}
                </p>
                {question.options.map((option, idx) => (
                  <div key={idx}>
                    <label>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        checked={answers[index] === option}
                        onChange={() => handleChange(index, option)}
                        className="me-3"
                      />
                      {option}
                    </label>
                  </div>
                ))}
              </div>
            ))}
            <button type="submit" style={{ marginTop: "20px" }}>
              Submit Answers
            </button>
          </form>

          {score !== null && (
            <div style={{ marginTop: "20px" }}>
              <h3>Your Score: {score.toFixed(2)}%</h3>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Section;
