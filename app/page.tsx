import { WalkthroughDemo } from "./walkthrough-demo";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="FeedbackRx Coach home">
          <span className="brand-mark" aria-hidden="true">Rx</span>
          <span>FeedbackRx Coach</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#walkthrough">How it works</a>
          <a href="#webinar">Private demo</a>
        </nav>
        <a className="button button-small button-dark" href="#webinar">Choose a demo</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">For healthcare educators and clinical training leaders</p>
          <h1>Make feedback easy and clear.</h1>
          <p className="hero-lede">See how one conversation becomes useful next steps, private faculty coaching, and program-ready documentation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#walkthrough">Walk through the demo</a>
            <a className="text-link" href="#webinar">View private webinar times</a>
          </div>
        </div>
        <div className="hero-note" aria-label="FeedbackRx Coach workflow summary">
          <div className="hero-note-top">
            <span>One simple workflow</span>
            <span className="sample-label">Fictional demo</span>
          </div>
          <ol className="flow-list">
            <li><strong>Start</strong><span>Confirm names and consent.</span></li>
            <li><strong>Stop</strong><span>Finish the feedback conversation.</span></li>
            <li><strong>Send</strong><span>Create the right outputs.</span></li>
          </ol>
          <div className="output-strip">
            <span>Learner</span><span>Faculty</span><span>Program</span>
          </div>
        </div>
      </section>

      <section className="walkthrough-section" id="walkthrough">
        <div className="section-heading">
          <h2>See the full feedback loop.</h2>
          <p>Use the controls to move through a fictional session. No patient or learner information is shown.</p>
        </div>
        <WalkthroughDemo />
      </section>

      <section className="outcomes-section" aria-labelledby="outcomes-title">
        <div>
          <h2 id="outcomes-title">One conversation. Three useful outputs.</h2>
          <p>FeedbackRx Coach keeps the educator in control while making each next step easier to use.</p>
        </div>
        <div className="outcome-list">
          <article><span className="outcome-letter" aria-hidden="true">L</span><div><h3>Learner action</h3><p>Clear practice goals and a shared follow-up plan.</p></div></article>
          <article><span className="outcome-letter" aria-hidden="true">F</span><div><h3>Faculty coaching</h3><p>Private guidance on clarity, inquiry, empathy, and tone.</p></div></article>
          <article><span className="outcome-letter" aria-hidden="true">P</span><div><h3>Program summary</h3><p>Concise documentation points for training oversight.</p></div></article>
        </div>
      </section>

      <section className="webinar-section" id="webinar">
        <div className="webinar-copy">
          <p className="eyebrow">Private feature demo and {"Q&A"}</p>
          <h2>See it live. Bring your real workflow questions.</h2>
          <p>Choose a small-group webinar time to see the product direction, ask questions, and share what your program needs.</p>
          <ul>
            <li>Guided product walkthrough</li>
            <li>Live clinical education use cases</li>
            <li>Private Q&amp;A with the founder</li>
          </ul>
        </div>
        <WalkthroughDemo schedulerOnly />
      </section>

      <footer>
        <a className="brand brand-light" href="#top" aria-label="FeedbackRx Coach home">
          <span className="brand-mark" aria-hidden="true">Rx</span>
          <span>FeedbackRx Coach</span>
        </a>
        <p>Feedback coaching software for healthcare education teams.</p>
        <a href="https://feedbackrxcoach.com/">Visit feedbackrxcoach.com</a>
      </footer>
    </main>
  );
}
