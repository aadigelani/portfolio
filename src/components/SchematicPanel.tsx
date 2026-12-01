import React, { useEffect, useRef, useState } from 'react';
import type { SectionKey, PcbComponentMeta } from '../pcb3d/pcbSpecs';
import {
  SKILL_MODULES,
  CLUB_MODULES,
  PROJECTS,
  FIRMWARE_SLOTS,
  RESEARCH_PAPERS,
} from '../data/portfolioData';

interface SchematicPanelProps {
  meta: PcbComponentMeta | null;
  sectionKey: SectionKey | null;
  /** True while the camera is travelling to a newly clicked component. */
  switching?: boolean;
  onClose: () => void;
  onLogicOutput?: (out: boolean) => void;
}

/* ─── ABOUT ──────────────────────────────────────────────────────────────── */
const AboutContent: React.FC = () => (
  <div className="sp-about">
    <div className="sp-ident-row">
      <div className="sp-ident-badge">AG</div>
      <div>
        <div className="sp-name">AADITYA GELANI</div>
        <div className="sp-title-line">ECE UNDERGRADUATE · EMBEDDED SYSTEMS</div>
      </div>
    </div>
    <div className="sp-rule" />
    <p className="sp-bio">
      Electronics and Communication Engineering student with a focus on hardware design,
      embedded firmware, and power electronics. Building real devices from schematic to
      assembled board — PCB layout, MOSFET drive circuits, sensor interfaces, and
      wireless connectivity.
    </p>
    <p className="sp-bio">
      Interested in the intersection of silicon, firmware, and system architecture.
      Currently exploring SiC switching converters, parasitic inductance modelling, and
      FPGA-based digital signal processing.
    </p>
    <div className="sp-stats-row">
      <div className="sp-stat">
        <span className="sp-stat-num">3</span>
        <span className="sp-stat-label">HARDWARE<br />PROJECTS</span>
      </div>
      <div className="sp-stat">
        <span className="sp-stat-num">1</span>
        <span className="sp-stat-label">RESEARCH<br />PAPER</span>
      </div>
      <div className="sp-stat">
        <span className="sp-stat-num">4</span>
        <span className="sp-stat-label">VERIFIED<br />CERTS</span>
      </div>
      <div className="sp-stat">
        <span className="sp-stat-num">3</span>
        <span className="sp-stat-label">ACTIVE<br />CLUBS</span>
      </div>
    </div>
    <div className="sp-rule" />
    <div className="sp-field-row">
      <span className="sp-field-label">FIELD</span>
      <span className="sp-field-val">Electronics &amp; Communication Engineering</span>
    </div>
    <div className="sp-field-row">
      <span className="sp-field-label">FOCUS</span>
      <span className="sp-field-val">PCB Design · Embedded Firmware · Power Electronics</span>
    </div>
    <div className="sp-field-row">
      <span className="sp-field-label">TOOLS</span>
      <span className="sp-field-val">KiCad · STM32 · ESP32 · Verilog · Python</span>
    </div>
  </div>
);

