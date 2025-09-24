const fs = require("fs");
const path = require("path");
const { PDFDocument } = require("pdf-lib");
const pdfParse = require("pdf-parse");
const { generateQuestions } = require("./generateQuestions");

const extractTextAndQuestionsFromPDF = async (
  pdfPath,
  outputJson,
  outputTxt,
  pagesPerSection = 3
) => {
  try {
    const dataBuffer = fs.readFileSync(pdfPath);
    const pdfDoc = await PDFDocument.load(dataBuffer);

    const sections = [];
    const totalPages = pdfDoc.getPageCount();

    for (let i = 0; i < totalPages; i += pagesPerSection) {
      const sectionDoc = await PDFDocument.create();
      const startPage = i;
      const endPage = Math.min(i + pagesPerSection, totalPages);
      const pageIndices = Array.from({ length: endPage - startPage }, (_, idx) => startPage + idx);
      const copiedPages = await sectionDoc.copyPages(pdfDoc, pageIndices);
      copiedPages.forEach((page) => sectionDoc.addPage(page));
      const sectionPdfBytes = await sectionDoc.save();
      const sectionPdfBuffer = Buffer.from(sectionPdfBytes);
      const pdfData = await pdfParse(sectionPdfBuffer);
      const sectionText = pdfData.text;
      const sectionQuestions = await generateQuestions(sectionText, 5);

      sections.push({
        title: `Lecture ${sections.length + 1}`,
        content: sectionText.trim(),
        questions: sectionQuestions,
      });
    }

    // Generate questions for the entire PDF
    const fullText = sections.map((sec) => sec.content).join("\n\n");
    const fullTextQuestions = await generateQuestions(fullText, 15);

    // Write results to JSON and text files
    const result = {
      fullTextQuestions,
      sections,
    };

    fs.writeFileSync(outputJson, JSON.stringify(result, null, 2), "utf-8");//this line is for debugging purposes

    const textContent = sections
      .map((sec) => `### ${sec.title}\n${sec.content}\n`)
      .join("\n");
    fs.writeFileSync(outputTxt, textContent, "utf-8");

    console.log(`PDF split, questions generated, and saved to ${outputJson} and ${outputTxt}`);//this line is for debugging purposes

    return result;
  } catch (error) {
    console.error("Error processing PDF:", error);
    return { error: "Failed to split PDF or generate questions" };
  }
};

module.exports = { extractTextAndQuestionsFromPDF };