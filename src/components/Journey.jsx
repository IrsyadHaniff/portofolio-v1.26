import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2,
  PenTool,
  Lightbulb,
  BookOpen,
  GraduationCap,
  Briefcase,
  Sparkles,
  UsersRound,
  Certificate,
  Database,
  BookOpenText,
  DiagramFlowVertical,
  MonitorCog,
  Server,
  Globe,
  Router,
  SquareSparkles,
} from 'lucide-react';

const educationItems = [
  {
    id: 'ubsi',
    institution: 'Universitas Bina Sarana Informatika',
    role: 'Teknologi Informasi',
    subtitle: 'Web Development, IT Support, Database MySql, UI/UX',
    badge: 'Undergraduate',
    year: '2023 - Now',
    icon: GraduationCap,
  },
  {
    id: 'sman4',
    institution: 'SMA Negeri 4 Tangerang',
    role: 'IPA',
    subtitle: 'Nilai rata-rata 84.25',
    badge: 'Graduate',
    year: '2020 - 2023',
    icon: GraduationCap,
  },
];

const experienceItems = [
  {
    id: 'atr-bpn',
    institution: 'Kementerian ATR/BPN - BPSDM',
    role: 'Internship',
    subtitle: 'Merancang Website Monitoring Data Alumni & Pelatihan',
    badge: 'Internship',
    year: 'Jul - Sep 2026',
    icon: Briefcase,
  },
  {
    id: 'hmti-ubsi',
    institution: 'Himpunan Mahasiswa Teknologi Informasi',
    role: 'Divisi PSDM',
    subtitle: 'Memperkenalkan organisasi kepada mahasiswa baru melalui sosial media ataupun secara langsung',
    badge: 'Himpunan',
    year: 'Dec 2024 - Jan 2026',
    icon: UsersRound,
  },
  {
    id: 'AnalisProgram',
    institution: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    role: 'Analisis Program',
    subtitle: 'Melalukan Analisis Skalabilitas Perangkat lunak, Menggunakan MySQL sebagai database.',
    badge: 'Bootcamp/Course',
    year: 'Oct 2026',
    icon: Certificate,
  },
  {
    id: 'beginning',
    institution: 'HTML · CSS · JavaScript · Laravel · React',
    role: 'Curiosity Became a Craft',
    subtitle: 'Self-Taught Web & Interface Exploration',
    badge: 'Foundation',
    year: '2023 - Now',
    icon: Sparkles,
  },
];

const tools = [
  { icon: Code2, label: 'Visiual Studio Code' },
  { icon: PenTool, label: 'Figma' },
  { icon: Lightbulb, label: 'Google' },
  { icon: Database, label: 'MySQL - PostgreSQL' },
  { icon: MonitorCog, label: 'Laravel' },
  { icon: MonitorCog, label: 'React' },
  { icon: Globe, label: 'Html - CSS - Javascript' },
  { icon: Server, label: 'Firebase' },
  { icon: Router, label: 'MikroTik' },
  { icon: SquareSparkles, label: 'Google APP Script' },
  { icon: DiagramFlowVertical, label: 'Flowchart | Draw io' },
  { icon: BookOpen, label: 'Microsoft Word' },
  { icon: BookOpenText, label: 'Microsoft Excel' },
];

function TimelineColumn({ title, items, delay = 0 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const colRef = useRef(null);
  const inView = useInView(colRef, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={colRef}
      className="jrn-col"
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3 className="jrn-col-title">{title}</h3>

      <div className="jrn-timeline">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeIndex === idx;

          return (
            <div
              key={item.id}
              className={`jrn-item${isActive ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
            >
              {/* Left rail: numbered circle */}
              <div className="jrn-rail">
                <span className="jrn-node">{idx + 1}</span>
              </div>

              {/* Right content */}
              <div className="jrn-content">
                <div className="jrn-top">
                  <div className="jrn-org">
                    <span className="jrn-logo">
                      <Icon size={14} />
                    </span>
                    <span className="jrn-org-name">{item.institution}</span>
                  </div>
                  <span className="jrn-year">{item.year}</span>
                </div>

                <h4 className="jrn-role">{item.role}</h4>

                <div className="jrn-meta">
                  <span className="jrn-sub">{item.subtitle}</span>
                  <span className="jrn-dot">•</span>
                  <span className="jrn-badge">{item.badge}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: '-80px' });

  return (
    <section id="journey" className="journey-section section-pad">
      {/* Subtle topographic contour background */}
      <div className="journey-topo-bg" aria-hidden="true" />

      <motion.div
        ref={headRef}
        className="section-label-row"
        initial={{ opacity: 0, y: 20 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label-num">03 / THE JOURNEY</span>
        <span className="section-label-title">ALWAYS LEARNING, ALWAYS BUILDING</span>
      </motion.div>

      {/* 2-Column Education & Experience Timeline */}
      <div className="jrn-grid">
        <TimelineColumn title="Education" items={educationItems} delay={0.1} />
        <TimelineColumn title="Experience" items={experienceItems} delay={0.22} />
      </div>

      {/* Toolkit strip */}
      <motion.div
        className="toolkit-strip"
        initial={{ opacity: 0, y: 30 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.35 }}
      >
        <span className="toolkit-label">MY TOOLKIT</span>
        <div className="toolkit-items">
          {tools.map(({ icon: Icon, label }) => (
            <div key={label} className="toolkit-item">
              <Icon size={14} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
