"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DIARY_HINTS,
  DIARY_EXAMPLE,
  MEETING_SCRIPT,
  ACCESS_TO_WORK,
  ASSESSMENT_CHECKLIST,
  TIMELINE_PROMPTS,
  DOCUMENTS_CHECKLIST,
} from "../../lib/letters";

const DIARY_COLUMNS = ["When", "Where", "What happened", "What it affected", "What helped"];

function LockIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: "-2px", marginRight: "0.4rem" }}>
      <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="15" r="1.6" fill="currentColor" />
    </svg>
  );
}

function Tick() {
  return (
    <span className="ws-tick-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function EvidencePackBuilderPage() {
  const [diaryCondition, setDiaryCondition] = useState("autism");
  const [entry, setEntry] = useState({ when: "", where: "", what: "", affected: "", helped: "" });
  const [rows, setRows] = useState([]);
  const [entryError, setEntryError] = useState("");
  const [lockNotice, setLockNotice] = useState("");
  const [timelineAnswers, setTimelineAnswers] = useState({});
  const [documentsChecked, setDocumentsChecked] = useState({});
  const [assessmentChecked, setAssessmentChecked] = useState({});
  const [atwAnswers, setAtwAnswers] = useState({});

  const hints = DIARY_HINTS[diaryCondition] || DIARY_HINTS.autism;

  function setEntryField(name, value) {
    setEntry((prev) => ({ ...prev, [name]: value }));
  }

  // Hint chips APPEND to whatever the user has already typed — they
  // never erase or replace typed text.
  function appendHint(name, hint) {
    setEntry((prev) => {
      const current = (prev[name] || "").trim();
      if (!current) return { ...prev, [name]: hint };
      if (current.toLowerCase().includes(hint.toLowerCase())) return prev;
      const separator = /[.;]$/.test(current) ? " " : "; ";
      return { ...prev, [name]: current + separator + hint };
    });
  }

  function addRow() {
    if (!entry.when.trim() || !entry.what.trim()) {
      setEntryError("Please add at least “When” and “What happened” before adding this entry.");
      return;
    }
    setEntryError("");
    setRows((prev) => [...prev, entry]);
    setEntry({ when: "", where: "", what: "", affected: "", helped: "" });
  }

  function removeRow(index) {
    setRows((prev) => prev.filter((_, i) => i !== index));
  }

  function toggleChecked(setter, key) {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function showLockNotice(what) {
    setLockNotice(
      `${what} is part of the £19 pack. Checkout is not live yet, so nothing can be bought or downloaded from this preview.`
    );
  }

  const documentsDone = DOCUMENTS_CHECKLIST.filter((d) => documentsChecked[d.label]).length;
  const assessmentDone = ASSESSMENT_CHECKLIST.items.filter((i) => assessmentChecked[i.label]).length;

  function hintChips(field, list) {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.5rem" }}>
        {list.map((h) => (
          <button key={h} type="button" className="ws-chip" onClick={() => appendHint(field, h)}>
            + {h}
          </button>
        ))}
      </div>
    );
  }

  function checklist(items, checked, setter) {
    return (
      <ul style={{ listStyle: "none", margin: "1rem 0 0", padding: 0, display: "grid", gap: "0.6rem" }}>
        {items.map((item) => (
          <li key={item.label}>
            <label
              className="ws-card"
              style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", cursor: "pointer", padding: "0.9rem 1rem" }}
            >
              <input
                type="checkbox"
                className="ws-checkbox"
                checked={!!checked[item.label]}
                onChange={() => toggleChecked(setter, item.label)}
              />
              <span>
                <strong>{item.label}</strong>
                <span style={{ display: "block" }}>{item.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="ws-container">
      <section className="ws-section">
        <p className="ws-eyebrow">Evidence Pack Builder · Preview</p>
        <h1 className="ws-h1">Evidence Pack Builder</h1>
        <p className="ws-lead">
          Gather your own notes and documents in one place, ready for a school
          meeting or an assessment. Everything on this page is made in your browser
          — nothing is sent anywhere, and nothing is stored.
        </p>
        <p className="ws-notice ws-notice-amber" style={{ marginTop: "1rem" }}>
          <strong>Preview:</strong> the Evidence Pack Builder is part of the £19 pack.
          Checkout is not live yet, so you can look around and try the diary here,
          but downloads and exports unlock with the pack.{" "}
          <Link href="/pack">See what is in the £19 pack →</Link>
        </p>
        <p className="ws-notice" style={{ marginTop: "0.75rem" }}>
          Your diary is supporting evidence, never proof of diagnosis. Entries must
          be your own real events — write what actually happened, in your own words.
          This is general information, not legal or medical advice.
        </p>
        {lockNotice && (
          <p role="status" className="ws-notice ws-notice-amber" style={{ marginTop: "0.75rem" }}>
            <LockIcon />
            {lockNotice}
          </p>
        )}
      </section>

      {/* (a) Evidence Diary */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Evidence Diary">
        <p className="ws-eyebrow">Evidence Diary</p>
        <h2 className="ws-h2">Your blank diary — five columns</h2>
        <p>
          Add one entry per event. The diary starts blank — nothing is pre-filled.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "0.75rem",
            alignItems: "stretch",
            marginTop: "1.25rem",
          }}
        >
          {DIARY_COLUMNS.map((col, i) => (
            <div
              key={col}
              className="ws-card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                height: "100%",
                minHeight: "6.5rem",
                padding: "1rem 0.75rem",
              }}
            >
              <span className="ws-badge ws-badge-free">{i + 1}</span>
              <strong style={{ marginTop: "0.5rem" }}>{col}</strong>
            </div>
          ))}
        </div>

        <div className="ws-card" style={{ marginTop: "1.5rem" }}>
          <p className="ws-label">Which condition are the notes about?</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.6rem" }} role="radiogroup" aria-label="Diary condition">
            {[
              { id: "autism", label: "Autism" },
              { id: "adhd", label: "ADHD" },
              { id: "both", label: "Both (AuDHD)" },
            ].map((o) => (
              <label
                key={o.id}
                className="ws-chip"
                style={
                  diaryCondition === o.id
                    ? { cursor: "pointer", borderColor: "#0E9488", background: "#E6F4F2", fontWeight: 700, color: "#0C2D4D" }
                    : { cursor: "pointer" }
                }
              >
                <input
                  type="radio"
                  name="diaryCondition"
                  value={o.id}
                  checked={diaryCondition === o.id}
                  onChange={() => setDiaryCondition(o.id)}
                  className="sr-only"
                  style={{ position: "absolute", opacity: 0, width: 1, height: 1 }}
                />
                {o.label}
              </label>
            ))}
          </div>
          <p style={{ marginTop: "0.75rem" }}>
            Tap a hint to add it to a field — hints are added to your words, they
            never replace what you have typed.
          </p>

          <h3 style={{ marginTop: "1.25rem" }}>Add an entry</h3>
          <div className="ws-grid-2" style={{ marginTop: "1rem" }}>
            <div>
              <label className="ws-label" htmlFor="diary-when">When *</label>
              <input id="diary-when" type="text" className="ws-input" value={entry.when}
                onChange={(e) => setEntryField("when", e.target.value)}
                placeholder="e.g. 12 Nov 2026, 10:30 am" />
              <p>Date and time of the event. Required.</p>
            </div>
            <div>
              <label className="ws-label" htmlFor="diary-where">Where</label>
              <input id="diary-where" type="text" className="ws-input" value={entry.where}
                onChange={(e) => setEntryField("where", e.target.value)}
                placeholder="e.g. Maths class" />
              {hintChips("where", hints.where)}
            </div>
            <div>
              <label className="ws-label" htmlFor="diary-what">What happened *</label>
              <input id="diary-what" type="text" className="ws-input" value={entry.what}
                onChange={(e) => setEntryField("what", e.target.value)}
                placeholder="What happened, in your own words" />
              <p>Required.</p>
              {hintChips("what", hints.what)}
            </div>
            <div>
              <label className="ws-label" htmlFor="diary-affected">What it affected</label>
              <input id="diary-affected" type="text" className="ws-input" value={entry.affected}
                onChange={(e) => setEntryField("affected", e.target.value)}
                placeholder="e.g. Work was left incomplete" />
              <p>What work, learning or daily life did it affect?</p>
            </div>
            <div>
              <label className="ws-label" htmlFor="diary-helped">What helped</label>
              <input id="diary-helped" type="text" className="ws-input" value={entry.helped}
                onChange={(e) => setEntryField("helped", e.target.value)}
                placeholder="e.g. Ear defenders helped within 10 minutes" />
              {hintChips("helped", hints.helped)}
            </div>
          </div>

          {entryError && (
            <p role="alert" className="ws-notice ws-notice-amber" style={{ marginTop: "1rem" }}>
              {entryError}
            </p>
          )}
          <p style={{ marginTop: "1.25rem" }}>
            <button type="button" className="ws-btn ws-btn-primary" onClick={addRow}>
              Add entry
            </button>
          </p>
        </div>

        <h3 style={{ marginTop: "2rem" }}>Your entries ({rows.length})</h3>
        {rows.length === 0 ? (
          <p className="ws-notice" style={{ marginTop: "0.75rem" }}>
            No entries yet — your diary is blank. Add your own real events above.
          </p>
        ) : (
          <div style={{ display: "grid", gap: "0.75rem", marginTop: "0.75rem" }}>
            {rows.map((r, i) => (
              <article key={i} className="ws-card">
                <dl className="ws-grid-2" style={{ margin: 0 }}>
                  <div><dt><strong>When</strong></dt><dd style={{ margin: 0 }}>{r.when || "—"}</dd></div>
                  <div><dt><strong>Where</strong></dt><dd style={{ margin: 0 }}>{r.where || "—"}</dd></div>
                  <div><dt><strong>What happened</strong></dt><dd style={{ margin: 0 }}>{r.what || "—"}</dd></div>
                  <div><dt><strong>What it affected</strong></dt><dd style={{ margin: 0 }}>{r.affected || "—"}</dd></div>
                  <div><dt><strong>What helped</strong></dt><dd style={{ margin: 0 }}>{r.helped || "—"}</dd></div>
                </dl>
                <p style={{ marginTop: "0.75rem" }}>
                  <button type="button" className="ws-btn ws-btn-ghost" onClick={() => removeRow(i)}>
                    Remove this entry
                  </button>
                </p>
              </article>
            ))}
          </div>
        )}

        <p style={{ marginTop: "1.25rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <button type="button" className="ws-btn ws-btn-navy" aria-disabled="true"
            onClick={() => showLockNotice("Downloading your diary")}>
            <LockIcon />
            Download diary — in the £19 pack
          </button>
          <button type="button" className="ws-btn ws-btn-ghost" aria-disabled="true"
            onClick={() => showLockNotice("Exporting your diary")}>
            <LockIcon />
            Export diary — in the £19 pack
          </button>
        </p>
        <p>
          Diary download and export unlock with the £19 pack. Checkout is not live
          yet, so there is nothing to buy on this page today.
        </p>

        <div className="ws-card" style={{ marginTop: "1.5rem" }}>
          <span className="ws-badge ws-badge-pack">Teaching example</span>
          <h3>{DIARY_EXAMPLE.label}</h3>
          <dl className="ws-grid-2" style={{ margin: 0 }}>
            <div><dt><strong>When</strong></dt><dd style={{ margin: 0 }}>{DIARY_EXAMPLE.date}</dd></div>
            <div><dt><strong>Where</strong></dt><dd style={{ margin: 0 }}>{DIARY_EXAMPLE.where}</dd></div>
            <div><dt><strong>What happened</strong></dt><dd style={{ margin: 0 }}>{DIARY_EXAMPLE.what}</dd></div>
            <div><dt><strong>What it affected</strong></dt><dd style={{ margin: 0 }}>{DIARY_EXAMPLE.affected}</dd></div>
            <div><dt><strong>What helped</strong></dt><dd style={{ margin: 0 }}>{DIARY_EXAMPLE.helped}</dd></div>
          </dl>
          <p style={{ marginTop: "0.75rem" }}>
            This example teaches the format only. It is not a real entry, and it is
            not added to your diary. Your entries must be your own real events.
          </p>
        </div>
      </section>

      {/* (b) Developmental Timeline */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Developmental Timeline">
        <p className="ws-eyebrow">Developmental Timeline</p>
        <h2 className="ws-h2">Developmental Timeline</h2>
        <p>
          Write a few lines for each stage, in your own words. Leave any stage blank
          if you do not remember it.
        </p>
        <div style={{ display: "grid", gap: "1rem", marginTop: "1.25rem" }}>
          {TIMELINE_PROMPTS.map((p, i) => (
            <div key={p.stage} className="ws-card">
              <label className="ws-label" htmlFor={`timeline-${i}`}>{p.stage}</label>
              <p>{p.prompt}</p>
              <textarea id={`timeline-${i}`} className="ws-input" rows={3}
                value={timelineAnswers[i] || ""}
                onChange={(e) => setTimelineAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                placeholder="Write here, in your own words." />
            </div>
          ))}
        </div>
      </section>

      {/* (c) Documents Checklist */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Documents Checklist">
        <p className="ws-eyebrow">Documents Checklist</p>
        <h2 className="ws-h2">Documents Checklist</h2>
        <p>
          Tick each document as you gather it. If you do not have one, leave it
          blank — do not worry.
        </p>
        <p aria-live="polite">
          <strong>{documentsDone} of {DOCUMENTS_CHECKLIST.length}</strong> documents gathered
        </p>
        {checklist(DOCUMENTS_CHECKLIST, documentsChecked, setDocumentsChecked)}
      </section>

      {/* (d) School Meeting Script */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="School Meeting Script">
        <p className="ws-eyebrow">School Meeting Script</p>
        <h2 className="ws-h2">{MEETING_SCRIPT.title}</h2>
        <p>{MEETING_SCRIPT.intro}</p>

        <div className="ws-grid-2" style={{ marginTop: "1.25rem" }}>
          <article className="ws-card">
            <h3 style={{ marginTop: 0 }}>Before the meeting</h3>
            <ul className="ws-tick-list">
              {MEETING_SCRIPT.before.map((b) => (
                <li key={b} className="ws-tick"><Tick /><span>{b}</span></li>
              ))}
            </ul>
          </article>
          <article className="ws-card">
            <h3 style={{ marginTop: 0 }}>Adjustments to ask for</h3>
            <ul className="ws-tick-list">
              {MEETING_SCRIPT.adjustmentsToAsk.map((a) => (
                <li key={a} className="ws-tick"><Tick /><span>{a}</span></li>
              ))}
            </ul>
          </article>
        </div>

        <article className="ws-card" style={{ marginTop: "1rem" }}>
          <h3 style={{ marginTop: 0 }}>The first two minutes — what to say</h3>
          <blockquote style={{ margin: 0, borderLeft: "4px solid #0E9488", paddingLeft: "1rem" }}>
            {MEETING_SCRIPT.firstTwoMinutes}
          </blockquote>
          <h3>Agree a review date</h3>
          <p>{MEETING_SCRIPT.review}</p>
        </article>

        <article className="ws-card" style={{ marginTop: "1rem" }}>
          <span className="ws-badge ws-badge-pack">In the £19 pack</span>
          <h3>Ready replies — teaser</h3>
          <p>
            The full script includes ready-made replies for the answers parents hear
            most, so you are not stuck for words in the room:
          </p>
          <ul className="ws-tick-list">
            <li className="ws-tick"><Tick /><span>If you hear “no diagnosis yet” — a calm reply that brings it back to need.</span></li>
            <li className="ws-tick"><Tick /><span>If you hear “no resources” — a reply that asks for the smallest change first.</span></li>
            <li className="ws-tick"><Tick /><span>If you hear “just wait” — a reply that asks what support can start now.</span></li>
          </ul>
          <p className="ws-notice ws-notice-amber" style={{ marginTop: "1rem" }}>
            <LockIcon />
            The full ready replies are in the £19 pack. Checkout is not live yet.
          </p>
        </article>

        <article className="ws-card" style={{ marginTop: "1rem" }}>
          <span className="ws-badge ws-badge-pack">In the £19 pack</span>
          <h3>{MEETING_SCRIPT.afterMeeting.title} — teaser</h3>
          <p>
            After the meeting, the pack gives you a short follow-up email template
            that confirms what was agreed and the review date, so there is a written
            record.
          </p>
          <p>
            <button type="button" className="ws-btn ws-btn-ghost" aria-disabled="true"
              onClick={() => showLockNotice("Copying the follow-up email")}>
              <LockIcon />
              Copy follow-up email — in the £19 pack
            </button>
          </p>
        </article>
      </section>

      {/* (e) Assessment Prep Checklist */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Assessment Prep Checklist">
        <p className="ws-eyebrow">Assessment Prep</p>
        <h2 className="ws-h2">{ASSESSMENT_CHECKLIST.title}</h2>
        <p>{ASSESSMENT_CHECKLIST.intro}</p>
        <p aria-live="polite">
          <strong>{assessmentDone} of {ASSESSMENT_CHECKLIST.items.length}</strong> items ready
        </p>
        {checklist(ASSESSMENT_CHECKLIST.items, assessmentChecked, setAssessmentChecked)}
      </section>

      {/* (f) Access to Work Helper */}
      <section className="ws-section" style={{ paddingTop: 0 }} aria-label="Access to Work Helper">
        <p className="ws-eyebrow">Access to Work Helper</p>
        <h2 className="ws-h2">{ACCESS_TO_WORK.title}</h2>
        <p>{ACCESS_TO_WORK.intro}</p>
        <div style={{ display: "grid", gap: "1rem", marginTop: "1.25rem" }}>
          {ACCESS_TO_WORK.questions.map((q, i) => (
            <div key={q.question} className="ws-card">
              <label className="ws-label" htmlFor={`atw-${i}`}>{q.question}</label>
              <p>{q.guidance}</p>
              <textarea id={`atw-${i}`} className="ws-input" rows={3}
                value={atwAnswers[i] || ""}
                onChange={(e) => setAtwAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                placeholder="Write your answer here, in your own words." />
            </div>
          ))}
        </div>
        <p className="ws-notice" style={{ marginTop: "1rem" }}>{ACCESS_TO_WORK.note}</p>

        <div className="ws-card" style={{ marginTop: "2rem", textAlign: "center" }}>
          <h2 className="ws-h2" style={{ marginTop: 0 }}>Start with the free letter</h2>
          <p>
            The Evidence Pack Builder is part of the £19 pack, and checkout is not
            live yet. Your first School SENCO letter is free today.
          </p>
          <p style={{ marginTop: "1rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            <Link href="/letter-generator?letter=school" className="ws-btn ws-btn-primary">
              Get my free School SENCO letter
            </Link>
            <Link href="/pack" className="ws-btn ws-btn-ghost">
              See the £19 pack
            </Link>
          </p>
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          Your diary is supporting evidence, never proof of diagnosis. Entries must
          be your own real events.
        </p>
      </section>
    </main>
  );
}
