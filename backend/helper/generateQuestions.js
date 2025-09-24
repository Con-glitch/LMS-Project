require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = process.env.GEMINI_AI_APIKEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const generateQuestions = async (sectionText, numOfQuestions) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  try {
    const prompt = `
      Based on the following text, generate ${numOfQuestions} multiple-choice questions. Each question should:
      - Include a "questionText" describing the question.
      - Provide 4 distinct answer choices inside an "options" array.
      - Specify the correct option explicitly using "correctAnswer" by repeating the exact text from one of the options.

      Text: "${sectionText}"

      The output should strictly match this format:
      {
        "questions": [
          {
            "questionText": "What is the primary objective of security design?",
            "options": [
              "To improve network performance",
              "To systematically exclude flaws and prevent unauthorized actions",
              "To achieve complete data encryption",
              "To enhance user experience"
            ],
            "correctAnswer": "To systematically exclude flaws and prevent unauthorized actions"
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);

    // Remove possible Markdown code block formatting
    const cleanResponse = result.response
      .text()
      .replace(/```json|```/g, "")
      .trim();

    const response = JSON.parse(cleanResponse); // Parse clean JSON
    return response.questions;
  } catch (error) {
    console.log(error);
  }
};

module.exports = { generateQuestions };
