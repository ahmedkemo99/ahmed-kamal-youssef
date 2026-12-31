import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe, ChevronRight } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import Modal from './Modal';
import { fixpointImage, realEstateImage, pillSenseImage, arabicSentimentImage, paperRagImage, netflixImage } from '../data/projectImages';
import { yoloImage } from '../data/yoloImage';
import { energyImage } from '../data/energyImage';
import { shiftHandoverImage } from '../data/shiftHandoverImage';

const PROJECTS = [
  {
    id: 6,
    title: 'FixPoint',
    categoryLabel: 'Desktop App / C#',
    icon: Globe,
    description: 'A repair-shop management desktop app built with C# Windows Forms and SQLite, covering customers, devices, repair orders, invoices and payments.',
    longDescription: 'FixPoint manages the full repair workflow: customer and device registration, technician assignment, repair orders with status tracking, automatic invoice creation on completion, payments, and delivery after full payment. Built with C# Windows Forms, ADO.NET and SQLite, with role-based access for Admin, Employee and Technician.',
    tech: ['C#', 'Windows Forms', '.NET', 'SQLite', 'ADO.NET'],
    features: ['Customers, devices and technicians management', 'Repair orders with status workflow', 'Automatic invoice on completion', 'Payments and delivery tracking', 'Role-based access: Admin / Employee / Technician'],
    github: 'https://github.com/ahmedkemo99/FixPoint',
    image: fixpointImage,
  },
  {
    id: 4,
    title: 'Real Estate House Price Prediction',
    categoryLabel: 'Machine Learning',
    icon: Cpu,
    description: 'House price prediction with linear regression implemented in NumPy and scikit-learn, with data cleaning, normalization and model evaluation.',
    longDescription: 'Predicts house prices from area, bedrooms and location score. Includes missing-value and duplicate handling, MinMax normalization, train/validation/test split, exploratory plots, and R2/MSE evaluation comparing the NumPy normal equation with scikit-learn.',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
    features: ['Data cleaning and normalization', 'Train / validation / test split', 'NumPy vs scikit-learn comparison', 'R2 and MSE evaluation'],
    github: 'https://github.com/ahmedkemo99/Real-Estate-House-Price-Prediction',
    image: realEstateImage,
    linkedin: 'https://lnkd.in/p/dQB2HeEd',
  },
  {
    id: 5,
    title: 'PillSense',
    categoryLabel: 'AI / RAG',
    icon: Cpu,
    description: 'A medication leaflet assistant using RAG with Gemini, Arabic and brand-name normalization, and medicine recognition from a box photo.',
    longDescription: 'Answers medication questions from leaflets for 10 medicines (50 chunks) using retrieval-augmented generation with Gemini. Normalizes Arabic and brand names, recognizes the medicine from a photo of its box, and serves a Gradio interface.',
    tech: ['Python', 'Gemini', 'RAG', 'Gradio'],
    features: ['RAG over 10 medication leaflets', 'Arabic and brand-name normalization', 'Medicine recognition from box photo', 'Gradio interface'],
    github: 'https://github.com/ahmedkemo99/PillSense',
    image: pillSenseImage,
    linkedin: 'https://lnkd.in/p/dkEcpS5F',
  },
  {
    id: 7,
    title: 'Arabic Sentiment Analysis',
    categoryLabel: 'NLP / Machine Learning',
    icon: Cpu,
    description: 'Arabic sentiment classification with Arabic text cleaning, TF-IDF and model comparison. Best model: Logistic Regression at 79.5% accuracy.',
    longDescription: 'Classifies Arabic text as positive or negative using Arabic text cleaning, TF-IDF features and a comparison of machine learning models on a documented public Arabic dataset (CC-BY-4.0). The best model, Logistic Regression, reached 79.5% accuracy and Macro F1 0.778 on a 2,829-text test set. Includes a Gradio interface.',
    tech: ['Python', 'scikit-learn', 'TF-IDF', 'NLP', 'Gradio'],
    features: ['Arabic text cleaning and normalization', 'TF-IDF features with model comparison', '79.5% accuracy, Macro F1 0.778', 'Gradio interface'],
    github: 'https://github.com/ahmedkemo99/Arabic-Sentiment-Analysis',
    image: arabicSentimentImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7542935023973367808/',
  },
  {
    id: 8,
    title: 'Paper RAG QA',
    categoryLabel: 'AI / RAG',
    icon: Cpu,
    description: 'Retrieval-augmented QA over "Attention Is All You Need": section chunking, TF-IDF retrieval, and answers that name their source section.',
    longDescription: 'Ask questions about the Transformer paper (arXiv:1706.03762). The paper is split into its seven main sections, each chunk keeps its section name, and every answer names the section it came from. Default retrieval is pure-Python TF-IDF over short original section summaries (demo corpus, runs offline); Gemini answering is optional via GEMINI_API_KEY, and load_pdf_sections() supports the full PDF. Includes a Gradio UI and retrieval tests.',
    tech: ['Python', 'RAG', 'TF-IDF', 'Gemini', 'Gradio'],
    features: ['Seven-section paper chunking with section metadata', 'Pure-Python TF-IDF retrieval, runs offline', 'Optional Gemini answering from retrieved passages', 'Full-PDF support and retrieval tests'],
    github: 'https://github.com/ahmedkemo99/Paper-RAG-QA',
    image: paperRagImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7543294676074790912/',
  },
  {
    id: 9,
    title: 'Netflix Churn Prediction',
    categoryLabel: 'Machine Learning',
    icon: Cpu,
    description: 'Predict which streaming customers will cancel: one customer by text or many by CSV upload, each with a churn risk score.',
    longDescription: 'Enter one customer\'s details for a stay/cancel answer with a risk score, or upload a CSV of many customers and get a prediction for every one. Includes one-hot encoding, in-pipeline median imputation, class-balanced model variants and model selection by churn F1 instead of accuracy. Honest evaluation: the dataset is fully synthetic with a randomly generated churn label, so the best churn F1 is 0.354 (balanced Logistic Regression, recall 0.528) while SVM reaches 0.735 accuracy with zero recall. The reusable value is the pipeline and the two-input Gradio interface.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'Gradio'],
    features: ['One customer by text, many by CSV upload', 'Churn probability and risk level per customer', 'Model selection by churn F1, not accuracy', 'Honest synthetic-data evaluation with tests'],
    github: 'https://github.com/ahmedkemo99/Netflix-Churn-Prediction',
    image: netflixImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7543670771340951552/',
  },
  {
    id: 10,
    title: 'Bus & Truck Detection — YOLO11',
    categoryLabel: 'Computer Vision',
    icon: Cpu,
    description: 'Detect buses and trucks in street photos with fine-tuned YOLO11: paste an image URL or upload a photo and get every vehicle boxed and scored.',
    longDescription: 'Fine-tuned YOLO11n on 12,439 Open Images bus/truck photos for 5 epochs, reaching mAP50 0.908 and mAP50-95 0.714 on 2,786 validation images (Bus mAP50 0.921, Truck 0.896; precision 0.860, recall 0.833). The Gradio demo takes an image URL or an uploaded photo and returns the annotated image with each vehicle boxed, labelled and scored. The fine-tuned weights are not committed; drop best.pt into weights/ and the demo uses it, otherwise it falls back to pretrained yolo11n.pt filtered to bus/truck.',
    tech: ['Python', 'YOLO11', 'Ultralytics', 'OpenCV', 'Gradio'],
    features: ['Image URL by text, photo by file upload', 'mAP50 0.908 on 2,786 validation images', 'Annotated detections with confidence and box', 'Tests for detection formatting and weights fallback'],
    github: 'https://github.com/ahmedkemo99/YOLO-Bus-Truck-Detection',
    image: yoloImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7543682058930421760/',
  },
  {
    id: 11,
    title: 'Energy Measurement',
    categoryLabel: 'Time Series / Machine Learning',
    icon: Cpu,
    description: 'Forecast next-hour household electricity use from typed readings or an uploaded hourly CSV, with a high-usage alert and 24-hour backtest.',
    longDescription: 'Built on 34,211 real hourly readings from the UCI Individual Household Electric Power Consumption dataset (one house in Sceaux, France, 2006–2010). Lag features from 1–168 hours, rolling averages and calendar features predict next hour mean power in kW. On a chronological 80/20 split, Random Forest reached MAE 0.326 kW and XGBoost 0.329 kW versus 0.395 kW for repeating the last hour; XGBoost ships as portable JSON. The Gradio demo accepts typed readings or an hourly CSV and backtests the last 24 hours. Retraining on local data is needed before trusting it on a different home.',
    tech: ['Python', 'XGBoost', 'scikit-learn', 'Pandas', 'Gradio'],
    features: ['Typed readings or hourly CSV upload', 'MAE 0.326 kW vs 0.395 kW persistence baseline', 'Next-hour forecast with high-usage alert', 'Last-24-hours actual vs forecast backtest'],
    github: 'https://github.com/ahmedkemo99/Energy-Measurement',
    image: energyImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7544016009792237568/',
  },
  {
    id: 12,
    title: 'Shift Handover AI',
    categoryLabel: 'Machine Learning / Workforce Analytics',
    icon: Cpu,
    description: 'Score an upcoming shift before it starts using team history, staffing vs required, fatigue, open faults, pending tasks and handover-notes NLP: completion probability, risk band, expected lateness and a concrete action.',
    longDescription: 'v4 develops the project beyond the original 10 roster fields, which capped every model at ~0.695 accuracy, adding the pre-shift signals a real operations team would have: team history (experience, late rate, past handover completion rate), staffing ratio vs required, overtime and consecutive-shift fatigue, open equipment faults, pending tasks, scheduled handover overlap, checklist readiness, certification, commute/traffic/weather, and NLP over the outgoing team\'s written handover notes (lexicon sentiment and urgency). Every feature is knowable before the shift starts, so there is no label leakage. XGBoost, LightGBM and CatBoost were tuned by 5-fold CV and compared with logistic regression, HistGradientBoosting, an early-stopping MLP, ExtraTrees and soft-voting ensembles under balance floors; the shipped model is an MLP + XGBoost + logistic-regression ensemble chosen for the best-calibrated probabilities. On 4,500 held-out shifts: 0.819 accuracy, 0.807 balanced accuracy, 0.811 macro-F1, 0.903 ROC-AUC, 74% recall on incomplete handovers, lateness MAE 2.98 minutes vs a 4.28 median baseline, with no overfitting (train 0.836, 5-fold CV 0.825 ± 0.003, test 0.819, confirmed on a 50,000-shift independent audit at 0.825 accuracy). Training data is synthetic from a documented simulator (disclosed in the repo) because no real roster data was available; the system is built to retrain on real attendance, maintenance and notes records. The Gradio demo scores one shift from a form or a whole roster CSV sorted riskiest-first.',
    tech: ['Python', 'MLP', 'XGBoost', 'scikit-learn', 'NLP', 'LightGBM', 'CatBoost', 'Gradio'],
    features: ['One shift by form, whole roster by CSV upload', 'Team history, staffing ratio, fatigue, faults, pending tasks, notes NLP', '0.819 accuracy, 0.807 balanced accuracy, 0.811 macro-F1 on held-out test', 'MLP + XGBoost + Logistic ensemble, 5-fold CV, no overfitting gap'],
    github: 'https://github.com/ahmedkemo99/Shift-Handover-AI',
    image: shiftHandoverImage,
    linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7544403809754767360/',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head">
          <p className="section-eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
          <p className="section-sub">
            Nine finished builds. Open a project for the full details,
            or jump straight to the source code.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                className="card project-card"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
              >
                {project.image && <img className="project-image" src={project.image} alt={`${project.title} interface`} loading="lazy" />}
                <div className="icon-badge"><Icon size={26} /></div>
                <p className="project-cat">{project.categoryLabel}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}
                  {project.tech.length > 4 && <span className="chip">+{project.tech.length - 4}</span>}
                </div>
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="project-github"
                  >
                    <GitHubIcon size={16} /> GitHub <ChevronRight size={15} />
                  </a>
                  {project.linkedin && (
                    <a
                      href={project.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="project-github"
                    >
                      LinkedIn Post <ChevronRight size={15} />
                    </a>
                  )}
                  <span className="project-open">View details</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Modal onClose={() => setSelected(null)} label={selected.title}>
            <div className="modal-scroll">
              <p className="modal-cat">{selected.categoryLabel}</p>
              <h3>{selected.title}</h3>
              {selected.image && <img className="modal-image" src={selected.image} alt={`${selected.title} interface`} />}
              <h4>Overview</h4>
              <p>{selected.longDescription}</p>
              <h4>Key Features</h4>
              <ul className="modal-features">
                {selected.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <h4>Technologies</h4>
              <div className="project-tech" style={{ marginTop: 0 }}>
                {selected.tech.map((tech) => <span key={tech} className="chip">{tech}</span>)}
              </div>
              <div className="modal-foot">
                <a href={selected.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <GitHubIcon size={17} /> Source Code
                </a>
                {selected.linkedin && (
                  <a href={selected.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    LinkedIn Post
                  </a>
                )}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
