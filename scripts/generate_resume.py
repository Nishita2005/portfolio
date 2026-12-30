import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf():
    os.makedirs("public", exist_ok=True)
    pdf_path = "public/resume-nishita-pandey.pdf"
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    # Custom styles
    header_title = ParagraphStyle(
        'HeaderTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0F172A')
    )

    header_subtitle = ParagraphStyle(
        'HeaderSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#0D9488')
    )

    contact_style = ParagraphStyle(
        'ContactStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#475569')
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=8,
        spaceAfter=3
    )

    item_title = ParagraphStyle(
        'ItemTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#1E293B')
    )

    item_meta = ParagraphStyle(
        'ItemMeta',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#64748B')
    )

    body_bullet = ParagraphStyle(
        'BodyBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#334155'),
        leftIndent=10
    )

    elements = []

    # Header
    elements.append(Paragraph("NISHITA PANDEY", header_title))
    elements.append(Paragraph("AI/ML Engineer • Data Analyst • Full-Stack Developer", header_subtitle))
    elements.append(Spacer(1, 4))
    elements.append(Paragraph("B.Tech Computer Science (AI & ML) | CGPA: 8.75 / 10 | Placement Offer: TCS (Ninja Role)", contact_style))
    elements.append(Paragraph("Email: nishitapihu.2005@gmail.com | Portfolio: nishitapandey.dev | GitHub: github.com/nishita-pandey | LinkedIn: linkedin.com/in/nishita-pandey", contact_style))
    elements.append(Spacer(1, 6))
    elements.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0D9488'), spaceBefore=2, spaceAfter=6))

    # Professional Summary
    elements.append(Paragraph("<b>PROFESSIONAL SUMMARY</b>", section_heading))
    elements.append(Paragraph("Final-year B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning with proven expertise in building end-to-end data pipelines, predictive ML systems, geospatial analysis, and secure full-stack software. Practical engineering experience at INAMIGOS Foundation. Passionate about turning complex multi-modal data into actionable solutions.", body_bullet))
    elements.append(Spacer(1, 6))

    # Experience
    elements.append(Paragraph("<b>WORK EXPERIENCE</b>", section_heading))
    
    # INAMIGOS
    elements.append(Paragraph("<b>ML Developer Intern</b> — INAMIGOS Foundation <font color='#64748B'>| August 2026 – September 2026</font>", item_title))
    elements.append(Paragraph("• Architected scalable data transformation & ingestion pipelines to process heterogeneous real-world datasets.", body_bullet))
    elements.append(Paragraph("• Implemented automated missing-value handling, deduplication, schema alignment, and feature prioritization.", body_bullet))
    elements.append(Paragraph("• Validated statistical data integrity against operational SLAs and generated executive-level analytical reporting.", body_bullet))
    elements.append(Spacer(1, 4))

    # Key Projects
    elements.append(Paragraph("<b>KEY ENGINEERING & RESEARCH PROJECTS</b>", section_heading))

    # Project 1
    elements.append(Paragraph("<b>Border Intrusion Pattern Analysis using Spatio-Temporal ML</b> <font color='#64748B'>| Python, Random Forest, SHAP, Kalman Filter, Folium, GeoPandas</font>", item_title))
    elements.append(Paragraph("• Built a defence-grade geospatial intelligence system analyzing GPS trajectories and temporal movement signatures.", body_bullet))
    elements.append(Paragraph("• Applied Kalman filtering for trajectory smoothing and Random Forest classification for multi-parameter threat scoring.", body_bullet))
    elements.append(Paragraph("• Integrated SHAP (SHapley Additive exPlanations) for explainable AI reasoning across terrain, velocity, and visibility dimensions.", body_bullet))
    elements.append(Spacer(1, 3))

    # Project 2
    elements.append(Paragraph("<b>AQI Prediction using Hybrid CNN-LSTM Architecture</b> <font color='#64748B'>| Python, PyTorch/TensorFlow, CNN, LSTM, Streamlit</font>", item_title))
    elements.append(Paragraph("• Engineered a hybrid deep learning model combining CNN spatial feature extraction with LSTM temporal sequence learning.", body_bullet))
    elements.append(Paragraph("• Achieved <b>93% training accuracy</b>, <b>88% unseen test accuracy</b>, and a Macro Precision/Recall/F1-score of <b>0.89</b>.", body_bullet))
    elements.append(Spacer(1, 3))

    # Project 3
    elements.append(Paragraph("<b>RAG Document Q&A Intelligence Engine</b> <font color='#64748B'>| Python, LangChain, FAISS, Streamlit, Large Language Models</font>", item_title))
    elements.append(Paragraph("• Developed an end-to-end Retrieval-Augmented Generation (RAG) system for high-accuracy contextual question-answering.", body_bullet))
    elements.append(Paragraph("• Implemented vector embeddings indexing using FAISS with semantic chunking and automated reference citation.", body_bullet))
    elements.append(Spacer(1, 3))

    # Project 4
    elements.append(Paragraph("<b>Real-Time YOLO Object Detection Pipeline</b> <font color='#64748B'>| Python, YOLOv8, OpenCV, Streamlit</font>", item_title))
    elements.append(Paragraph("• Deployed high-throughput computer vision pipeline for real-time bounding box detection and multi-class classification.", body_bullet))
    elements.append(Spacer(1, 3))

    # Secure transfer system
    elements.append(Paragraph("<b>Secure AirGap File Transfer System</b> <font color='#64748B'>| Python, AES-256, SHA-256, PySide6, SQLite</font>", item_title))
    elements.append(Paragraph("• Designed controlled offline file transfer with encryption, integrity checks, a PySide6 operator interface, and SQLite audit logging.", body_bullet))
    elements.append(Spacer(1, 3))

    # Fullstack
    elements.append(Paragraph("<b>Bug Tracker Web System</b> <font color='#64748B'>| PHP, MySQL, JavaScript, HTML, CSS</font>", item_title))
    elements.append(Paragraph("• Built a full-stack application with session authentication, relational schema design, issue tracking, and a dynamic UI.", body_bullet))
    elements.append(Spacer(1, 6))

    # Technical Skills
    elements.append(Paragraph("<b>TECHNICAL COMPETENCIES</b>", section_heading))
    elements.append(Paragraph("• <b>Programming:</b> Python, C++, JavaScript, TypeScript, SQL, HTML5, CSS3", body_bullet))
    elements.append(Paragraph("• <b>AI / Machine Learning:</b> Random Forest, CNN, LSTM, Computer Vision (YOLO), NLP, GenAI, RAG, Kalman Filter, SHAP", body_bullet))
    elements.append(Paragraph("• <b>Data Analytics & BI:</b> Pandas, NumPy, Scikit-Learn, Exploratory Data Analysis (EDA), Power BI, Tableau, Matplotlib/Seaborn", body_bullet))
    elements.append(Paragraph("• <b>Web & Backend:</b> React, Next.js, Node.js, PHP, MySQL, PostgreSQL, SQLite, RESTful APIs, Tailwind CSS", body_bullet))
    elements.append(Paragraph("• <b>Tools & Systems:</b> Git, GitHub, Streamlit, PySide6, Docker, AWS (Basics), Linux/Unix, Watchdog, PySerial", body_bullet))
    elements.append(Spacer(1, 6))

    # Leadership & Extracurriculars
    elements.append(Paragraph("<b>LEADERSHIP & EXTRACURRICULAR ACHIEVEMENTS</b>", section_heading))
    elements.append(Paragraph("• <b>TCS Placement Offer:</b> Selected for TCS Ninja Role through national competitive evaluation.", body_bullet))
    elements.append(Paragraph("• <b>PR Team Lead:</b> Led public relations and event communications for college fests.", body_bullet))
    elements.append(Paragraph("• <b>Athletics Coordinator & College Volleyball Team:</b> Active competitive athlete representing university.", body_bullet))

    doc.build(elements)
    print("PDF generated successfully at:", pdf_path)

if __name__ == "__main__":
    generate_pdf()
