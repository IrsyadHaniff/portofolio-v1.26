import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    number: '01',
    title: 'Pusbangkom Dashboard',
    category: 'Web Development',
    type: 'Dashboard · Data Monitoring',
    description:
      'Dashboard monitoring data pelatihan, webinar, dan alumni untuk membantu proses pemantauan informasi secara lebih terstruktur dan efisien.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Google Apps Script'],
    year: '2026',
    color: '#d7d9cf',
    accent: '#7a8b6b',
    visual: 'dashboard',
  },
  {
    id: 2,
    number: '02',
    title: 'MonXinfo',
    category: 'Web Development',
    type: 'Digital Information · Editorial',
    description:
      'Platform informasi teknologi dengan tampilan editorial yang rapi, navigasi kategori, dan pengalaman membaca yang nyaman di semua perangkat.',
    stack: ['JavaScript', 'Firebase', 'CSS'],
    year: '2026',
    color: '#172b35',
    accent: '#a4b89d',
    visual: 'monx',
  },
  {
    id: 3,
    number: '03',
    title: 'Info Alumni',
    category: 'UI/UX Design',
    type: 'Web Application · Directory',
    description:
      'Konsep aplikasi direktori alumni dengan pencarian, filter unit kerja, dan informasi kontak yang mudah dipahami dan diakses.',
    stack: ['UI/UX', 'Laravel', 'MySQL'],
    year: '2026',
    color: '#dfd8cc',
    accent: '#8e7f6a',
    visual: 'alumni',
  },
];

function ProjectVisual({ visual, color, accent }) {
  if (visual === 'dashboard') {
    return (
      <div className="pv pv-dash" style={{ background: color }}>
        <div className="pv-dash-top">
          <span /><span /><span />
          <small>pusbangkom / overview</small>
        </div>
        <div className="pv-dash-body">
          <div className="pv-dash-side"><b>◈</b>{[0,1,2,3].map(i=><span key={i}/>)}</div>
          <div className="pv-dash-main">
            <div className="pv-dash-title"><small>OVERVIEW</small><b>Monitoring dashboard</b></div>
            <div className="pv-dash-stats">
              {[['Webinar','128'],['Pelatihan','64'],['Alumni','2.4k']].map(([l,v])=>(
                <div key={l}><small>{l}</small><strong>{v}</strong></div>
              ))}
            </div>
            <div className="pv-dash-chart">
              {[32,48,39,68,53,84,61,94,72,100,79,88].map((h,i)=>(
                <span key={i} style={{ height:`${h}%`, background: accent }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (visual === 'monx') {
    return (
      <div className="pv pv-monx" style={{ background: color }}>
        <div className="pv-monx-nav">
          <b>mon<span style={{ color: accent }}>X</span>info.</b>
          <small>TECHNOLOGY, EXPLAINED.</small>
        </div>
        <div className="pv-monx-body">
          <small>THE DIGITAL JOURNAL / 2026</small>
          <h4>Ideas that<br/><em style={{ color: accent }}>move forward.</em></h4>
          <div className="pv-monx-tags">
            <span>AI</span><span>DEVELOPMENT</span><span>CULTURE</span>
          </div>
        </div>
        <div className="pv-monx-orb" style={{ background: `radial-gradient(circle at 35% 30%, #d5d8c4, ${accent} 50%, ${color})` }} />
      </div>
    );
  }
  return (
    <div className="pv pv-alumni" style={{ background: color }}>
      <div className="pv-alumni-inner">
        <div className="pv-alumni-head">
          <b>Alumni<span style={{ color: accent }}>.</span></b>
          <small>Directory / 2026</small>
        </div>
        <div className="pv-alumni-title">Discover your<br/><em style={{ color: accent }}>next connection.</em></div>
        <div className="pv-alumni-search">⌕ &nbsp; Search name, NIP, or department</div>
        <div className="pv-alumni-row">
          <span className="pv-avatar">AR</span>
          <div><b>Alumni profile</b><small>Information Technology</small></div>
          <ArrowUpRight size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      className={`proj-card ${index === 0 ? 'proj-card-featured' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClick(project)}
    >
      <div className="proj-art">
        <ProjectVisual {...project} />
        <button className="proj-open-btn" aria-label={`View ${project.title}`}>
          <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="proj-info">
        <div className="proj-meta-row">
          <span>{project.number} / {project.category}</span>
          <span>{project.year}</span>
        </div>
        <div className="proj-title-row">
          <h3>{project.title}</h3>
          <ArrowUpRight size={18} className="proj-arrow" />
        </div>
        <p className="proj-type">{project.type}</p>
      </div>
    </motion.article>
  );
}

function Modal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close-btn" onClick={onClose}><X size={18} /></button>
            <span className="modal-num">PROJECT {project.number}</span>
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-desc">{project.description}</p>
            <div className="modal-stack">
              {project.stack.map(s => <span key={s}>{s}</span>)}
            </div>
            <div className="modal-foot">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const filters = ['All', 'Web Development', 'UI/UX Design'];
  const counts = { All: 3, 'Web Development': 2, 'UI/UX Design': 1 };
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="works" className="projects-section section-pad">
      <motion.div
        ref={ref}
        className="section-label-row"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-label-num">02 / SELECTED WORKS</span>
        <span className="section-label-title">A FEW THINGS I'VE MADE</span>
      </motion.div>

      <div className="proj-heading-row">
        <motion.h2
          className="proj-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Selected<br /><em>works.</em>
        </motion.h2>
        <motion.p
          className="proj-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          A collection of projects where ideas meet thoughtful execution.
        </motion.p>
      </div>

      {/* Filters */}
      <motion.div
        className="proj-filters"
        initial={{ opacity: 0, y: 15 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        {filters.map(f => (
          <button
            key={f}
            className={`proj-filter${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f} <span>{String(counts[f]).padStart(2, '0')}</span>
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <div className="proj-grid">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onClick={setSelected} />
        ))}
      </div>

      <Modal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
