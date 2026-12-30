        import { ArrowDown, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CodeXml } from "lucide-react";
        import ContactForm from "./components/ContactForm";
        import WaterRipple from "./components/WaterRipple";

        const projects = [
          { number: "01", type: "GEOSPATIAL INTELLIGENCE", title: "Border intrusion pattern analysis", description: "Analyzes GPS trajectories and temporal movement signatures with Kalman smoothing, Random Forest threat scoring, and SHAP explanations across terrain, velocity, and visibility.", tools: "Python / Random Forest / SHAP / Kalman Filter / GeoPandas", visual: "project-map", mark: "SPATIO-TEMPORAL ML" },
          { number: "02", type: "TIME-SERIES ML", title: "AQI prediction with a hybrid CNN-LSTM", description: "Combines CNN spatial feature extraction with LSTM temporal learning. Reported results: 93% training accuracy, 88% unseen test accuracy, and 0.89 macro precision/recall/F1.", tools: "Python / PyTorch / TensorFlow / CNN-LSTM / Streamlit", visual: "project-air", mark: "88% UNSEEN TEST ACCURACY" },
          { number: "03", type: "RETRIEVAL-AUGMENTED GENERATION", title: "RAG document Q&A intelligence engine", description: "Contextual document question-answering with semantic chunking, FAISS vector indexing, and automatically cited source references.", tools: "Python / LangChain / FAISS / Streamlit / LLMs", visual: "project-rag", mark: "SOURCE-CITED ANSWERS" },
          { number: "04", type: "COMPUTER VISION", title: "Real-time YOLO object detection", description: "A high-throughput detection pipeline for real-time bounding boxes and multi-class object classification.", tools: "Python / YOLOv8 / OpenCV / Streamlit", visual: "project-yolo", mark: "LIVE DETECTION PIPELINE" },
          { number: "05", type: "FULL-STACK WEB SYSTEMS", title: "Bug Tracker", description: "Built a practical web application with session authentication, relational schema design, issue tracking, and a dynamic interface.", tools: "PHP / MySQL / JavaScript / HTML / CSS", visual: "project-web", mark: "AUTHENTICATED WEB APP" },
        ];

        const skills = [
          ["Programming", "Python · C++ · JavaScript · TypeScript · SQL"],
          ["AI & machine learning", "Random Forest · CNN/LSTM · YOLO · NLP · RAG · SHAP"],
          ["Data & analytics", "Pandas · NumPy · scikit-learn · Power BI · Tableau"],
          ["Web & backend", "React · Next.js · Node.js · PHP · MySQL · PostgreSQL"],
          ["Tools & systems", "Git · Streamlit · PySide6 · Docker · AWS · Linux · PySerial"],
        ];

        export default function Home() {
          return (
            <>
              <WaterRipple />
              <header className="site-header">
                <a className="wordmark" href="#home" aria-label="Nishita Pandey, home">NP<span>.</span></a>
                <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
                <a className="header-resume" href="/api/resume">Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
              </header>

              <main id="home">
                <section className="hero section-wrap">
                  <div className="hero-copy">
                    <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
                    <h1>Good models.<br />Grounded in the <em>real world.</em></h1>
                    <p className="hero-intro">I&apos;m Nishita Pandey, an AI/ML engineer, data analyst, and full-stack developer building practical systems from complex data.</p>
                    <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDownRight size={17} aria-hidden="true" /></a><a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={15} aria-hidden="true" /></a></div>
                    <div className="hero-meta"><span>BASED IN INDIA</span><span>AI & ML · DATA · FULL-STACK</span></div>
                  </div>

                  <div className="hero-visual" aria-label="Illustration of signal paths and a model confidence reading">
                    <div className="visual-topline"><span>PROJECT NOTE / 01</span><span>GEOSPATIAL ML</span></div>
                    <div className="signal-field">
                      <div className="signal-ring ring-one" /><div className="signal-ring ring-two" /><div className="signal-ring ring-three" />
                      <div className="signal-axis axis-x" /><div className="signal-axis axis-y" />
                      <span className="signal-point point-a" /><span className="signal-point point-b" /><span className="signal-point point-c" /><span className="signal-point point-d" />
                      <span className="signal-center"><span /></span>
                      <span className="signal-caption caption-a">OBSERVED<br />TRAJECTORY</span><span className="signal-caption caption-b">SHAP<br />EXPLANATION</span>
                    </div>
                    <div className="visual-readout"><div><span className="readout-label">MODEL EXPLANATION</span><strong>SHAP</strong></div><div className="readout-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><span className="readout-state">FEATURE CONTRIBUTIONS <span>↗</span></span></div>
                    <div className="visual-foot"><span>SPATIO-TEMPORAL ANALYSIS</span><span>01 — 05</span></div>
                  </div>
                  <a className="scroll-cue" href="#work" aria-label="Scroll to selected work"><ArrowDown size={16} aria-hidden="true" /></a>
                </section>

                <section className="work-section section-wrap" id="work">
                  <div className="section-heading"><div><p className="eyebrow">A FEW THINGS I&apos;VE BUILT</p><h2>Selected work<span className="accent-dot">.</span></h2></div><p>Applied intelligence, thoughtful interfaces, and systems built for the conditions they actually meet.</p></div>
                  <div className="project-grid">
                    {projects.map((project) => (
                      <article className="project-card" key={project.number}>
                        <div className={`project-visual ${project.visual}`} aria-hidden="true">
                          <span className="project-stamp">{project.mark}</span>
                          {project.visual === "project-map" && <><i className="map-contour contour-a" /><i className="map-contour contour-b" /><i className="map-path" /><b className="map-marker marker-a" /><b className="map-marker marker-b" /><b className="map-marker marker-c" /><span className="map-coordinate">TRAJECTORY / EXPLAINABLE ML</span></>}
                          {project.visual === "project-air" && <><div className="air-bars">{[32, 54, 43, 74, 58, 84, 66, 94, 72, 80, 56, 70].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><span className="air-line line-a" /><span className="air-line line-b" /><span className="air-metric">PM<span>2.5</span><b>18.4</b></span></>}
                          {project.visual === "project-rag" && <><div className="doc-sheet sheet-back" /><div className="doc-sheet sheet-front"><i /><i /><i /><i /><i /></div><div className="rag-answer"><span>ANSWER / SOURCE</span><b>Contextual<br />response</b><i>CITATION INCLUDED</i></div></>}
                          {project.visual === "project-yolo" && <div className="vision-frame"><span className="vision-box box-a"><i>PERSON</i></span><span className="vision-box box-b"><i>OBJECT</i></span><span className="vision-box box-c"><i>VEHICLE</i></span><b className="vision-crosshair" /></div>}
                          {project.visual === "project-web" && <><div className="web-window"><span className="web-top"><i /><i /><i /><b>BUG TRACKER / DASHBOARD</b></span><div className="web-content"><span className="web-sidebar" /><div className="web-tickets"><i /><i /><i /><i /></div></div></div><div className="web-window web-window-back"><span className="web-top"><i /><i /><i /><b>ISSUE OVERVIEW</b></span><div className="web-menu"><i /><i /><i /></div></div></>}
                        </div>
                        <div className="project-info"><div className="project-kicker"><span>{project.number} / 05</span><span>{project.type}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tools">{project.tools}</div></div>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="experience-section">
                  <div className="section-wrap experience-inner">
                    <div className="section-heading experience-heading"><div><p className="eyebrow">WHERE I&apos;VE BEEN</p><h2>Learning by doing<span className="accent-dot">.</span></h2></div><p>Close to the data, close to the people using the tools.</p></div>
                    <div className="experience-list">
                      <article className="experience-row"><span className="experience-date">AUG 2026 — SEP 2026</span><div><h3>ML Developer Intern <span>· INAMIGOS Foundation</span></h3><p>Architected data transformation and ingestion pipelines; implemented missing-value handling, deduplication, and schema alignment; validated data quality against operational SLAs.</p></div><span className="experience-index">01</span></article>
                    </div>
                    <div className="leadership-strip"><article><span>PLACEMENT</span><strong>TCS Ninja</strong><p>Selected through national evaluation.</p></article><article><span>COLLEGE FESTS</span><strong>PR Team Lead</strong><p>Led public relations and event communications for college fests.</p></article><article><span>SPORTS</span><strong>Athletics & volleyball</strong><p>Athletics coordinator and university team athlete.</p></article></div>
                  </div>
                </section>

                <section className="about-section section-wrap" id="about">
                  <div className="about-intro"><p className="eyebrow">THE THROUGH-LINE</p><h2>Curiosity is useful.<br /><em>So is follow-through.</em></h2><p>I like problems that cross disciplines: noisy data, consequential decisions, and the engineering between a promising model and something a person can rely on.</p><a className="button button-outline" href="/api/resume">Read my resume <ArrowUpRight size={16} aria-hidden="true" /></a></div>
                  <div className="about-details">
                    <div className="education-note"><span className="eyebrow">CURRENTLY</span><strong>B.Tech Computer Science<br />Artificial Intelligence & Machine Learning</strong><span>CGPA 8.75 / 10&nbsp; · &nbsp;TCS Ninja offer</span></div>
                    <div className="skill-list">{skills.map(([label, items], index) => <div className="skill-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><p>{items}</p></div>)}</div>
                  </div>
                </section>

                <section className="contact-section" id="contact">
                  <div className="section-wrap contact-inner">
                    <div className="contact-copy"><p className="eyebrow">HAVE A GOOD PROBLEM?</p><h2>Let&apos;s make<br /><em>something matter.</em></h2><p>For thoughtful teams, meaningful data, and work with a reason behind it.</p><a className="contact-email" href="mailto:nishitapihu.2005@gmail.com">nishitapihu.2005@gmail.com <ArrowUpRight size={16} aria-hidden="true" /></a><div className="social-links"><a href="https://github.com/nishita-pandey" target="_blank" rel="noreferrer"><CodeXml size={16} aria-hidden="true" /> GitHub</a><a href="https://linkedin.com/in/nishita-pandey" target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} aria-hidden="true" /> LinkedIn</a></div></div>
                    <ContactForm />
                  </div>
                </section>
              </main>

              <footer className="site-footer section-wrap"><a className="wordmark" href="#home">NP<span>.</span></a><span>BUILT WITH CARE · © 2026 NISHITA PANDEY</span><a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a></footer>
            </>
          );
        }
