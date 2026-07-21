"use client";

import { useState } from "react";
import { webinarSessions } from "./webinar-sessions";

const steps = [
  { id: "prepare", label: "Prepare", hint: "Confirm the people and consent." },
  { id: "record", label: "Record", hint: "Start, stop, and stay present." },
  { id: "summarize", label: "Summarize", hint: "Create clear next steps." },
  { id: "coach", label: "Coach", hint: "Help faculty improve over time." },
] as const;

function ProductScreen({ step }: { step: number }) {
  return (
    <div className="product-window" aria-live="polite">
      <div className="window-bar">
        <div className="window-brand"><span className="mini-mark">Rx</span><strong>FeedbackRx</strong></div>
        <span className="sample-label">Fictional sample</span>
      </div>

      {step === 0 && (
        <div className="screen screen-prepare">
          <div className="screen-title"><p>Before the conversation</p><h3>Prepare the feedback session</h3></div>
          <div className="form-grid" aria-label="Fictional session details">
            <label>Faculty name<input value="Dr. Jordan Lee" readOnly /></label>
            <label>Learner name<input value="Taylor Morgan" readOnly /></label>
          </div>
          <div className="consent-box">
            <strong>Consent confirmed</strong>
            <span>Faculty and learner have agreed to the session.</span>
          </div>
          <span className="demo-action green">Start conversation</span>
        </div>
      )}

      {step === 1 && (
        <div className="screen screen-record">
          <div className="screen-title"><p>Feedback conversation</p><h3>Stay focused on the learner</h3></div>
          <div className="recording-orbit" aria-label="Recording in progress">
            <div className="recording-core"><span>Recording</span><strong>06:18</strong></div>
          </div>
          <p className="screen-support">FeedbackRx Coach quietly captures the conversation so the educator can stay present.</p>
          <span className="demo-action red">Stop conversation</span>
        </div>
      )}

      {step === 2 && (
        <div className="screen screen-summary">
          <div className="screen-title"><p>After the conversation</p><h3>Feedback summary</h3></div>
          <div className="summary-grid">
            <article><span>Learner</span><strong>Practice leading with the assessment.</strong><p>Use only details that change the plan.</p></article>
            <article><span>Faculty</span><strong>Clarity and inquiry note.</strong><p>Invite self-assessment before advice.</p></article>
            <article><span>Program</span><strong>Three documentation points.</strong><p>Observed behavior, action, and follow-up.</p></article>
          </div>
          <span className="demo-action teal">Review and send</span>
        </div>
      )}

      {step === 3 && (
        <div className="screen screen-coach">
          <div className="screen-title"><p>Faculty only</p><h3>Private coaching snapshot</h3></div>
          <div className="coach-scores">
            <article><strong>Clear</strong><span>Specific behavior named</span></article>
            <article><strong>Empathic</strong><span>Learner response acknowledged</span></article>
            <article><strong>Actionable</strong><span>Next step confirmed</span></article>
          </div>
          <div className="coaching-tip"><span>Try next</span><p>Ask for learner self-assessment before offering a recommendation.</p></div>
          <span className="demo-action gold">View growth plan</span>
        </div>
      )}
    </div>
  );
}

function Scheduler() {
  const [selectedId, setSelectedId] = useState("");
  const selected = webinarSessions.find((session) => session.id === selectedId);

  return (
    <div className="scheduler-card">
      <h3>Choose your webinar time</h3>
      <p>New dates can be added in one small schedule file. They appear here automatically.</p>
      <label htmlFor="webinar-session">Available private demos</label>
      <select id="webinar-session" value={selectedId} onChange={(event) => setSelectedId(event.target.value)} disabled={webinarSessions.length === 0}>
        <option value="">{webinarSessions.length ? "Select a date and time" : "Webinar dates will appear here"}</option>
        {webinarSessions.map((session) => <option key={session.id} value={session.id}>{session.label}</option>)}
      </select>
      {selected ? (
        <a className="button button-primary button-wide" href={selected.registrationUrl}>Request this session</a>
      ) : (
        <button className="button button-primary button-wide" type="button" disabled>{webinarSessions.length ? "Select a time" : "Dates coming soon"}</button>
      )}
      <p className="scheduler-help">Want first notice when dates open? <a href="https://feedbackrxcoach.com/#waitlist">Join the early-interest list.</a></p>
    </div>
  );
}

export function WalkthroughDemo({ schedulerOnly = false }: { schedulerOnly?: boolean }) {
  const [step, setStep] = useState(0);

  if (schedulerOnly) return <Scheduler />;

  return (
    <div className="walkthrough-shell">
      <div className="step-panel">
        <p className="step-count">{step + 1} of {steps.length}</p>
        <h3>{steps[step].label}</h3>
        <p>{steps[step].hint}</p>
        <div className="step-tabs" role="tablist" aria-label="Product walkthrough steps">
          {steps.map((item, index) => (
            <button key={item.id} type="button" role="tab" aria-selected={step === index} aria-controls="product-demo" onClick={() => setStep(index)}>
              <span aria-hidden="true">{index + 1}</span>{item.label}
            </button>
          ))}
        </div>
        <div className="walkthrough-actions">
          <button type="button" className="back-button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>Back</button>
          <button type="button" className="next-button" onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))} disabled={step === steps.length - 1}>Next</button>
        </div>
      </div>
      <div id="product-demo" role="tabpanel" aria-label={`${steps[step].label} product demo`}><ProductScreen step={step} /></div>
    </div>
  );
}
