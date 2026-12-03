import { LANGUAGE_LABELS, THEOLOGY_RESEARCH_SECTIONS } from "@christian-ai/theology-core";

export default function HomePage() {
  return (
    <main className="shell">
      <div className="topline">
        <div className="brand">✦ CHRISTIAN YOUTUBE AI AGENTS</div>
        <div>తెలుగు · English</div>
      </div>

      <section className="hero">
        <div className="eyebrow">Research · Understand · Teach</div>
        <h1>Explore biblical truth with a thoughtful research workflow.</h1>
        <p className="lead">
          A bilingual workspace for Scripture-first study, systematic theology,
          careful source handling, and human-reviewed Christian teaching content.
        </p>
        <span className="pill">Web + Android foundation</span>
        <span className="pill">Telugu + English</span>
        <span className="pill">First agent: Systematic Theology</span>
      </section>

      <section className="grid">
        <div className="panel">
          <h2>Start a theology study</h2>
          <p>Enter a doctrine or question to begin a structured research brief.</p>
          <form>
            <div className="field">
              <label htmlFor="question">Research question / పరిశోధనా ప్రశ్న</label>
              <textarea id="question" placeholder="ఉదా: త్రిత్వ సిద్ధాంతానికి బైబిల్ ఆధారాలు ఏమిటి? / What are the biblical foundations of the Trinity?" />
            </div>
            <div className="field">
              <label htmlFor="language">Output language / భాష</label>
              <select id="language" defaultValue="both">
                <option value="both">{LANGUAGE_LABELS.both}</option>
                <option value="te">{LANGUAGE_LABELS.te}</option>
                <option value="en">{LANGUAGE_LABELS.en}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="depth">Research depth / పరిశోధన స్థాయి</label>
              <select id="depth" defaultValue="standard">
                <option value="overview">Overview</option>
                <option value="standard">Standard study</option>
                <option value="academic">Academic / in-depth</option>
              </select>
            </div>
            <button className="primary" type="button" disabled title="AI research connection will be enabled in the next milestone">
              Research Agent — coming in milestone 2
            </button>
          </form>
          <div className="note">
            This first version is a UI and architecture foundation. It does not yet send
            questions to an AI model or claim that research has been completed.
          </div>
        </div>

        <div className="panel">
          <h2>Research structure</h2>
          <p>Each study is organized into consistent theological sections:</p>
          <ol>
            {THEOLOGY_RESEARCH_SECTIONS.map((section) => <li key={section}>{section}</li>)}
          </ol>
          <div className="note">
            Scripture references and quotations must be verified. Interpretations,
            historical claims, and AI inferences will be labelled separately.
          </div>
        </div>
      </section>

      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Agent roadmap</h2>
        <div className="grid">
          <div><span className="pill">Phase 1 · Current</span><p>Systematic Theology Research workspace and shared bilingual data contracts.</p></div>
          <div><span className="pill">Phase 2</span><p>Secure AI provider connection, source-grounded research, and citation checks.</p></div>
          <div><span className="pill">Phase 3</span><p>Reviewed teaching notes, sermon outlines, and YouTube scripts.</p></div>
          <div><span className="pill">Phase 4</span><p>Android workflows, saved studies, export, and offline drafts.</p></div>
        </div>
      </section>
    </main>
  );
}
