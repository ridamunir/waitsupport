"use client";

import { useMemo, useState } from "react";
import { LETTER_TYPES, CONDITIONS, buildLetter } from "../lib/letters";

function formatDate(value) {
  if (!value) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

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

const STEP_LABELS = ["Letter type", "Who it is for", "Difficulties", "Your details"];

export default function LetterGenerator() {
  const [step, setStep] = useState(1);
  const [letterType, setLetterType] = useState("school");
  const [forWho, setForWho] = useState("child");
  const [condition, setCondition] = useState("autism");
  const [difficulties, setDifficulties] = useState([]);
  const [adjustments, setAdjustments] = useState([]);
  const [details, setDetails] = useState({
    personName: "",
    childAge: "",
    schoolName: "",
    employerName: "",
    jobRole: "",
    date: todayISO(),
    firstLetterDate: "",
    firstReply: "",
    triedAtSchool: "",
    extraPoint: "",
    email: "",
  });
  const [status, setStatus] = useState("");

  const selectedType = LETTER_TYPES.find((t) => t.id === letterType) || LETTER_TYPES[0];
  const conditionData = CONDITIONS[condition] || CONDITIONS.autism;
  const workplaceType = LETTER_TYPES.find((t) => t.id === "workplace");

  const letter = useMemo(() => {
    try {
      return buildLetter({
        letterType,
        condition,
        forWho,
        personName: details.personName,
        childAge: details.childAge,
        schoolName: details.schoolName,
        employerName: details.employerName,
        jobRole: details.jobRole,
        date: formatDate(details.date),
        difficulties,
        adjustments,
        extraPoint: details.extraPoint,
        firstLetterDate: formatDate(details.firstLetterDate),
        firstReply: details.firstReply,
        triedAtSchool: details.triedAtSchool,
      });
    } catch (e) {
      return null;
    }
  }, [letterType, condition, forWho, details, difficulties, adjustments]);

  function setField(name, value) {
    setDetails((prev) => ({ ...prev, [name]: value }));
  }

  function handleLetterType(id) {
    setLetterType(id);
    if (id === "workplace") setForWho("adult");
    if (id === "school" || id === "ehcp") setForWho("child");
  }

  function handleCondition(key) {
    // Changing the condition changes the tick lists below, so clear
    // any ticks from the old condition.
    setCondition(key);
    setDifficulties([]);
    setAdjustments([]);
  }

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function fillExample() {
    const firstTwoDifficulties = conditionData.difficulties.slice(0, 2).map((d) => d.id);
    const firstTwoAdjustments = conditionData.adjustments.slice(0, 2);
    const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    setDetails((prev) => ({
      ...prev,
      personName: "Alex",
      childAge: "8",
      schoolName: "Riverside Primary School",
      employerName: "Example Retail Ltd",
      jobRole: "Sales Assistant",
      date: todayISO(),
      firstLetterDate: twoWeeksAgo,
      firstReply: "Thank you for your letter. We are looking into this.",
      triedAtSchool: "Extra help in class and a visual timetable.",
      extraPoint:
        "For example, Alex finds the lunch hall very noisy and needs a quiet place to eat.",
      email: "you@example.com",
    }));
    setDifficulties(firstTwoDifficulties);
    setAdjustments(firstTwoAdjustments);
    setStatus("Example details filled in — change anything to match your own situation.");
  }

  async function handleCopy() {
    if (!letter) return;
    try {
      await navigator.clipboard.writeText(letter.bodyText);
      setStatus("Letter copied to your clipboard.");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = letter.bodyText;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setStatus("Letter copied to your clipboard.");
      } catch (err) {
        setStatus("Copy did not work in this browser — please select the letter text and copy it by hand.");
      }
      ta.remove();
    }
  }

  async function handleDownloadPdf() {
    if (!letter) return;
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      doc.setFontSize(11);
      const lines = doc.splitTextToSize(letter.bodyText, 170);
      let y = 20;
      lines.forEach((line) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, 15, y);
        y += 6;
      });
      doc.save(`${letterType}-letter.pdf`);
      setStatus("PDF downloaded.");
    } catch (e) {
      setStatus("The PDF download did not work in this browser. Please use Copy, then paste into a document.");
    }
  }

  async function handleDownloadWord() {
    if (!letter) return;
    try {
      const { Document, Packer, Paragraph, TextRun } = await import("docx");
      const paras = letter.bodyText.split("\n").map(
        (line) =>
          new Paragraph({ children: [new TextRun(line.trim() === "" ? " " : line)] })
      );
      const doc = new Document({ sections: [{ children: paras }] });
      const blob = await Packer.toBlob(doc);
      downloadBlob(blob, `${letterType}-letter.docx`);
      setStatus("Word document downloaded.");
    } catch (e) {
      // Fallback: a plain .doc file the user can open in Word.
      const blob = new Blob(["\ufeff" + letter.bodyText], { type: "application/msword" });
      downloadBlob(blob, `${letterType}-letter.doc`);
      setStatus("Word download fell back to a .doc file — it will open in Word.");
    }
  }

  const inputCls =
    "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900";
  const labelCls = "block text-sm font-semibold text-slate-800";

  return (
    <section aria-label="Support letter generator" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-[#0C2D4D]">Build your letter</h2>
      <p className="mt-1 text-sm text-slate-600">
        Template-based letters, generated in your browser from what you tick and
        type. Nothing you type is sent anywhere — your letter is made on your own
        device, and nothing is stored.
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-800">
        Do not edit the legal wording — only your details and examples.
      </p>

      {/* Step indicator */}
      <ol className="mt-4 flex flex-wrap gap-2" aria-label="Steps">
        {STEP_LABELS.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => setStep(i + 1)}
              className={
                "rounded-full border px-3 py-1 text-sm " +
                (step === i + 1
                  ? "border-[#0E9488] bg-[#0E9488] font-semibold text-white"
                  : "border-slate-300 bg-white text-slate-700")
              }
            >
              {i + 1}. {label}
            </button>
          </li>
        ))}
      </ol>

      {/* Step 1 — letter type */}
      {step === 1 && (
        <div className="mt-5">
          <h3 className="font-bold text-[#0C2D4D]">Step 1 — Choose your letter</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Letter type">
            {LETTER_TYPES.map((t) => (
              <label
                key={t.id}
                className={
                  "cursor-pointer rounded-lg border p-4 " +
                  (letterType === t.id
                    ? "border-[#0E9488] bg-teal-50 ring-1 ring-[#0E9488]"
                    : "border-slate-300 bg-white")
                }
              >
                <input
                  type="radio"
                  name="letterType"
                  value={t.id}
                  checked={letterType === t.id}
                  onChange={() => handleLetterType(t.id)}
                  className="sr-only"
                />
                <span className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">{t.title}</span>
                  {t.free ? (
                    <span className="rounded-full bg-[#0E9488] px-2 py-0.5 text-xs font-bold text-white">
                      FREE
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                      £19 pack
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm text-slate-600">{t.audience}</span>
                {!t.free && (
                  <span className="mt-2 block rounded bg-amber-50 px-2 py-1 text-sm text-amber-800">
                    Included in the £19 pack — checkout is not live yet. You can still
                    preview the template with your details below. No purchase has been made.
                  </span>
                )}
                {t.free && (
                  <span className="mt-2 block text-sm font-semibold text-[#0E9488]">
                    Free — no payment needed.
                  </span>
                )}
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-4 rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
          >
            Next: who it is for →
          </button>
        </div>
      )}

      {/* Step 2 — who + condition */}
      {step === 2 && (
        <div className="mt-5">
          <h3 className="font-bold text-[#0C2D4D]">Step 2 — Who it is for</h3>
          <div className="mt-3">
            <p className="text-sm font-semibold text-slate-800">Is the letter for a child or an adult?</p>
            <div className="mt-2 flex gap-3" role="radiogroup" aria-label="Who the letter is for">
              {[
                { id: "child", label: "Child" },
                { id: "adult", label: "Adult" },
              ].map((o) => (
                <label
                  key={o.id}
                  className={
                    "cursor-pointer rounded-lg border px-4 py-2 " +
                    (forWho === o.id
                      ? "border-[#0E9488] bg-teal-50 font-semibold ring-1 ring-[#0E9488]"
                      : "border-slate-300")
                  }
                >
                  <input
                    type="radio"
                    name="forWho"
                    value={o.id}
                    checked={forWho === o.id}
                    onChange={() => setForWho(o.id)}
                    className="sr-only"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-800">Which condition is the letter about?</p>
            <p className="text-sm text-slate-600">
              Changing this changes the difficulties and adjustments you can tick in Step 3.
            </p>
            <div className="mt-2 flex flex-wrap gap-3" role="radiogroup" aria-label="Condition">
              {Object.entries(CONDITIONS).map(([key, c]) => (
                <label
                  key={key}
                  className={
                    "cursor-pointer rounded-lg border px-4 py-2 " +
                    (condition === key
                      ? "border-[#0E9488] bg-teal-50 font-semibold ring-1 ring-[#0E9488]"
                      : "border-slate-300")
                  }
                >
                  <input
                    type="radio"
                    name="condition"
                    value={key}
                    checked={condition === key}
                    onChange={() => handleCondition(key)}
                    className="sr-only"
                  />
                  {c.label}
                </label>
              ))}
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
            >
              Next: difficulties →
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — difficulties + adjustments */}
      {step === 3 && (
        <div className="mt-5">
          <h3 className="font-bold text-[#0C2D4D]">
            Step 3 — Tick what applies ({conditionData.label})
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Only the difficulties you tick will appear in the letter. Only the
            adjustments you tick will appear in the letter.
          </p>
          <fieldset className="mt-4">
            <legend className="font-semibold text-slate-800">Difficulties</legend>
            <div className="mt-2 space-y-2">
              {conditionData.difficulties.map((d) => (
                <label key={d.id} className="flex cursor-pointer items-start gap-2 rounded border border-slate-200 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={difficulties.includes(d.id)}
                    onChange={() => toggle(difficulties, setDifficulties, d.id)}
                    className="mt-1"
                  />
                  <span className="text-sm text-slate-800">{d.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="font-semibold text-slate-800">Adjustments to ask for</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {conditionData.adjustments.map((a) => (
                <label
                  key={a}
                  className={
                    "cursor-pointer rounded-full border px-3 py-1 text-sm " +
                    (adjustments.includes(a)
                      ? "border-[#0E9488] bg-teal-50 font-semibold text-[#0C2D4D]"
                      : "border-slate-300 text-slate-700")
                  }
                >
                  <input
                    type="checkbox"
                    checked={adjustments.includes(a)}
                    onChange={() => toggle(adjustments, setAdjustments, a)}
                    className="sr-only"
                  />
                  {a}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
            >
              Next: your details →
            </button>
          </div>
        </div>
      )}

      {/* Step 4 — details */}
      {step === 4 && (
        <div className="mt-5">
          <h3 className="font-bold text-[#0C2D4D]">Step 4 — Your details</h3>
          <p className="mt-1 text-sm text-slate-600">
            Only your details and examples go into the letter. The legal wording stays
            as it is.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="personName">
                {forWho === "child" ? "Child's name" : "Your name"}
              </label>
              <input
                id="personName"
                type="text"
                value={details.personName}
                onChange={(e) => setField("personName", e.target.value)}
                className={inputCls}
                placeholder={forWho === "child" ? "Child's name" : "Your name"}
              />
            </div>
            {forWho === "child" && (
              <div>
                <label className={labelCls} htmlFor="childAge">Child's age</label>
                <input
                  id="childAge"
                  type="number"
                  min="0"
                  max="18"
                  value={details.childAge}
                  onChange={(e) => setField("childAge", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. 8"
                />
              </div>
            )}
            {(letterType === "school" || letterType === "ehcp" || letterType === "followup") && (
              <div>
                <label className={labelCls} htmlFor="schoolName">School name</label>
                <input
                  id="schoolName"
                  type="text"
                  value={details.schoolName}
                  onChange={(e) => setField("schoolName", e.target.value)}
                  className={inputCls}
                  placeholder="School name"
                />
              </div>
            )}
            {(letterType === "workplace" || letterType === "followup") && (
              <div>
                <label className={labelCls} htmlFor="employerName">Employer name</label>
                <input
                  id="employerName"
                  type="text"
                  value={details.employerName}
                  onChange={(e) => setField("employerName", e.target.value)}
                  className={inputCls}
                  placeholder="Employer name"
                />
                {letterType === "followup" && (
                  <p className="mt-1 text-xs text-slate-500">
                    For a follow-up letter, fill in the school or employer your first
                    letter went to.
                  </p>
                )}
              </div>
            )}
            {letterType === "workplace" && (
              <div>
                <label className={labelCls} htmlFor="jobRole">Job role</label>
                <input
                  id="jobRole"
                  type="text"
                  value={details.jobRole}
                  onChange={(e) => setField("jobRole", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Sales Assistant"
                />
              </div>
            )}
            <div>
              <label className={labelCls} htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={details.date}
                onChange={(e) => setField("date", e.target.value)}
                className={inputCls}
              />
            </div>
            {letterType === "followup" && (
              <>
                <div>
                  <label className={labelCls} htmlFor="firstLetterDate">Date of your first letter</label>
                  <input
                    id="firstLetterDate"
                    type="date"
                    value={details.firstLetterDate}
                    onChange={(e) => setField("firstLetterDate", e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="firstReply">
                    What did their reply say? (if they replied)
                  </label>
                  <input
                    id="firstReply"
                    type="text"
                    value={details.firstReply}
                    onChange={(e) => setField("firstReply", e.target.value)}
                    className={inputCls}
                    placeholder="e.g. We are looking into this."
                  />
                </div>
              </>
            )}
            {letterType === "ehcp" && (
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="triedAtSchool">
                  What has the school already tried?
                </label>
                <textarea
                  id="triedAtSchool"
                  value={details.triedAtSchool}
                  onChange={(e) => setField("triedAtSchool", e.target.value)}
                  className={inputCls}
                  rows={3}
                  placeholder="e.g. Extra help in class, a visual timetable, small-group support."
                />
              </div>
            )}
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="extraPoint">Add your own point (optional)</label>
              <textarea
                id="extraPoint"
                value={details.extraPoint}
                onChange={(e) => setField("extraPoint", e.target.value)}
                className={inputCls}
                rows={3}
                placeholder="One short point in your own words, with an example if you can."
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="email">
                Email — for your free letter (we only use it to send the letter and the Day 0/3/7 emails; unsubscribe anytime)
              </label>
              <input
                id="email"
                type="email"
                value={details.email}
                onChange={(e) => setField("email", e.target.value)}
                className={inputCls}
                placeholder="you@example.com"
                autoComplete="email"
              />
              <p className="mt-1 text-xs text-slate-500">
                Your email and letter are not sent to us from this page — the letter is
                generated in your browser. Only use the email field when you ask us to
                send you the free letter.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={fillExample}
              className="rounded-md border border-[#0C2D4D] px-4 py-2 font-semibold text-[#0C2D4D]"
            >
              Fill with example details
            </button>
          </div>
          {status && (
            <p role="status" className="mt-3 rounded bg-teal-50 px-3 py-2 text-sm text-[#0C2D4D]">
              {status}
            </p>
          )}
        </div>
      )}

      {/* Live preview */}
      <div className="mt-8 border-t border-slate-200 pt-6">
        <h3 className="text-lg font-bold text-[#0C2D4D]">Your letter — live preview</h3>
        <p className="mt-1 text-sm text-slate-600">
          This preview updates as you tick and type. Do not edit the legal wording —
          only your details and examples.
        </p>
        {!selectedType.free && (
          <p className="mt-2 rounded bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Included in the £19 pack — checkout is not live yet. This is a preview of
            the template. No purchase has been made.
          </p>
        )}
        {letter ? (
          <>
            <p className="mt-3 text-sm font-semibold text-slate-800">{letter.title}</p>
            <div
              className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800"
              dangerouslySetInnerHTML={{ __html: letter.bodyHtml }}
            />
            {letterType === "workplace" && workplaceType && workplaceType.note && (
              <p className="mt-3 rounded bg-amber-50 px-3 py-2 text-sm text-amber-800">
                {workplaceType.note}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-[#0E9488] px-4 py-2 font-semibold text-white"
              >
                Copy
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
              >
                Download PDF
              </button>
              <button
                type="button"
                onClick={handleDownloadWord}
                className="rounded-md bg-[#0C2D4D] px-4 py-2 font-semibold text-white"
              >
                Download Word
              </button>
            </div>
            {status && step !== 4 && (
              <p role="status" className="mt-3 rounded bg-teal-50 px-3 py-2 text-sm text-[#0C2D4D]">
                {status}
              </p>
            )}
          </>
        ) : (
          <p className="mt-3 text-sm text-slate-600">
            The letter could not be built. Please go back and check your choices.
          </p>
        )}
        <p className="mt-4 text-xs text-slate-500">
          This is general information, not legal advice. A letter strengthens a
          request — it is allowed, never a requirement, and never a guarantee of
          support.
        </p>
      </div>
    </section>
  );
}
