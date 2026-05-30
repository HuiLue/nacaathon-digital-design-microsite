import React, { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import {
  buyingContext,
  chinaContext,
  clients,
  designValues,
  examples,
  field,
  lenses,
  sections,
  shifts,
  stakeholders,
  tensions,
  vocab,
  watchouts,
  workflow,
} from "./data.js";
import "./styles.css";

function normalize(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ");
}

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-title">
        <p>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function EmptyState() {
  return <div className="empty-state">No matching items. Try another search term.</div>;
}

const chinaIcons = ["🌐", "🤖", "🧓", "🔐", "🏷", "🏭", "🏛", "🌱"];
const stakeholderIcons = ["👥", "📱", "🏛", "🏭", "🧩", "⚖", "🛠", "🔬"];
const clientIcons = ["🤖", "🏛", "🛒", "🏭", "🏥", "🎓", "🚇", "💳", "🎭"];
const buyingIcons = ["📉", "🤖", "🔐", "🧭", "♿", "🛠", "⚖", "✨", "🚨"];

function IconBadge({ icon, tone = "blue" }) {
  return <span className={`icon-badge ${tone}`} aria-hidden="true">{icon}</span>;
}

export default function NacaathonDigitalDesignMicrosite() {
  const [query, setQuery] = useState("");
  const q = normalize(query);

  const filter = (items) => {
    if (!q) return items;
    return items.filter((item) => normalize(JSON.stringify(item)).includes(q));
  };

  const filteredShifts = useMemo(() => filter(shifts), [q]);
  const filteredTensions = useMemo(() => filter(tensions), [q]);
  const filteredClients = useMemo(() => filter(clients), [q]);
  const filteredExamples = useMemo(() => filter(examples), [q]);
  const filteredVocab = useMemo(() => filter(vocab), [q]);

  return (
    <main>
      <header className="site-header">
        <div className="header-main shell">
          <a href="#top" className="brand" aria-label="Back to top">
            <span className="brand-mark">NC</span>
            <span>
              <strong>NACAATHON 2026</strong>
              <small>{field.micrositeTitle}</small>
            </span>
          </a>

          <div className="search-wrap">
            <Search size={17} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search shifts, clients, tensions, examples..."
              aria-label="Search microsite content"
            />
          </div>

          <a className="header-cta" href="#workflow">Use in workshops</a>
        </div>

        <nav className="section-nav shell" aria-label="Page sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#${id}`}>
              <Icon size={15} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-red" />
        <div className="shell hero-grid">
          <div>
            <p className="hero-eyebrow">Field Report for Student Teams</p>
            <h1>{field.name}</h1>
            <p className="hero-copy">{field.heroCopy}</p>
            <div className="hero-actions">
              <a href="#start" className="button button-light">Start reading</a>
              <a href="#workflow" className="button button-outline">Jump to Workflow</a>
            </div>
          </div>
          <Card className="glass-card">
            <h3>How to use this microsite</h3>
            <ul>
              <li>Use it for context, tensions, stakeholders, examples, vocabulary and questions.</li>
              <li>Do not copy it as a ready-made agency concept, service offer or pitch.</li>
              <li>Each team still decides its own client, problem, agency identity and services.</li>
              <li>Use search when you are stuck during workshops.</li>
            </ul>
          </Card>
        </div>
      </section>

      <div className="shell">
        <Section id="start" eyebrow="Start Here" title={field.meaningTitle}>
          <div className="grid three-two">
            <Card className="span-two">
              <h3>Simple field definition</h3>
              {field.definition.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Card>
            <Card>
              <h3>Core rule</h3>
              <p>{field.coreRule}</p>
            </Card>
          </div>
          <div className="grid two top-gap">
            <Card>
              <h3 className="blue-text">Belongs in Digital Design</h3>
              <p>{field.belongs}</p>
            </Card>
            <Card>
              <h3 className="red-text">Does not belong unless connected to digital systems</h3>
              <p>{field.notBelongs}</p>
            </Card>
          </div>
        </Section>

        <Section id="china" eyebrow="China 2030 Context" title="What makes Digital Design relevant now">
          <div className="grid two context-intro">
            <Card className="blue-card">
              <h3>Context for China-facing agency thinking</h3>
              <p>{field.chinaIntro}</p>
            </Card>
            <Card>
              <h3>How to use this section</h3>
              <p>{field.chinaUse}</p>
            </Card>
          </div>
          <div className="grid two">
            {chinaContext.map(([title, text, implication], index) => (
              <Card className="card-with-icon context-card" key={title}>
                <IconBadge icon={chinaIcons[index % chinaIcons.length]} tone="blue" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="prompt-box"><strong>Design implication:</strong> {implication}</div>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="workflow" eyebrow="Workflow Guide" title="Which parts help which NACAATHON task">
          <div className="grid two">
            {workflow.map(([day, title, use]) => (
              <Card className="workflow-card" key={day}>
                <span className="workflow-icon"><ChevronRight size={20} /></span>
                <span>
                  <small>{day}</small>
                  <h3>{title}</h3>
                  <p>{use}</p>
                </span>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="shifts" eyebrow="Key Shifts" title={field.shiftsTitle}>
          {filteredShifts.length ? (
            <div className="grid three">
              {filteredShifts.map((shift, index) => (
                <Card key={shift.title}>
                  <p className="blue-kicker">SHIFT {String(index + 1).padStart(2, "0")}</p>
                  <h3>{shift.title}</h3>
                  <p>{shift.text}</p>
                  <div className="prompt-box"><strong>Ask:</strong> {shift.question}</div>
                </Card>
              ))}
            </div>
          ) : <EmptyState />}
        </Section>

        <Section id="stakeholders" eyebrow="Stakeholders" title={field.stakeholderTitle}>
          <div className="grid two">
            {stakeholders.map(([group, stakeholderExamples, care], index) => (
              <Card className="card-with-icon stakeholder-card" key={group}>
                <IconBadge icon={stakeholderIcons[index % stakeholderIcons.length]} tone="blue" />
                <div>
                  <h3>{group}</h3>
                  <p><strong>Examples:</strong> {stakeholderExamples}</p>
                  <div className="soft-box"><strong>What they may care about:</strong> {care}</div>
                </div>
              </Card>
            ))}
          </div>
          <Card className="blue-note top-gap"><h3>Important distinction</h3><p>{field.stakeholderNote}</p></Card>
        </Section>

        <Section id="clients" eyebrow="B2B Clients" title={field.clientTitle}>
          {filteredClients.length ? (
            <div className="grid three">
              {filteredClients.map(([title, organisation, pressure, design, buyer], index) => (
                <Card className="card-with-icon client-card" key={title}>
                  <IconBadge icon={clientIcons[index % clientIcons.length]} tone="blue" />
                  <div>
                    <h3>{title}</h3>
                    <p><strong>What kind of organisation:</strong> {organisation}</p>
                    <p><strong>Pressure:</strong> {pressure}</p>
                    <p><strong>Design relevance:</strong> {design}</p>
                    <div className="soft-box"><strong>Possible buyer:</strong> {buyer}</div>
                  </div>
                </Card>
              ))}
            </div>
          ) : <EmptyState />}
        </Section>

        <Section id="buying" eyebrow="B2B Buying Context" title={field.buyingTitle}>
          <div className="grid two">
            {buyingContext.map(([trigger, source, agencyNeed], index) => (
              <Card className="card-with-icon buying-card" key={trigger}>
                <IconBadge icon={buyingIcons[index % buyingIcons.length]} tone="red" />
                <div>
                  <p className="red-kicker">Buying trigger</p>
                  <h3>{trigger}</h3>
                  <p><strong>What may create it:</strong> {source}</p>
                  <div className="soft-box"><strong>What the agency must understand:</strong> {agencyNeed}</div>
                </div>
              </Card>
            ))}
          </div>
          <Card className="red-card top-gap"><p>Useful test: if your team cannot explain why a B2B organisation would take a meeting with your agency, your direction is still too abstract.</p></Card>
        </Section>

        <Section id="tensions" eyebrow="Tensions" title="Open challenges to explore, not solutions to copy">
          {filteredTensions.length ? (
            <div className="grid two">
              {filteredTensions.map(([title, text, ask]) => (
                <Card key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="prompt-box"><strong>Use this question:</strong> {ask}</div>
                </Card>
              ))}
            </div>
          ) : <EmptyState />}
        </Section>

        <Section id="examples" eyebrow="Examples" title="References for thinking, not models to copy">
          {filteredExamples.length ? (
            <div className="grid three">
              {filteredExamples.map(([title, learning]) => (
                <Card key={title}><h3>{title}</h3><p>{learning}</p></Card>
              ))}
            </div>
          ) : <EmptyState />}
        </Section>

        <Section id="value" eyebrow="Design Value Spaces" title="Where design could matter">
          <div className="grid four">
            {designValues.map(([title, text]) => (
              <Card key={title}><h3>{title}</h3><p>{text}</p></Card>
            ))}
          </div>
          <Card className="blue-card top-gap"><p>{field.valueNote}</p></Card>
        </Section>

        <Section id="lenses" eyebrow="Opportunity Lenses" title={field.lensTitle}>
          <div className="grid three">
            {lenses.map(([title, text]) => (
              <Card key={title}><h3>{title}</h3><p>{text}</p></Card>
            ))}
          </div>
        </Section>

        <Section id="vocabulary" eyebrow="Vocabulary" title="Useful terms for your deck, booth and pitch">
          {filteredVocab.length ? (
            <div className="grid two compact-grid">
              {filteredVocab.map(([term, meaning]) => (
                <div className="vocab-card" key={term}><strong>{term}</strong><p>{meaning}</p></div>
              ))}
            </div>
          ) : <EmptyState />}
        </Section>

        <Section id="watchouts" eyebrow="Before You Pitch" title="Common mistakes to avoid">
          <div className="grid two">
            {watchouts.map(([title, text, Icon]) => (
              <div className="mistake-card" key={title}>
                <span className="mistake-icon"><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <footer>
        <div className="shell footer-line">{field.footer}</div>
      </footer>
    </main>
  );
}
