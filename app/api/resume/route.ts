import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { connection } from "next/server";
import prisma from "../../../lib/prisma";

const ink = rgb(0.09, 0.13, 0.11);
const muted = rgb(0.34, 0.4, 0.36);
const accent = rgb(0.08, 0.53, 0.43);
const rule = rgb(0.78, 0.82, 0.78);

async function buildResume() {
  const document = await PDFDocument.create();
  document.setTitle("Nishita Pandey - Resume");
  document.setAuthor("Nishita Pandey");
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const italic = await document.embedFont(StandardFonts.HelveticaOblique);
  const pages = [];
  let page = document.addPage([612, 792]);
  pages.push(page);
  let y = 748;
  const left = 42;
  const maxWidth = 528;

  const newPage = () => {
    page = document.addPage([612, 792]);
    pages.push(page);
    y = 748;
  };
  const ensureSpace = (height: number) => {
    if (y - height < 48) newPage();
  };
  const addParagraph = (text: string, options: { size?: number; font?: typeof regular; color?: typeof ink; indent?: number; gap?: number } = {}) => {
    const size = options.size ?? 9;
    const font = options.font ?? regular;
    const indent = options.indent ?? 0;
    const lineHeight = size + 3;
    const lines: string[] = [];
    let current = "";
    for (const word of text.split(/\s+/)) {
      const next = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) > maxWidth - indent && current) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    for (const line of lines) {
      ensureSpace(lineHeight);
      page.drawText(line, { x: left + indent, y, size, font, color: options.color ?? ink });
      y -= lineHeight;
    }
    y -= options.gap ?? 2;
  };
  const addSection = (title: string) => {
    ensureSpace(27);
    y -= 3;
    page.drawText(title.toUpperCase(), { x: left, y, size: 9, font: bold, color: accent });
    y -= 6;
    page.drawLine({ start: { x: left, y }, end: { x: 570, y }, thickness: 0.55, color: rule });
    y -= 13;
  };
  const addEntry = (title: string, date: string, details: string[]) => {
    ensureSpace(31);
    page.drawText(title, { x: left, y, size: 9.5, font: bold, color: ink });
    page.drawText(date, { x: 570 - italic.widthOfTextAtSize(date, 8), y: y + 1, size: 8, font: italic, color: muted });
    y -= 13;
    for (const detail of details) addParagraph(`- ${detail}`, { size: 8.5, color: muted, indent: 8, gap: 1 });
    y -= 4;
  };

  page.drawText("NISHITA PANDEY", { x: left, y, size: 22, font: bold, color: ink });
  y -= 18;
  page.drawText("AI/ML ENGINEER  |  DATA ANALYST  |  FULL-STACK DEVELOPER", { x: left, y, size: 9.5, font: bold, color: accent });
  y -= 16;
  page.drawText("nishitapihu.2005@gmail.com  |  nishitapandey.dev  |  github.com/nishita-pandey", { x: left, y, size: 8, font: regular, color: muted });
  y -= 12;
  page.drawText("B.Tech Computer Science (AI & ML)  |  CGPA: 8.75 / 10  |  TCS Ninja offer", { x: left, y, size: 8, font: regular, color: muted });
  y -= 11;

  addSection("Professional summary");
  addParagraph("Final-year computer science student focused on artificial intelligence and machine learning. Builds data pipelines, predictive systems, geospatial analysis, and secure full-stack software, with practical experience at INAMIGOS Foundation.", { size: 8.5, color: muted, gap: 5 });

  addSection("Experience");
  addEntry("ML Developer Intern | INAMIGOS Foundation", "AUG 2026 - SEP 2026", [
    "Developing data transformation and ingestion pipelines for heterogeneous real-world datasets.",
    "Implementing missing-value handling, deduplication, schema alignment, and integrity reporting.",
  ]);
  addSection("Selected projects");
  addEntry("Border Intrusion Pattern Analysis", "PYTHON / GEO AI", [
    "Analyzed GPS trajectories with Kalman filtering, Random Forest scoring, and SHAP explanations across terrain and movement features.",
  ]);
  addEntry("AQI Prediction | Hybrid CNN-LSTM", "88% TEST ACCURACY", [
    "Combined CNN feature extraction and LSTM sequence learning for air-quality prediction; reported 88% unseen test accuracy.",
  ]);
  addEntry("RAG Document Q&A Intelligence Engine", "LANGCHAIN / FAISS", [
    "Built semantic document retrieval and contextual question answering with chunking and source citations.",
  ]);
  addEntry("Real-Time YOLO Object Detection", "YOLOV8 / OPENCV", [
    "Created a real-time computer vision pipeline for object localization and multi-class detection.",
  ]);

  addSection("Technical competencies");
  addParagraph("Programming: Python, C++, JavaScript, TypeScript, SQL  |  ML: Random Forest, CNN, LSTM, YOLO, NLP, RAG, SHAP", { size: 8.2, color: muted, gap: 3 });
  addParagraph("Data: Pandas, NumPy, scikit-learn, GeoPandas, Power BI, Tableau  |  Web: React, Next.js, Node.js, PHP, MySQL", { size: 8.2, color: muted, gap: 3 });
  addParagraph("Systems: SQLite, PostgreSQL, PySide6, Docker, Linux, Git, PySerial, Watchdog", { size: 8.2, color: muted, gap: 3 });

  addSection("Leadership & activities");
  addParagraph("TCS Ninja placement offer; PR Team Lead for college fests; athletics coordinator and volleyball team member.", { size: 8.5, color: muted });

  for (const [index, footerPage] of pages.entries()) {
    footerPage.drawLine({ start: { x: left, y: 34 }, end: { x: 570, y: 34 }, thickness: 0.5, color: rule });
    footerPage.drawText("NISHITA PANDEY  |  PORTFOLIO", { x: left, y: 22, size: 7, font: regular, color: muted });
    footerPage.drawText(`${index + 1} / ${pages.length}`, { x: 550, y: 22, size: 7, font: regular, color: muted });
  }
  return document.save();
}

export async function GET(request: Request) {
  await connection();
  let resume: Uint8Array;
  try {
    resume = await buildResume();
  } catch (error) {
    console.error("Resume PDF could not be generated.", error);
    return new Response("Resume generation is temporarily unavailable.", { status: 500 });
  }

  try {
    await prisma.resumeDownload.create({
      data: { referrer: request.headers.get("referer") },
    });
  } catch (error) {
    console.error("Resume download could not be recorded.", error);
  }

  return new Response(new Uint8Array(resume), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Nishita-Pandey-Resume.pdf"',
      "Cache-Control": "private, no-store",
      "Content-Length": String(resume.length),
    },
  });
}