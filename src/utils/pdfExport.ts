import jsPDF from "jspdf";
import type { Session, Week } from "../data/courseData";

async function getRegularFont(){
  const response = await fetch("/fonts/NotoSans-Regular.ttf");

    const buffer = await response.arrayBuffer();

    const binary = new Uint8Array(buffer);

    let binaryString = "";

    binary.forEach((b) => {
        binaryString += String.fromCharCode(b);
    });

    const base64 = btoa(binaryString);

    return base64;
}

async function getBoldFont(){
  const response = await fetch("/fonts/NotoSans-Bold.ttf");

    const buffer = await response.arrayBuffer();

    const binary = new Uint8Array(buffer);

    let binaryString = "";

    binary.forEach((b) => {
        binaryString += String.fromCharCode(b);
    });

    const base64 = btoa(binaryString);

    return base64;
}

async function getItalicFont(){
  const response = await fetch("/fonts/NotoSans-Italic.ttf");

    const buffer = await response.arrayBuffer();

    const binary = new Uint8Array(buffer);

    let binaryString = "";

    binary.forEach((b) => {
        binaryString += String.fromCharCode(b);
    });

    const base64 = btoa(binaryString);

    return base64;
}

const COLORS = {
  primary: [67, 56, 202] as [number, number, number],
  primaryLight: [238, 242, 255] as [number, number, number],
  secondary: [139, 92, 246] as [number, number, number],
  success: [16, 185, 129] as [number, number, number],
  warning: [245, 158, 11] as [number, number, number],
  info: [59, 130, 246] as [number, number, number],
  danger: [239, 68, 68] as [number, number, number],
  dark: [15, 23, 42] as [number, number, number],
  gray: [100, 116, 139] as [number, number, number],
  lightGray: [248, 250, 252] as [number, number, number],
  border: [226, 232, 240] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

function setColor(doc: jsPDF, color: [number, number, number], type: "fill" | "text" | "draw" = "text") {
  if (type === "fill") doc.setFillColor(color[0], color[1], color[2]);
  else if (type === "draw") doc.setDrawColor(color[0], color[1], color[2]);
  else doc.setTextColor(color[0], color[1], color[2]);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars

async function addPageHeader(doc: jsPDF, title: string, subtitle: string, pageWidth: number) {
  // Header bar
  setColor(doc, COLORS.primary, "fill");
  doc.roundedRect(14, 12, pageWidth - 28, 28, 4, 4, "F");

  setColor(doc, COLORS.white);
  doc.setFontSize(14);
  doc.setFont("NotoSansBold", "bold");
  doc.text(title, 22, 23);

  doc.setFontSize(9);
  doc.setFont("NotoSansRegular", "normal");
  doc.text(subtitle, 22, 33);

  // Decorative dots
  setColor(doc, [255, 255, 255, 60] as any, "fill");
  doc.circle(pageWidth - 20, 26, 10, "F");
  doc.circle(pageWidth - 35, 26, 6, "F");
}

function addFooter(doc: jsPDF, pageNum: number, totalPages: number, sessionTitle: string, pageWidth: number, pageHeight: number) {
  setColor(doc, COLORS.border, "draw");
  doc.setLineWidth(0.3);
  doc.line(14, pageHeight - 14, pageWidth - 14, pageHeight - 14);

  setColor(doc, COLORS.gray);
  doc.setFontSize(8);
  doc.setFont("NotoSansRegular", "normal");
  doc.text(`Web Dev Tutor — ${sessionTitle}`, 14, pageHeight - 8);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - 14, pageHeight - 8, { align: "right" });
}

function wrapText(doc: jsPDF, text: string, _x: number, maxWidth: number, fontSize: number): string[] {
  doc.setFontSize(fontSize);
  return doc.splitTextToSize(text, maxWidth);
}

export async function exportSessionPDF(session: Session, week: Week) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  
  doc.addFileToVFS("NotoSansRegular.ttf", await getRegularFont());
  doc.addFont("NotoSansRegular.ttf", "NotoSansRegular", "normal");

  doc.addFileToVFS("NotoSansBold.ttf", await getBoldFont());
  doc.addFont("NotoSansBold.ttf", "NotoSansBold", "bold");

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  let y = 0;
  let currentPage = 1;

  const checkPageBreak = (requiredHeight: number) => {
    if (y + requiredHeight > pageHeight - 20) {
      doc.addPage();
      currentPage++;
      y = 50;
      addPageHeader(
        doc,
        `Week ${week.id}: ${week.title}`,
        `${session.title}: ${session.subtitle} (continued)`,
        pageWidth
      );
    }
  };

  // --- PAGE 1: Cover ---
  // Background
  setColor(doc, COLORS.primaryLight, "fill");
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Top decorative band
  setColor(doc, COLORS.primary, "fill");
  doc.rect(0, 0, pageWidth, 70, "F");

  // Decorative circles
  setColor(doc, COLORS.secondary, "fill");
  doc.circle(pageWidth - 20, 15, 25, "F");
  setColor(doc, [99, 102, 241] as [number,number,number], "fill");
  doc.circle(pageWidth - 5, 55, 18, "F");
  setColor(doc, [167, 139, 250] as [number,number,number], "fill");
  doc.circle(15, -5, 20, "F");

  // Course badge
  setColor(doc, COLORS.white);
  doc.setFontSize(9);
  doc.setFont("NotoSansBold", "bold");
  doc.text("📚 WEB DEVELOPMENT COURSE", margin, 18);

  // Week label
  doc.setFontSize(11);
  doc.setFont("NotoSansRegular", "normal");
  doc.text(`Week ${week.id} — ${week.title}`, margin, 28);

  // Session icon + title
  doc.setFontSize(28);
  doc.setFont("NotoSansBold", "bold");
  doc.text(`${session.icon}`, margin, 48);

  doc.setFontSize(20);
  doc.setFont("NotoSansBold", "bold");
  doc.text(session.title, margin + 14, 44);

  doc.setFontSize(13);
  doc.setFont("NotoSansRegular", "normal");
  doc.text(session.subtitle, margin + 14, 53);

  // Duration badge
  setColor(doc, COLORS.secondary, "fill");
  doc.roundedRect(margin, 58, 36, 8, 3, 3, "F");
  setColor(doc, COLORS.white);
  doc.setFontSize(9);
  doc.setFont("NotoSansBold", "bold");
  doc.text(`⏱ ${session.duration}`, margin + 3, 63.5);

  // Topics covered box
  y = 82;
  setColor(doc, COLORS.white, "fill");
  const topicsBoxHeight = 12 + session.topics.length * 8;
  doc.roundedRect(margin, y, contentWidth, topicsBoxHeight, 5, 5, "F");
  setColor(doc, COLORS.border, "draw");
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, topicsBoxHeight, 5, 5, "S");

  setColor(doc, COLORS.primary);
  doc.setFontSize(11);
  doc.setFont("NotoSansBold", "bold");
  doc.text("📋 Topics Covered in This Session", margin + 5, y + 9);

  y += 16;
  setColor(doc, COLORS.dark);
  doc.setFont("NotoSansRegular", "normal");
  doc.setFontSize(10);
  session.topics.forEach((topic, i) => {
    setColor(doc, COLORS.success, "fill");
    doc.circle(margin + 8, y + i * 8 - 1.5, 1.5, "F");
    setColor(doc, COLORS.dark);
    doc.text(topic, margin + 13, y + i * 8);
  });

  y += session.topics.length * 8 + 10;

  // Info strip
  setColor(doc, COLORS.primary, "fill");
  doc.roundedRect(margin, y, contentWidth, 14, 3, 3, "F");
  setColor(doc, COLORS.white);
  doc.setFontSize(9);
  doc.setFont("NotoSansBold", "bold");
  doc.text(
    `💡 These notes accompany the live session. Follow along with your code editor open!`,
    margin + 5,
    y + 9
  );

  // Footer on cover
  addFooter(doc, 1, 99, `${session.title}: ${session.subtitle}`, pageWidth, pageHeight);

  // --- CONTENT PAGES ---
  doc.addPage();
  currentPage = 2;
  addPageHeader(
    doc,
    `Week ${week.id}: ${week.title}`,
    `${session.title}: ${session.subtitle}`,
    pageWidth
  );
  y = 50;

  for (const block of session.content) {
    switch (block.type) {
      case "heading": {
        checkPageBreak(20);
        setColor(doc, COLORS.primary, "fill");
        doc.roundedRect(margin, y - 4, contentWidth, 14, 3, 3, "F");
        setColor(doc, COLORS.white);
        doc.setFontSize(13);
        doc.setFont("NotoSansBold", "bold");
        doc.text(block.text || "", margin + 4, y + 5.5);
        y += 18;
        break;
      }

      case "subheading": {
        checkPageBreak(14);
        y += 4;
        setColor(doc, COLORS.dark);
        doc.setFontSize(12);
        doc.setFont("NotoSansBold", "bold");
        doc.text(block.text || "", margin, y);
        y += 2;
        setColor(doc, COLORS.primary, "draw");
        doc.setLineWidth(0.6);
        doc.line(margin, y, margin + contentWidth, y);
        y += 6;
        break;
      }

      case "paragraph": {
        const lines = wrapText(doc, block.text || "", margin, contentWidth, 10);
        checkPageBreak(lines.length * 5 + 4);
        setColor(doc, COLORS.dark);
        doc.setFont("NotoSansRegular", "normal");
        doc.setFontSize(10);
        doc.text(lines, margin, y);
        y += lines.length * 5 + 4;
        break;
      }

      case "list": {
        if (!block.items) break;
        checkPageBreak(block.items.length * 8 + 4);
        block.items.forEach((item) => {
          const lines = wrapText(doc, item, margin + 7, contentWidth - 7, 9.5);
          checkPageBreak(lines.length * 5 + 3);
          setColor(doc, COLORS.primary, "fill");
          doc.circle(margin + 2.5, y - 1, 1.5, "F");
          setColor(doc, COLORS.dark);
          doc.setFont("NotoSansRegular", "normal");
          doc.setFontSize(9.5);
          doc.text(lines, margin + 6, y);
          y += lines.length * 5 + 3;
        });
        y += 2;
        break;
      }

      case "tip": {
        const lines = wrapText(doc, block.text || "", margin + 6, contentWidth - 8, 9.5);
        const boxH = lines.length * 5 + 10;
        checkPageBreak(boxH + 4);
        setColor(doc, [236, 253, 245] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "F");
        setColor(doc, COLORS.success, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "S");
        // Left accent
        setColor(doc, COLORS.success, "fill");
        doc.roundedRect(margin, y, 3, boxH, 1.5, 1.5, "F");
        setColor(doc, [6, 78, 59] as [number,number,number]);
        doc.setFontSize(9.5);
        doc.setFont("NotoSansRegular", "normal");
        doc.text(lines, margin + 7, y + 7);
        y += boxH + 5;
        break;
      }

      case "warning": {
        const lines = wrapText(doc, block.text || "", margin + 6, contentWidth - 8, 9.5);
        const boxH = lines.length * 5 + 10;
        checkPageBreak(boxH + 4);
        setColor(doc, [255, 251, 235] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "F");
        setColor(doc, COLORS.warning, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "S");
        setColor(doc, COLORS.warning, "fill");
        doc.roundedRect(margin, y, 3, boxH, 1.5, 1.5, "F");
        setColor(doc, [120, 53, 15] as [number,number,number]);
        doc.setFontSize(9.5);
        doc.setFont("NotoSansRegular", "normal");
        doc.text(lines, margin + 7, y + 7);
        y += boxH + 5;
        break;
      }

      case "info": {
        const lines = wrapText(doc, block.text || "", margin + 6, contentWidth - 8, 9.5);
        const boxH = lines.length * 5 + 10;
        checkPageBreak(boxH + 4);
        setColor(doc, [239, 246, 255] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "F");
        setColor(doc, COLORS.info, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "S");
        setColor(doc, COLORS.info, "fill");
        doc.roundedRect(margin, y, 3, boxH, 1.5, 1.5, "F");
        setColor(doc, [30, 64, 175] as [number,number,number]);
        doc.setFontSize(9.5);
        doc.setFont("NotoSansRegular", "normal");
        doc.text(lines, margin + 7, y + 7);
        y += boxH + 5;
        break;
      }

      case "analogy": {
        const lines = wrapText(doc, block.text || "", margin + 6, contentWidth - 8, 9.5);
        const boxH = lines.length * 5 + 10;
        checkPageBreak(boxH + 4);
        setColor(doc, [245, 243, 255] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "F");
        setColor(doc, COLORS.secondary, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "S");
        setColor(doc, COLORS.secondary, "fill");
        doc.roundedRect(margin, y, 3, boxH, 1.5, 1.5, "F");
        setColor(doc, [76, 29, 149] as [number,number,number]);
        doc.setFontSize(9.5);
        doc.setFont("NotoSansItalic", "italic");
        doc.text(lines, margin + 7, y + 7);
        doc.setFont("NotoSansRegular", "normal");
        y += boxH + 5;
        break;
      }

      case "code": {
        if (!block.code) break;
        const codeLines = block.code.code.split("\n");
        const boxH = codeLines.length * 5 + 16;
        checkPageBreak(boxH + 8);

        // Header
        setColor(doc, [30, 30, 46] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, 10, 3, 3, "F");
        setColor(doc, COLORS.white);
        doc.setFontSize(8);
        doc.setFont("NotoSansBold", "bold");
        doc.text(`📄 ${block.code.caption || block.code.language.toUpperCase()}`, margin + 4, y + 6.5);

        // Dots
        const dotColors: [number,number,number][] = [[239, 68, 68], [250, 204, 21], [34, 197, 94]];
        dotColors.forEach((c, i) => {
          setColor(doc, c, "fill");
          doc.circle(pageWidth - margin - 6 - i * 7, y + 5, 2.5, "F");
        });

        y += 10;

        // Code body
        setColor(doc, [22, 22, 38] as [number,number,number], "fill");
        doc.rect(margin, y, contentWidth, boxH - 10, "F");

        setColor(doc, [180, 190, 210] as [number,number,number]);
        doc.setFontSize(8);
        doc.setFont("courier", "normal");

        codeLines.forEach((line, i) => {
          const lineY = y + 6 + i * 5;
          // Line number
          setColor(doc, [80, 90, 110] as [number,number,number]);
          doc.text(String(i + 1).padStart(2, " "), margin + 2, lineY);
          // Code line
          setColor(doc, [180, 190, 210] as [number,number,number]);
          const safeLine = line.length > 85 ? line.substring(0, 85) + "..." : line;
          doc.text(safeLine, margin + 10, lineY);
        });

        y += boxH - 8;
        doc.setFont("NotoSansRegular", "normal");
        y += 6;
        break;
      }

      case "diagram": {
        if (!block.diagram) break;
        checkPageBreak(30);
        const boxH = 16;
        setColor(doc, COLORS.primaryLight, "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "F");
        setColor(doc, COLORS.primary, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, "S");
        setColor(doc, COLORS.primary);
        doc.setFontSize(9);
        doc.setFont("NotoSansBold", "bold");
        doc.text(
          `🖼️  [Interactive Diagram: ${block.diagram.title}] — See the live tutorial for the full visual`,
          margin + 5,
          y + 10
        );
        y += boxH + 5;
        break;
      }

      case "quiz": {
        if (!block.quiz) break;
        const optionLines = block.quiz.options.map((o) =>
          wrapText(doc, o, margin + 16, contentWidth - 18, 9.5)
        );
        const totalLines = optionLines.reduce((sum, l) => sum + l.length, 0);
        const boxH = 14 + 10 + totalLines * 5 + block.quiz.options.length * 4 + 6;
        checkPageBreak(boxH + 8);

        setColor(doc, [238, 242, 255] as [number,number,number], "fill");
        doc.roundedRect(margin, y, contentWidth, boxH, 4, 4, "F");
        setColor(doc, COLORS.primary, "draw");
        doc.setLineWidth(0.5);
        doc.roundedRect(margin, y, contentWidth, boxH, 4, 4, "S");

        // Badge
        setColor(doc, COLORS.primary, "fill");
        doc.roundedRect(margin + 4, y + 4, 28, 7, 2, 2, "F");
        setColor(doc, COLORS.white);
        doc.setFontSize(7.5);
        doc.setFont("NotoSansBold", "bold");
        doc.text("🧠 QUIZ", margin + 6, y + 9);

        // Question
        const questionLines = wrapText(doc, block.quiz.question, margin + 5, contentWidth - 10, 10);
        setColor(doc, COLORS.dark);
        doc.setFont("NotoSansBold", "bold");
        doc.setFontSize(10);
        doc.text(questionLines, margin + 5, y + 17);
        let qy = y + 17 + questionLines.length * 5 + 3;

        // Options
        const letters = ["A", "B", "C", "D"];
        block.quiz.options.forEach((_opt, i) => {
          const lines = optionLines[i];
          const isAnswer = i === block.quiz!.answer;
          const oBoxH = lines.length * 5 + 6;

          if (isAnswer) {
            setColor(doc, [209, 250, 229] as [number,number,number], "fill");
          } else {
            setColor(doc, COLORS.white, "fill");
          }
          doc.roundedRect(margin + 5, qy, contentWidth - 10, oBoxH, 2, 2, "F");
          setColor(doc, isAnswer ? COLORS.success : COLORS.border, "draw");
          doc.roundedRect(margin + 5, qy, contentWidth - 10, oBoxH, 2, 2, "S");

          // Letter badge
          setColor(doc, isAnswer ? COLORS.success : COLORS.gray, "fill");
          doc.circle(margin + 10, qy + oBoxH / 2, 3, "F");
          setColor(doc, COLORS.white);
          doc.setFontSize(7);
          doc.setFont("NotoSansBold", "bold");
          doc.text(letters[i], margin + 8.2, qy + oBoxH / 2 + 2.5);

          setColor(doc, isAnswer ? [6, 78, 59] as [number,number,number] : COLORS.dark);
          doc.setFont(`NotoSans${isAnswer ? "Bold" : "Regular"}`, isAnswer ? "bold" : "normal");
          doc.setFontSize(9.5);
          doc.text(lines, margin + 15, qy + 5);

          if (isAnswer) {
            setColor(doc, COLORS.success);
            doc.setFontSize(8);
            doc.text("✓ Answer", margin + contentWidth - 22, qy + oBoxH / 2 + 1);
          }

          qy += oBoxH + 2;
        });

        // Explanation
        const expLines = wrapText(doc, `💡 ${block.quiz.explanation}`, margin + 6, contentWidth - 10, 8.5);
        setColor(doc, [6, 78, 59] as [number,number,number]);
        doc.setFont("NotoSansItalic", "italic");
        doc.setFontSize(8.5);
        doc.text(expLines, margin + 6, qy + 4);

        y = qy + expLines.length * 4.5 + 8;
        break;
      }

      default:
        break;
    }
  }

  // --- ASSIGNMENT PAGE (if last session in week) ---
  if (week.assignment) {
    doc.addPage();
    currentPage++;
    y = 0;

    // Header
    setColor(doc, COLORS.primary, "fill");
    doc.rect(0, 0, pageWidth, 50, "F");

    setColor(doc, COLORS.secondary, "fill");
    doc.circle(pageWidth - 15, 10, 20, "F");
    setColor(doc, [99, 102, 241] as [number,number,number], "fill");
    doc.circle(pageWidth + 5, 45, 15, "F");

    setColor(doc, COLORS.white);
    doc.setFontSize(9);
    doc.setFont("NotoSansBold", "bold");
    doc.text("📝 WEEK ASSIGNMENT", margin, 20);
    doc.setFontSize(16);
    doc.text(week.assignment.title, margin, 35);

    y = 62;

    // Description
    const descLines = wrapText(doc, week.assignment.description, margin, contentWidth, 10);
    setColor(doc, COLORS.dark);
    doc.setFont("NotoSansRegular", "normal");
    doc.setFontSize(10);
    doc.text(descLines, margin, y);
    y += descLines.length * 5 + 8;

    // Requirements
    setColor(doc, COLORS.primary, "fill");
    doc.roundedRect(margin, y, contentWidth, 10, 3, 3, "F");
    setColor(doc, COLORS.white);
    doc.setFontSize(10);
    doc.setFont("NotoSansBold", "bold");
    doc.text("✅ Requirements", margin + 4, y + 7);
    y += 14;

    week.assignment.requirements.forEach((req) => {
      const lines = wrapText(doc, req, margin + 10, contentWidth - 12, 9.5);
      checkPageBreak(lines.length * 5 + 5);

      setColor(doc, COLORS.success, "fill");
      doc.roundedRect(margin + 2, y - 3, 6, 6, 1.5, 1.5, "F");
      setColor(doc, COLORS.white);
      doc.setFontSize(8);
      doc.setFont("NotoSansBold", "bold");
      doc.text("✓", margin + 3, y + 1);

      setColor(doc, COLORS.dark);
      doc.setFont("NotoSansRegular", "normal");
      doc.setFontSize(9.5);
      doc.text(lines, margin + 11, y);
      y += lines.length * 5 + 4;
    });

    // Bonus
    if (week.assignment.bonusChallenge) {
      y += 4;
      checkPageBreak(30);
      const bonusLines = wrapText(doc, week.assignment.bonusChallenge, margin + 6, contentWidth - 10, 9.5);
      const bonusH = bonusLines.length * 5 + 14;
      setColor(doc, [255, 251, 235] as [number,number,number], "fill");
      doc.roundedRect(margin, y, contentWidth, bonusH, 4, 4, "F");
      setColor(doc, COLORS.warning, "draw");
      doc.roundedRect(margin, y, contentWidth, bonusH, 4, 4, "S");
      setColor(doc, [120, 53, 15] as [number,number,number]);
      doc.setFont("NotoSansBold", "bold");
      doc.setFontSize(9.5);
      doc.text("⭐ BONUS CHALLENGE", margin + 5, y + 8);
      doc.setFont("NotoSansRegular", "normal");
      doc.text(bonusLines, margin + 5, y + 15);
      y += bonusH + 6;
    }

    // Submission reminder
    y += 4;
    checkPageBreak(20);
    setColor(doc, [239, 246, 255] as [number,number,number], "fill");
    doc.roundedRect(margin, y, contentWidth, 16, 3, 3, "F");
    setColor(doc, COLORS.info, "draw");
    doc.roundedRect(margin, y, contentWidth, 16, 3, 3, "S");
    setColor(doc, [30, 64, 175] as [number,number,number]);
    doc.setFontSize(9);
    doc.setFont("NotoSansBold", "bold");
    doc.text("📬 Submission", margin + 5, y + 7);
    doc.setFont("NotoSansRegular", "normal");
    doc.text("Submit your completed HTML file to your tutor by the end of the week.", margin + 5, y + 13);

    addFooter(doc, currentPage, currentPage, `Week ${week.id} Assignment`, pageWidth, pageHeight);
  }

  // Fix page numbers on all pages
  const totalPages = (doc as any).internal.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    addFooter(
      doc,
      i,
      totalPages,
      `${session.title}: ${session.subtitle}`,
      pageWidth,
      pageHeight
    );
  }

  doc.save(`Week${week.id}_${session.title.replace(" ", "")}_${session.subtitle.replace(/\s+/g, "_")}.pdf`);
}