/* ─── SKILLS ──────────────────────────────────────────────────────────────── */
const SkillsContent: React.FC = () => {
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      barsRef.current
        ?.querySelectorAll<HTMLDivElement>('.sp-skill-fill')
        .forEach((bar) => {
          bar.style.width = `${bar.dataset.pct ?? 0}%`;
        });
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="sp-skills" ref={barsRef}>
      {SKILL_MODULES.map((mod) => (
        <div key={mod.title} className="sp-skill-mod">
          <div className="sp-skill-mod-title">{mod.title}</div>
          {mod.items.map((item) => (
            <div key={item.name} className="sp-skill-row">
              <div className="sp-skill-name">{item.name}</div>
              <div className="sp-skill-track">
                <div
                  className="sp-skill-fill"
                  data-pct={item.pct}
                  style={{ width: 0, transitionDelay: '0.1s' }}
                />
                <span className="sp-skill-pct">{item.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

/* ─── LOGIC SIMULATOR ─────────────────────────────────────────────────────── */
const LogicContent: React.FC<{ onOutput?: (out: boolean) => void }> = ({ onOutput }) => {
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const nand = !inputA || !inputB;
  const nandNand = nand; // single gate result

  useEffect(() => {
    onOutput?.(nandNand);
  }, [nandNand, onOutput]);

  // Leaving the Logic view returns the U3 LED to its default (NAND of 0,0 = 1)
  useEffect(() => () => onOutput?.(true), [onOutput]);

  const truthRows: [boolean, boolean, boolean][] = [
    [false, false, true],
    [false, true, true],
    [true, false, true],
    [true, true, false],
  ];

  return (
    <div className="sp-logic">
      <div className="sp-logic-header">74HC00 QUAD NAND — INTERACTIVE SIMULATOR</div>
      <div className="sp-logic-gate-area">
        <div className="sp-logic-inputs">
          <button
            className={`sp-logic-btn${inputA ? ' active' : ''}`}
            onClick={() => setInputA((v) => !v)}
            aria-pressed={inputA}
          >
            A = {inputA ? '1' : '0'}
          </button>
          <button
            className={`sp-logic-btn${inputB ? ' active' : ''}`}
            onClick={() => setInputB((v) => !v)}
            aria-pressed={inputB}
          >
            B = {inputB ? '1' : '0'}
          </button>
        </div>
        <div className="sp-logic-gate-symbol">
          <svg viewBox="0 0 80 60" width="80" height="60">
            <path d="M10 5 L45 5 Q75 5 75 30 Q75 55 45 55 L10 55 Z"
              fill="none" stroke="var(--g)" strokeWidth="2" />
            <circle cx="78" cy="30" r="4" fill="none" stroke="var(--g)" strokeWidth="2" />
            <line x1="0" y1="20" x2="10" y2="20" stroke="var(--g)" strokeWidth="2" />
            <line x1="0" y1="40" x2="10" y2="40" stroke="var(--g)" strokeWidth="2" />
            <line x1="82" y1="30" x2="90" y2="30" stroke={nandNand ? 'var(--g)' : 'var(--red-acc)'} strokeWidth="2" />
          </svg>
          <div className={`sp-logic-output${nandNand ? ' high' : ' low'}`}>
            OUT = {nandNand ? '1' : '0'}
          </div>
        </div>
      </div>
      <div className="sp-rule" />
      <div className="sp-logic-truth-table">
        <div className="sp-truth-header">
          <span>A</span><span>B</span><span>NAND</span>
        </div>
        {truthRows.map(([a, b, out], i) => (
          <div
            key={i}
            className={`sp-truth-row${a === inputA && b === inputB ? ' active' : ''}`}
          >
            <span>{a ? '1' : '0'}</span>
            <span>{b ? '1' : '0'}</span>
            <span className={out ? 'logic-hi' : 'logic-lo'}>{out ? '1' : '0'}</span>
          </div>
        ))}
      </div>
      <div className="sp-rule" />
      <div className="sp-logic-note">
        LED on U3 syncs with gate output in real-time. Click A / B to toggle inputs.
      </div>
    </div>
  );
};

/* ─── CLUBS ──────────────────────────────────────────────────────────────── */
const ClubsContent: React.FC = () => (
  <div className="sp-clubs">
    {CLUB_MODULES.map((club) => (
      <div key={club.id} className="sp-club-card">
        <div className="sp-club-addr">{club.addr}</div>
        <div className="sp-club-name">{club.name}</div>
        <div className="sp-club-role">{club.role}</div>
        <svg className="sp-club-wave" viewBox="0 0 80 24" preserveAspectRatio="none">
          <polyline
            points={club.wavePoints}
            fill="none"
            stroke="var(--g)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
        <p className="sp-club-desc">{club.desc}</p>
        <div className="sp-club-strength">
          {'▮'.repeat(club.strength)}{'▯'.repeat(5 - club.strength)}
        </div>
      </div>
    ))}
  </div>
);

/* ─── PROJECTS ────────────────────────────────────────────────────────────── */
const ProjectsContent: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(PROJECTS[0]?.ref ?? null);

  return (
    <div className="sp-projects">
      {PROJECTS.map((proj) => (
        <div
          key={proj.ref}
          className={`sp-proj-card${expanded === proj.ref ? ' open' : ''}`}
        >
          <button
            className="sp-proj-header"
            onClick={() => setExpanded(expanded === proj.ref ? null : proj.ref)}
            aria-expanded={expanded === proj.ref}
          >
            <span className="sp-proj-ref">{proj.ref}</span>
            <span className="sp-proj-title">{proj.titleLines.join(' / ')}</span>
            <span className="sp-proj-chevron">{expanded === proj.ref ? '▲' : '▼'}</span>
          </button>
          <div className="sp-proj-tags">
            {proj.tags.map((t) => <span key={t} className="sp-tag">{t}</span>)}
          </div>
          {expanded === proj.ref && (
            <div className="sp-proj-body">
              <p className="sp-proj-desc">{proj.desc}</p>
              <div className="sp-proj-stack">
                {proj.stack.map((s) => <span key={s} className="sp-stack-chip">{s}</span>)}
              </div>
              <div className="sp-proj-links">
                {proj.githubUrl !== '#' && (
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                    ⟨/⟩ GITHUB
                  </a>
                )}
                {proj.demoUrl !== '#' && (
                  <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                    ▶ DEMO
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ─── CERTS ──────────────────────────────────────────────────────────────── */
const CertsContent: React.FC = () => (
  <div className="sp-certs">
    <div className="sp-certs-header">FIRMWARE STORAGE — VERIFIED CERTIFICATES</div>
    {FIRMWARE_SLOTS.map((fw) => (
      <div key={fw.slot} className="sp-cert-card">
        <div className="sp-cert-slot-row">
          <span className="sp-cert-slot">SLOT {fw.slot}</span>
          <span className="sp-cert-ver">{fw.version}</span>
        </div>
        <div className="sp-cert-name">{fw.name}</div>
        <div className="sp-cert-issuer">{fw.issuer}</div>
        <div className="sp-cert-tags">
          {fw.tags.map((t) => <span key={t} className="sp-tag">{t}</span>)}
        </div>
        <div className="sp-cert-status">
          <span className="sp-cert-dot" /> VERIFIED
        </div>
      </div>
    ))}
  </div>
);

/* ─── RESEARCH ────────────────────────────────────────────────────────────── */
const ResearchContent: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(RESEARCH_PAPERS[0]?.id ?? null);

  return (
    <div className="sp-research">
      {RESEARCH_PAPERS.map((paper) => (
        <div key={paper.id} className="sp-paper-card">
          <button
            className="sp-paper-header"
            onClick={() => setOpenId(openId === paper.id ? null : paper.id)}
            aria-expanded={openId === paper.id}
          >
            <span className="sp-paper-id">{paper.id}</span>
            <span className="sp-paper-year">{paper.year}</span>
          </button>
          <div className="sp-paper-title">{paper.title}</div>
          {openId === paper.id && (
            <div className="sp-paper-body">
              <p className="sp-paper-abstract">{paper.abstract}</p>
              <div className="sp-paper-links">
                {paper.pdfUrl !== '#' && (
                  <a href={paper.pdfUrl} className="sp-link" target="_blank" rel="noopener noreferrer">
                    ⬇ PDF
                  </a>
                )}
                {paper.doiUrl !== '#' && (
                  <a href={paper.doiUrl} className="sp-link" target="_blank" rel="noopener noreferrer">
                    DOI
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ─── CONTACT ─────────────────────────────────────────────────────────────── */
const ContactContent: React.FC = () => (
  <div className="sp-contact">
    <div className="sp-terminal-label">// OPEN SERIAL CHANNEL</div>
    <div className="sp-contact-links">
      <a
        href="mailto:aadigelani@gmail.com"
        className="sp-contact-link"
      >
        <span className="sp-contact-icon">◎</span>
        <span className="sp-contact-addr">aadigelani@gmail.com</span>
        <span className="sp-contact-proto">SMTP</span>
      </a>
      <a
        href="https://linkedin.com/in/aadigelani"
        target="_blank"
        rel="noopener noreferrer"
        className="sp-contact-link"
      >
        <span className="sp-contact-icon">◈</span>
        <span className="sp-contact-addr">linkedin.com/in/aadigelani</span>
        <span className="sp-contact-proto">HTTPS</span>
      </a>
      <a
        href="https://github.com/aadigelani"
        target="_blank"
        rel="noopener noreferrer"
        className="sp-contact-link"
      >
        <span className="sp-contact-icon">⟨/⟩</span>
        <span className="sp-contact-addr">github.com/aadigelani</span>
        <span className="sp-contact-proto">SSH</span>
      </a>
    </div>
    <div className="sp-rule" />
    <div className="sp-terminal-block">
      <div className="sp-term-line">
        <span className="sp-term-prompt">$</span>
        <span className="sp-term-cmd">ping aadigelani --proto=email</span>
      </div>
      <div className="sp-term-line sp-term-out">
        PONG — connection established
      </div>
      <div className="sp-term-line sp-term-out">
        latency: usually within 24h
      </div>
      <div className="sp-term-line">
        <span className="sp-term-prompt">$</span>
        <span className="sp-term-cursor">▌</span>
      </div>
    </div>
  </div>
);

/* ─── SECTION → CONTENT MAP ──────────────────────────────────────────────────
   Which PCB component opens which view is defined by `sectionKey` on each entry
   of PCB_COMPONENTS (pcbSpecs.ts). This table maps that key to the view:

     U1 → about      U2 → skills     U3, Y1 → logic    U4 → clubs
     L1, J2, Q2, C9, R1, D1 → projects   U5, C10 → certs
     L2, Q1 → research                   J3, J1 → contact                    */
const SECTION_VIEWS: Record<
  SectionKey,
  (props: { onLogicOutput?: (out: boolean) => void }) => React.ReactElement
> = {
  about: () => <AboutContent />,
  skills: () => <SkillsContent />,
  logic: ({ onLogicOutput }) => <LogicContent onOutput={onLogicOutput} />,
  clubs: () => <ClubsContent />,
  projects: () => <ProjectsContent />,
  certs: () => <CertsContent />,
  research: () => <ResearchContent />,
  contact: () => <ContactContent />,
};

/* ─── PANEL ──────────────────────────────────────────────────────────────── */
export const SchematicPanel: React.FC<SchematicPanelProps> = ({
  meta,
  sectionKey,
  switching = false,
  onClose,
  onLogicOutput,
}) => {
  const visible = meta !== null && sectionKey !== null;
  const [folded, setFolded] = useState(false); // mobile only: collapse to header

  // Keep the last-shown component so the panel doesn't blank while it slides out
  const lastRef = useRef<{ meta: PcbComponentMeta; sectionKey: SectionKey } | null>(null);
  if (meta && sectionKey) lastRef.current = { meta, sectionKey };
  const shown = visible ? { meta, sectionKey } : lastRef.current;

  // A newly selected component always opens unfolded
  useEffect(() => {
    setFolded(false);
  }, [meta?.id]);

  // ESC closes the panel
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && visible) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [visible, onClose]);

  const View = shown ? SECTION_VIEWS[shown.sectionKey] : null;

  return (
    <aside
      className={
        'schematic-panel' +
        (visible ? ' open' : '') +
        (switching ? ' switching' : '') +
        (folded ? ' folded' : '')
      }
      role="complementary"
      aria-label="Component datasheet"
      aria-hidden={!visible}
      data-section={shown?.sectionKey}
    >
      {/* PCB-style edge: copper trace with pin pads, ties the panel to the board */}
      <div className="sp-edge" aria-hidden="true">
        <span className="sp-edge-via" />
      </div>

      {/* Panel header */}
      <div className="sp-topbar">
        <div className="sp-topbar-left">
          <span className="sp-designator">{shown?.meta.designator ?? '—'}</span>
          <span className="sp-package">{shown?.meta.packageName ?? ''}</span>
        </div>
        <div className="sp-topbar-actions">
          <button
            className="sp-fold-btn"
            onClick={() => setFolded((f) => !f)}
            aria-label={folded ? 'Expand panel' : 'Collapse panel to view the board'}
            aria-expanded={!folded}
            tabIndex={visible ? 0 : -1}
          >
            {folded ? '▲' : '▼'}
          </button>
          <button
            className="sp-close-btn"
            onClick={onClose}
            aria-label="Close panel and return to board overview"
            title="Close (Esc)"
            tabIndex={visible ? 0 : -1}
          >
            ×
          </button>
        </div>
      </div>

      {/* Section title */}
      <div className="sp-section-title">{shown?.meta.sectionTitle ?? ''}</div>
      <div className="sp-component-label">{shown?.meta.label ?? ''}</div>

      {/* Specs line */}
      <div className="sp-specs-line">{shown?.meta.specs ?? ''}</div>

      <div className="sp-panel-rule" />

      {/* Scrollable content area. Re-keyed per component so a switch replays the reveal. */}
      <div className="sp-content-scroll" key={shown?.meta.id ?? 'none'}>
        {View ? <View onLogicOutput={onLogicOutput} /> : null}
      </div>

      {/* Footer */}
      <div className="sp-footer">
        <span className="sp-footer-ident">AG-ECE // REV 2.1</span>
        <span className="sp-footer-ref">{shown?.meta.id ?? ''}</span>
      </div>
    </aside>
  );
};

export default SchematicPanel;
