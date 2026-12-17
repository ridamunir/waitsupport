"use client";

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

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function EvidencePackBuilderPage() {
  const [diaryCondition, setDiaryCondition] = useState("autism");
  const [entry, setEntry] = useState({
    when: "",
    where: "",
    what: "",
    affected: "",
    helped: "",
  });
  const [rows, setRows] = useState([]);
  const [timelineAnswers, setTimelineAnswers] = useState({});
  const [documentsChecked, setDocumentsChecked] = useState({});
  const [assessmentChecked, setAssessmentChecked] = useState({});
  const [atwAnswers, setAtwAnswers] = useState({});

  const hints = DIARY_HINTS[diaryCondition] || DIARY_HINTS.autism;

  function setEntryField(name, value) {
    setEntry((prev) => ({ ...prev, [name]: value }));
  }

  function addRow() {
    if (!entry.when && !entry.where && !entry.what && !entry.affected && !entry.helped) {
      return;
    }
    setRows((prev) => [...prev, entry]);
    setEntry({ when: "", where: "", what: "", affected: "", helped: "" });
  }

  function removeRow(index) {
    setRows((prev) => prev.filter((_, i) => i !== index));
  }

  function diaryText() {
    const lines = [];
    lines.push("WaitSupport — Evidence Diary");
    lines.push("");
    lines.push("Supporting evidence only — never proof of diagnosis.");
    lines.push("Entries must be your own real events.");
    lines.push("");
    lines.push(DIARY_COLUMNS.join(" | "));
    if (rows.length === 0) {
      lines.push("(No entries yet — this diary is blank.)");
    } else {
      rows.forEach((r) => {
        lines.push([r.when, r.where, r.what, r.affected, r.helped].join(" | "));
      });
    }
    return lines.join("\n");
  }

  function downloadDiary(format) {
    const text = diaryText();
    if (format === "doc") {
      const blob = new Blob(["\ufeff" + text], { type: "application/msword" });
      downloadBlob(blob, "evidence-diary.doc");
    } else {
      const blob = new Blob([text], { type: "text/plain" });
      downloadBlob(blob, "evidence-diary.txt");
    }
  }

  function toggleChecked(setter, key) {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const inputCls =
    "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p>
        <a href="/" className="text-sm font-semibold text-[#0E9488] hover:underline">
          ← Back to the letter generator
        </a>
      </p>
      <header className="mt-4">
        <h1 className="text-3xl font-bold text-[#0C2D4D]">Evidence Pack Builder</h1>
        <p className="mt-2 text-slate-600">
          Gather your own notes and documents in one place, ready for a school
          meeting or an assessment. Everything on this page is made in your browser
          — nothing is sent anywhere, and nothing is stored.
        </p>
        <p className="mt-3 rounded-lg bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Your diary is supporting evidence, never proof of diagnosis. Entries must
          be your own real events — write what actually happened, in your own words.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          This is general information, not legal or medical advice.
        </p>
      </header>

      {/* (a) Evidence Diary */}
      <section className="mt-10" aria-label="Evidence Diary">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Evidence Diary</h2>
        <p className="mt-2 text-slate-600">
          Five columns: When, Where, What happened, What it affected, What helped.
          Add one row per event. The diary starts blank — nothing is pre-filled.
        </p>

        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-800">Which condition are the notes about?</p>
          <div className="mt-2 flex flex-wrap gap-3" role="radiogroup" aria-label="Diary condition">
            {[
              { id: "autism", label: "Autism" },
              { id: "adhd", label: "ADHD" },
              { id: "both", label: "Autism and ADHD" },
            ].map((o) => (
              <label
                key={o.id}
                className={
                  "cursor-pointer rounded-lg border px-4 py-2 " +
                  (diaryCondition === o.id
                    ? "border-[#0E9488] bg-teal-50 font-semibold ring-1 ring-[#0E9488]"
                    : "border-slate-300")
                }
              >
                <input
                  type="radio"
                  name="diaryCondition"
                  value={o.id}
                  checked={diaryCondition === o.id}
                  onChange={() => setDiaryCondition(o.id)}
                  className="sr-only"
                />
                {o.label}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="font-bold text-slate-900">Add an entry</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-800" htmlFor="diary-when">When</label>
              <input
                id="diary-when"
                type="text"
                value={entry.when}
                onChange={(e) => setEntryField("when", e.target.value)}
                className={inputCls}
                placeholder="e.g. 12 Nov 2026, 10:30 am"
              />
              <p className="mt-1 text-xs text-slate-500">Date and time of the event.</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-800" htmlFor="diary-where">Where</label>
              <input
                id="diary-where"
                type="text"
                value={entry.where}
                onChange={(e) => setEntryField("where", e.target.value)}
                className={inputCls}
                placeholder="e.g. Maths class"
              />
              <p className="mt-1 text-xs text-slate-500">
                Ideas: {hints.where.join(", ")}
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {hints.where.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setEntryField("where", h)}
                    className="rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-700"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-800" htmlFor="diary-what">What happened</label>
              <input
                id="diary-what"
                type="text"
                value={entry.what}
                onChange={(e) => setEntryField("what", e.target.value)}
                className={inputCls}
                placeholder="What happened, in your own words"
              />
              <p className="mt-1 text-xs text-slate-500">
                Ideas: {hints.what.join(", ")}
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {hints.what.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setEntryField("what", h)}
                    className="rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-700"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-800" htmlFor="diary-affected">What it affected</label>
              <input
                id="diary-affected"
                type="text"
                value={entry.affected}
                onChange={(e) => setEntryField("affected", e.target.value)}
                className={inputCls}
                placeholder="e.g. Work was left incomplete"
              />
              <p className="mt-1 text-xs text-slate-500">
                What work, learning or daily life did it affect?
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-800" htmlFor="diary-helped">What helped</label>
              <input
                id="diary-helped"
                type="text"
                value={entry.helped}
                onChange={(e) => setEntryField("helped", e.target.value)}
                className={inputCls}
                placeholder="e.g. Ear defenders helped within 10 minutes"
              />
              <p className="mt-1 text-xs text-slate-500">
                Ideas: {hints.helped.join(", ")}
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {hints.helped.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setEntryField("helped", h)}
                    className="rounded-full border border-slate-300 px-2 py-0.5 text-xs text-slate-700"
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={addRow}
            className="mt-4 rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
          >
            Add entry
          </button>
        </div>

        <div className="mt-5">
          <h3 className="font-bold text-slate-900">Your entries ({rows.length})</h3>
          {rows.length === 0 ? (
            <p className="mt-2 rounded-lg border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
              No entries yet — your diary is blank. Add your own real events above.
            </p>
          ) : (
            <div className="mt-2 space-y-3">
              {rows.map((r, i) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
                  <dl className="grid gap-1 sm:grid-cols-2">
                    <div><dt className="font-semibold text-slate-800">When</dt><dd className="text-slate-600">{r.when || "—"}</dd></div>
                    <div><dt className="font-semibold text-slate-800">Where</dt><dd className="text-slate-600">{r.where || "—"}</dd></div>
                    <div><dt className="font-semibold text-slate-800">What happened</dt><dd className="text-slate-600">{r.what || "—"}</dd></div>
                    <div><dt className="font-semibold text-slate-800">What it affected</dt><dd className="text-slate-600">{r.affected || "—"}</dd></div>
                    <div className="sm:col-span-2"><dt className="font-semibold text-slate-800">What helped</dt><dd className="text-slate-600">{r.helped || "—"}</dd></div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => removeRow(i)}
                    className="mt-2 text-sm font-semibold text-red-700 hover:underline"
                  >
                    Remove this entry
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => downloadDiary("doc")}
              className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
            >
              Download diary as .doc
            </button>
            <button
              type="button"
              onClick={() => downloadDiary("txt")}
              className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
            >
              Download diary as .txt
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-amber-300 bg-amber-50 p-4">
          <h3 className="font-bold text-amber-900">{DIARY_EXAMPLE.label}</h3>
          <dl className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
            <div><dt className="font-semibold text-slate-800">When</dt><dd className="text-slate-600">{DIARY_EXAMPLE.date}</dd></div>
            <div><dt className="font-semibold text-slate-800">Where</dt><dd className="text-slate-600">{DIARY_EXAMPLE.where}</dd></div>
            <div><dt className="font-semibold text-slate-800">What happened</dt><dd className="text-slate-600">{DIARY_EXAMPLE.what}</dd></div>
            <div><dt className="font-semibold text-slate-800">What it affected</dt><dd className="text-slate-600">{DIARY_EXAMPLE.affected}</dd></div>
            <div className="sm:col-span-2"><dt className="font-semibold text-slate-800">What helped</dt><dd className="text-slate-600">{DIARY_EXAMPLE.helped}</dd></div>
          </dl>
          <p className="mt-2 text-xs text-slate-600">
            This example teaches the format only. It is not a real entry, and it is
            not added to your diary. Your entries must be your own real events.
          </p>
        </div>
      </section>

      {/* (b) Developmental Timeline */}
      <section className="mt-10" aria-label="Developmental Timeline">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Developmental Timeline</h2>
        <p className="mt-2 text-slate-600">
          Write a few lines for each stage, in your own words. Leave any stage blank
          if you do not remember it.
        </p>
        <div className="mt-4 space-y-4">
          {TIMELINE_PROMPTS.map((p, i) => (
            <div key={p.stage} className="rounded-lg border border-slate-200 bg-white p-4">
              <label className="block font-semibold text-slate-900" htmlFor={`timeline-${i}`}>
                {p.stage}
              </label>
              <p className="mt-1 text-sm text-slate-600">{p.prompt}</p>
              <textarea
                id={`timeline-${i}`}
                value={timelineAnswers[i] || ""}
                onChange={(e) =>
                  setTimelineAnswers((prev) => ({ ...prev, [i]: e.target.value }))
                }
                className={inputCls}
                rows={3}
                placeholder="Write here, in your own words."
              />
            </div>
          ))}
        </div>
      </section>

      {/* (c) Documents Checklist */}
      <section className="mt-10" aria-label="Documents Checklist">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">Documents Checklist</h2>
        <p className="mt-2 text-slate-600">
          Tick each document as you gather it. If you do not have one, leave it
          blank — do not worry.
        </p>
        <ul className="mt-4 space-y-2">
          {DOCUMENTS_CHECKLIST.map((d) => (
            <li key={d.label}>
              <label className="flex cursor-pointer items-start gap-2 rounded border border-slate-200 bg-white px-3 py-2">
                <input
                  type="checkbox"
                  checked={!!documentsChecked[d.label]}
                  onChange={() => toggleChecked(setDocumentsChecked, d.label)}
                  className="mt-1"
                />
                <span className="text-sm">
                  <span className="font-semibold text-slate-900">{d.label}</span>
                  <span className="block text-slate-600">{d.detail}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {/* (d) School Meeting Script */}
      <section className="mt-10" aria-label="School Meeting Script">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">{MEETING_SCRIPT.title}</h2>
        <p className="mt-2 text-slate-600">{MEETING_SCRIPT.intro}</p>
        <h3 className="mt-5 font-bold text-slate-900">Before the meeting</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {MEETING_SCRIPT.before.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <h3 className="mt-5 font-bold text-slate-900">The first two minutes — what to say</h3>
        <blockquote className="mt-2 rounded-lg border-l-4 border-[#0E9488] bg-teal-50 p-4 text-sm text-slate-800">
          {MEETING_SCRIPT.firstTwoMinutes}
        </blockquote>
        <h3 className="mt-5 font-bold text-slate-900">Adjustments to ask for</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          {MEETING_SCRIPT.adjustmentsToAsk.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <h3 className="mt-5 font-bold text-slate-900">Agree a review date</h3>
        <p className="mt-2 text-sm text-slate-600">{MEETING_SCRIPT.review}</p>
        <h3 className="mt-5 font-bold text-slate-900">Ready replies</h3>
        <div className="mt-2 space-y-3">
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
            <p className="font-semibold text-slate-900">If you hear “no diagnosis yet”</p>
            <p className="mt-1 text-slate-600">{MEETING_SCRIPT.readyReplies.noDiagnosis}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
            <p className="font-semibold text-slate-900">If you hear “no resources”</p>
            <p className="mt-1 text-slate-600">{MEETING_SCRIPT.readyReplies.noResources}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm">
            <p className="font-semibold text-slate-900">If you hear “just wait”</p>
            <p className="mt-1 text-slate-600">{MEETING_SCRIPT.readyReplies.justWait}</p>
          </div>
        </div>
        <h3 className="mt-5 font-bold text-slate-900">{MEETING_SCRIPT.afterMeeting.title}</h3>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
          {MEETING_SCRIPT.afterMeeting.template}
        </pre>
      </section>

      {/* (e) Assessment Prep Checklist */}
      <section className="mt-10" aria-label="Assessment Prep Checklist">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">{ASSESSMENT_CHECKLIST.title}</h2>
        <p className="mt-2 text-slate-600">{ASSESSMENT_CHECKLIST.intro}</p>
        <ul className="mt-4 space-y-2">
          {ASSESSMENT_CHECKLIST.items.map((item) => (
            <li key={item.label}>
              <label className="flex cursor-pointer items-start gap-2 rounded border border-slate-200 bg-white px-3 py-2">
                <input
                  type="checkbox"
                  checked={!!assessmentChecked[item.label]}
                  onChange={() => toggleChecked(setAssessmentChecked, item.label)}
                  className="mt-1"
                />
                <span className="text-sm">
                  <span className="font-semibold text-slate-900">{item.label}</span>
                  <span className="block text-slate-600">{item.detail}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {/* (f) Access to Work Helper */}
      <section className="mt-10" aria-label="Access to Work Helper">
        <h2 className="text-2xl font-bold text-[#0C2D4D]">{ACCESS_TO_WORK.title}</h2>
        <p className="mt-2 text-slate-600">{ACCESS_TO_WORK.intro}</p>
        <div className="mt-4 space-y-4">
          {ACCESS_TO_WORK.questions.map((q, i) => (
            <div key={q.question} className="rounded-lg border border-slate-200 bg-white p-4">
              <label className="block font-semibold text-slate-900" htmlFor={`atw-${i}`}>
                {q.question}
              </label>
              <p className="mt-1 text-sm text-slate-600">{q.guidance}</p>
              <textarea
                id={`atw-${i}`}
                value={atwAnswers[i] || ""}
                onChange={(e) =>
                  setAtwAnswers((prev) => ({ ...prev, [i]: e.target.value }))
                }
                className={inputCls}
                rows={3}
                placeholder="Write your answer here, in your own words."
              />
            </div>
          ))}
        </div>
        <p className="mt-4 rounded bg-slate-50 px-3 py-2 text-sm text-slate-600">
          {ACCESS_TO_WORK.note}
        </p>
      </section>

      <footer className="mt-12 border-t border-slate-200 pt-4 text-sm text-slate-500">
        <p>
          Your diary is supporting evidence, never proof of diagnosis. Entries must
          be your own real events.
        </p>
        <p className="mt-1">
          <a href="/" className="font-semibold text-[#0E9488] hover:underline">
            ← Back to the letter generator
          </a>
        </p>
      </footer>
    </main>
  );
}
