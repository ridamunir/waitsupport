"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LETTER_TYPES, CONDITIONS, buildLetterBlocks, blocksToText } from "../lib/letters";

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

function Icon({ children, className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const MailIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
);
const LockIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Icon>
);
const CheckIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);
const CopyIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Icon>
);
const DownloadIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M4 21h16" />
  </Icon>
);
const EyeIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

// One editable block of the letter. The text is only committed to
// state on blur (typing is captured in a ref on every input), so
// re-renders never move the cursor while the user is typing.
function EditableText({ as = "p", text, className = "", ariaLabel, onInput, onCommit }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el && document.activeElement !== el && el.innerText !== text) {
      el.innerText = text;
    }
  }, [text]);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-multiline="true"
      aria-label={ariaLabel}
      tabIndex={0}
      className={
        "rounded px-1 -mx-1 transition hover:bg-teal-50 focus:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-[#0E9488] " +
        className
      }
      onInput={(e) => onInput(e.currentTarget.innerText)}
      onBlur={(e) => onCommit(e.currentTarget.innerText)}
    >
      {text}
    </Tag>
  );
}

const CARD_LABELS = {
  school: "School SENCO",
  workplace: "Workplace",
  ehcp: "EHCP",
  followup: "Follow-up",
};

const EMPTY_DETAILS = {
  personName: "",
  childAge: "",
  schoolName: "",
  employerName: "",
  jobRole: "",
  firstLetterDate: "",
  firstReply: "",
  triedAtSchool: "",
  extraPoint: "",
};

export default function LetterGenerator({ initialLetter = "school" }) {
  const validInitial = LETTER_TYPES.some((t) => t.id === initialLetter)
    ? initialLetter
    : "school";

  const [letterType, setLetterType] = useState(validInitial);
  const [forWho, setForWho] = useState(validInitial === "workplace" ? "adult" : "child");
  const [condition, setCondition] = useState("autism");
  const [difficulties, setDifficulties] = useState([]);
  const [adjustments, setAdjustments] = useState([]);
  const [details, setDetails] = useState({ ...EMPTY_DETAILS, date: todayISO() });
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [previewUpdated, setPreviewUpdated] = useState(false);
  // Manual edits to preview blocks, keyed "letterType:blockId".
  // edits (state) drives rendering; editsRef is updated on every
  // keystroke so exports always use the exact edited text.
  const [edits, setEdits] = useState({});
  const editsRef = useRef({});
  const [editStarted, setEditStarted] = useState(false);

  const previewRef = useRef(null);
  const stepsRef = useRef(null);
  const emailRef = useRef(null);

  const selectedType = LETTER_TYPES.find((t) => t.id === letterType) || LETTER_TYPES[0];
  const conditionData = CONDITIONS[condition] || CONDITIONS.autism;
  const isFree = selectedType.free;
  const exportUnlocked =
    isFree && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && consent;

  const generated = useMemo(() => {
    try {
      return buildLetterBlocks({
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

  // Generated blocks with committed manual edits laid over them.
  // Edited blocks keep the user's text when ticks/details change;
  // new generated blocks appear around them.
  const displayBlocks = useMemo(() => {
    if (!generated) return [];
    return generated.blocks.map((block) => {
      const edited = edits[letterType + ":" + block.id];
      if (edited === undefined || block.locked) return block;
      return block.kind === "list"
        ? { ...block, items: edited }
        : { ...block, text: edited };
    });
  }, [generated, edits, letterType]);

  // Paid letters are preview-locked: only the opening and the legal
  // wording are rendered. The rest of the body is not in the page.
  const visibleBlocks = isFree
    ? displayBlocks
    : displayBlocks.filter((b) =>
        ["header", "greeting", "subject", "intro", "legal"].includes(b.id)
      );

  const hasEdits =
    editStarted ||
    Object.keys(edits).some((key) => key.startsWith(letterType + ":"));

  function markUpdated() {
    setPreviewUpdated(true);
  }

  function setField(name, value) {
    setDetails((prev) => ({ ...prev, [name]: value }));
    markUpdated();
  }

  function handleLetterType(id) {
    setLetterType(id);
    if (id === "workplace") setForWho("adult");
    if (id === "school" || id === "ehcp") setForWho("child");
    setEditStarted(false);
    // Clear any stale status (e.g. a paid-lock message) immediately,
    // and keep the URL in sync with the chosen letter.
    setStatus("");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("letter", id);
      window.history.replaceState(null, "", url.toString());
    }
    markUpdated();
  }

  function handleCondition(key) {
    if (key === condition) return;
    // Changing the condition changes the tick lists, so clear ticks.
    setCondition(key);
    setDifficulties([]);
    setAdjustments([]);
    setStatus("Condition changed — difficulties and adjustments cleared, please tick again.");
    markUpdated();
  }

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    markUpdated();
  }

  function captureEdit(blockId, value) {
    editsRef.current[letterType + ":" + blockId] = value;
    setEditStarted(true);
  }

  function commitEdit(blockId, value) {
    captureEdit(blockId, value);
    setEdits((prev) => ({ ...prev, [letterType + ":" + blockId]: value }));
  }

  function resetEdits() {
    const prefix = letterType + ":";
    Object.keys(editsRef.current)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => delete editsRef.current[key]);
    setEdits((prev) =>
      Object.fromEntries(Object.entries(prev).filter(([key]) => !key.startsWith(prefix)))
    );
    setEditStarted(false);
    setStatus("Your edits to this letter have been reset to the generated text.");
  }

  function fillExample() {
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
      triedAtSchool: "Extra help in class\nA visual timetable",
      extraPoint:
        forWho === "child"
          ? "For example, Alex finds the lunch hall very noisy and needs a quiet place to eat."
          : "For example, the open-plan office gets very noisy after lunch, and a quieter desk would help me finish my work.",
    }));
    setDifficulties(conditionData.difficulties.slice(0, 2).map((d) => d.id));
    setAdjustments(conditionData.adjustments.slice(0, 2));
    // The example never fills a fake email or consent.
    setStatus("Example details filled in — change anything to match your own situation.");
    markUpdated();
  }

  function clearAll() {
    setDetails({ ...EMPTY_DETAILS, date: todayISO() });
    setDifficulties([]);
    setAdjustments([]);
    setEmail("");
    setConsent(false);
    editsRef.current = {};
    setEdits({});
    setEditStarted(false);
    setStatus("Cleared. Start again by ticking what applies.");
    markUpdated();
  }

  function scrollToPreview() {
    setPreviewUpdated(false);
    if (previewRef.current) {
      previewRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function scrollToSteps() {
    if (stepsRef.current) {
      stepsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // The exact text to export: generated blocks with every manual
  // edit (including un-blurred keystrokes) laid over them.
  function editedLetterText() {
    if (!generated) return "";
    const merged = generated.blocks.map((block) => {
      const edited = editsRef.current[letterType + ":" + block.id];
      if (edited === undefined || block.locked) return block;
      return block.kind === "list"
        ? { ...block, items: edited }
        : { ...block, text: edited };
    });
    return blocksToText(merged);
  }

  function guardExport() {
    if (!generated) {
      setStatus("The letter could not be built. Please check your choices.");
      return false;
    }
    if (!isFree) {
      setStatus(
        "This letter is in the £19 pack and checkout is not live yet, so it cannot be copied or downloaded from the preview. No purchase has been made."
      );
      return false;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid || !consent) {
      setStatus(
        !emailValid
          ? "Please enter your email address to unlock copy, PDF and Word for your free letter."
          : "Please tick the consent box to unlock copy, PDF and Word for your free letter."
      );
      if (emailRef.current) emailRef.current.focus();
      return false;
    }
    return true;
  }

  async function handleCopy() {
    if (!guardExport()) return;
    const text = editedLetterText();
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Letter copied to your clipboard.");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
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
    if (!guardExport()) return;
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      doc.setFontSize(11);
      const lines = doc.splitTextToSize(editedLetterText(), 170);
      let y = 20;
      lines.forEach((line) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, 15, y);
        y += 6;
      });
      doc.save(letterType + "-letter.pdf");
      setStatus("PDF downloaded.");
    } catch (e) {
      setStatus("The PDF download did not work in this browser. Please use Copy, then paste into a document.");
    }
  }

  async function handleDownloadWord() {
    if (!guardExport()) return;
    const text = editedLetterText();
    try {
      const { Document, Packer, Paragraph, TextRun } = await import("docx");
      const paras = text
        .split("\n")
        .map((line) => new Paragraph({ children: [new TextRun(line.trim() === "" ? " " : line)] }));
      const doc = new Document({ sections: [{ children: paras }] });
      const blob = await Packer.toBlob(doc);
      downloadBlob(blob, letterType + "-letter.docx");
      setStatus("Word document downloaded.");
    } catch (e) {
      const blob = new Blob(["\ufeff" + text], { type: "application/msword" });
      downloadBlob(blob, letterType + "-letter.doc");
      setStatus("Word download fell back to a .doc file — it will open in Word.");
    }
  }

  function renderBlock(block) {
    if (block.kind === "legal") {
      return (
        <div
          key={block.id}
          className="rounded-xl border-l-4 border-[#0E9488] bg-slate-100 p-3"
        >
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
            <LockIcon className="h-3.5 w-3.5" />
            Fixed legal wording — locked
          </p>
          <p contentEditable={false} className="font-medium text-slate-800">
            {block.text}
          </p>
        </div>
      );
    }
    if (block.kind === "list") {
      const items = block.items || [];
      return (
        <ul key={block.id} className="list-disc space-y-1 pl-5">
          {items.map((item, i) => (
            <EditableText
              key={block.id + "-" + i}
              as="li"
              text={item}
              ariaLabel={"Edit list item " + (i + 1)}
              onInput={(value) => {
                const next = items.slice();
                next[i] = value;
                captureEdit(block.id, next);
              }}
              onCommit={(value) => {
                const next = items.slice();
                next[i] = value;
                commitEdit(block.id, next);
              }}
            />
          ))}
        </ul>
      );
    }
    const extra =
      block.kind === "subject"
        ? "font-bold text-[#0C2D4D]"
        : block.kind === "header" || block.kind === "signoff"
          ? "whitespace-pre-line"
          : block.kind === "note"
            ? "italic text-slate-600"
            : "";
    return (
      <EditableText
        key={block.id}
        text={block.text}
        className={extra}
        ariaLabel={"Edit this part of the letter"}
        onInput={(value) => captureEdit(block.id, value)}
        onCommit={(value) => commitEdit(block.id, value)}
      />
    );
  }

  const segmentedLabel = (selected) =>
    "cursor-pointer rounded-full px-4 py-2 text-sm transition focus-within:ring-2 focus-within:ring-[#0E9488] focus-within:ring-offset-1 " +
    (selected
      ? "bg-[#0C2D4D] font-semibold text-white shadow"
      : "text-slate-700 hover:text-[#0C2D4D]");

  const tickLabel = (selected) =>
    "flex cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-sm transition focus-within:ring-2 focus-within:ring-[#0E9488] focus-within:ring-offset-1 " +
    (selected
      ? "border-[#0E9488] bg-teal-50 font-medium text-[#0C2D4D]"
      : "border-slate-200 bg-white text-slate-800 hover:border-teal-300");

  return (
    <section aria-label="Support letter generator" className="ws-section">
      <p className="ws-eyebrow">Letter generator</p>
      <h2 className="ws-h2">Build your letter</h2>
      <p className="ws-lead">
        Tick what applies, add your details, and edit the letter in the live
        preview. Your letter is made in your browser — nothing you type is sent
        or stored from this page.
      </p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_30rem]">
        {/* ---------- Steps column ---------- */}
        <div ref={stepsRef} className="scroll-mt-24 space-y-6">
          {/* Step 1 — letter type */}
          <div className="ws-card p-5 sm:p-6">
            <p className="ws-eyebrow">Step 1</p>
            <h3 className="ws-h2">Choose your letter</h3>
            <div
              className="mt-4 grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Letter type"
            >
              {LETTER_TYPES.map((t) => (
                <label
                  key={t.id}
                  className={
                    "cursor-pointer rounded-2xl border-2 p-4 transition focus-within:ring-2 focus-within:ring-[#0E9488] focus-within:ring-offset-1 " +
                    (letterType === t.id
                      ? "border-[#0E9488] bg-teal-50"
                      : "border-slate-200 bg-white hover:border-teal-300")
                  }
                >
                  <input
                    type="radio"
                    name="ws-letterType"
                    value={t.id}
                    checked={letterType === t.id}
                    onChange={() => handleLetterType(t.id)}
                    className="sr-only"
                  />
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#0E9488]">
                      {CARD_LABELS[t.id] || t.title}
                    </span>
                    {t.free ? (
                      <span className="ws-badge ws-badge-free">FREE</span>
                    ) : (
                      <span className="ws-badge ws-badge-pack">£19 PACK</span>
                    )}
                  </span>
                  <span className="mt-1 block font-bold text-[#0C2D4D]">{t.title}</span>
                  <span className="mt-1 block text-sm text-slate-600">{t.audience}</span>
                  <span className="mt-2 block text-sm font-medium text-slate-700">
                    {t.free
                      ? "Free for your email — copy, PDF and Word unlock below."
                      : "Preview here — the full letter is in the £19 pack. Checkout is not live yet."}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Step 2 — who + condition */}
          <div className="ws-card p-5 sm:p-6">
            <p className="ws-eyebrow">Step 2</p>
            <h3 className="ws-h2">Who is it for?</h3>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Is the letter for a child or an adult?
            </p>
            <div
              className="mt-2 inline-flex rounded-full bg-slate-100 p-1"
              role="radiogroup"
              aria-label="Who the letter is for"
            >
              {[
                { id: "child", label: "Child" },
                { id: "adult", label: "Adult" },
              ].map((o) => (
                <label key={o.id} className={segmentedLabel(forWho === o.id)}>
                  <input
                    type="radio"
                    name="ws-forWho"
                    value={o.id}
                    checked={forWho === o.id}
                    onChange={() => {
                      setForWho(o.id);
                      markUpdated();
                    }}
                    className="sr-only"
                  />
                  {o.label}
                </label>
              ))}
            </div>

            <p className="mt-5 text-sm font-semibold text-slate-800">
              Which condition is the letter about?
            </p>
            <p className="text-sm text-slate-600">
              Changing this clears your ticks in Step 3, because the lists change.
            </p>
            <div
              className="mt-2 inline-flex flex-wrap rounded-full bg-slate-100 p-1"
              role="radiogroup"
              aria-label="Condition"
            >
              {Object.entries(CONDITIONS).map(([key, c]) => (
                <label key={key} className={segmentedLabel(condition === key)}>
                  <input
                    type="radio"
                    name="ws-condition"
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

          {/* Step 3 — difficulties + adjustments */}
          <div className="ws-card p-5 sm:p-6">
            <p className="ws-eyebrow">Step 3</p>
            <h3 className="ws-h2">Tick difficulties and adjustments</h3>
            <p className="mt-2 text-sm text-slate-600">
              Only what you tick appears in the letter. Nothing is added for you.
            </p>

            <fieldset className="mt-4">
              <legend className="font-semibold text-[#0C2D4D]">
                Difficulties ({conditionData.label})
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {conditionData.difficulties.map((d) => (
                  <label key={d.id} className={tickLabel(difficulties.includes(d.id))}>
                    <input
                      type="checkbox"
                      checked={difficulties.includes(d.id)}
                      onChange={() => toggle(difficulties, setDifficulties, d.id)}
                      className="ws-checkbox shrink-0"
                    />
                    <span>{d.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="font-semibold text-[#0C2D4D]">
                {letterType === "ehcp"
                  ? "Support that would help"
                  : "Adjustments to ask for"}
              </legend>
              {letterType === "ehcp" && (
                <p className="mt-1 text-sm text-slate-600">
                  This letter goes to the Local Authority SEND Team, not the school.
                </p>
              )}
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {conditionData.adjustments.map((a) => (
                  <label key={a} className={tickLabel(adjustments.includes(a))}>
                    <input
                      type="checkbox"
                      checked={adjustments.includes(a)}
                      onChange={() => toggle(adjustments, setAdjustments, a)}
                      className="ws-checkbox shrink-0"
                    />
                    <span>{a}</span>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-slate-600" aria-live="polite">
                {difficulties.length}{" "}
                {difficulties.length === 1 ? "difficulty" : "difficulties"} and{" "}
                {adjustments.length}{" "}
                {adjustments.length === 1 ? "adjustment" : "adjustments"} ticked.
              </p>
            </fieldset>
          </div>

          {/* Step 4 — details */}
          <div className="ws-card p-5 sm:p-6">
            <p className="ws-eyebrow">Step 4</p>
            <h3 className="ws-h2">Your details</h3>
            <p className="mt-2 text-sm text-slate-600">
              Leave anything blank and it stays as a [placeholder] you can edit in
              the preview.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="ws-label" htmlFor="ws-personName">
                  {forWho === "child" ? "Child's name" : "Your name"}
                </label>
                <input
                  id="ws-personName"
                  type="text"
                  value={details.personName}
                  onChange={(e) => setField("personName", e.target.value)}
                  className="ws-input"
                  placeholder={forWho === "child" ? "Child's name" : "Your name"}
                  autoComplete="name"
                />
              </div>
              {forWho === "child" && (
                <div>
                  <label className="ws-label" htmlFor="ws-childAge">
                    Child's age
                  </label>
                  <input
                    id="ws-childAge"
                    type="number"
                    min="0"
                    max="18"
                    value={details.childAge}
                    onChange={(e) => setField("childAge", e.target.value)}
                    className="ws-input"
                    placeholder="e.g. 8"
                  />
                </div>
              )}
              {(letterType === "school" ||
                letterType === "ehcp" ||
                letterType === "followup") && (
                <div>
                  <label className="ws-label" htmlFor="ws-schoolName">
                    School name
                  </label>
                  <input
                    id="ws-schoolName"
                    type="text"
                    value={details.schoolName}
                    onChange={(e) => setField("schoolName", e.target.value)}
                    className="ws-input"
                    placeholder="School name"
                  />
                </div>
              )}
              {(letterType === "workplace" || letterType === "followup") && (
                <div>
                  <label className="ws-label" htmlFor="ws-employerName">
                    Employer name
                  </label>
                  <input
                    id="ws-employerName"
                    type="text"
                    value={details.employerName}
                    onChange={(e) => setField("employerName", e.target.value)}
                    className="ws-input"
                    placeholder="Employer name"
                  />
                  {letterType === "followup" && (
                    <p className="mt-1 text-xs text-slate-500">
                      For a follow-up, fill in the school or employer your first
                      letter went to.
                    </p>
                  )}
                </div>
              )}
              {letterType === "workplace" && (
                <div>
                  <label className="ws-label" htmlFor="ws-jobRole">
                    Job role
                  </label>
                  <input
                    id="ws-jobRole"
                    type="text"
                    value={details.jobRole}
                    onChange={(e) => setField("jobRole", e.target.value)}
                    className="ws-input"
                    placeholder="e.g. Sales Assistant"
                  />
                </div>
              )}
              <div>
                <label className="ws-label" htmlFor="ws-date">
                  Date
                </label>
                <input
                  id="ws-date"
                  type="date"
                  value={details.date}
                  onChange={(e) => setField("date", e.target.value)}
                  className="ws-input"
                />
              </div>
              {letterType === "followup" && (
                <>
                  <div>
                    <label className="ws-label" htmlFor="ws-firstLetterDate">
                      Date of your first letter
                    </label>
                    <input
                      id="ws-firstLetterDate"
                      type="date"
                      value={details.firstLetterDate}
                      onChange={(e) => setField("firstLetterDate", e.target.value)}
                      className="ws-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="ws-label" htmlFor="ws-firstReply">
                      What did their reply say? (leave blank if no reply)
                    </label>
                    <input
                      id="ws-firstReply"
                      type="text"
                      value={details.firstReply}
                      onChange={(e) => setField("firstReply", e.target.value)}
                      className="ws-input"
                      placeholder="e.g. We are looking into this."
                    />
                  </div>
                </>
              )}
              {letterType === "ehcp" && (
                <div className="sm:col-span-2">
                  <label className="ws-label" htmlFor="ws-triedAtSchool">
                    What has the school already tried? (one per line)
                  </label>
                  <textarea
                    id="ws-triedAtSchool"
                    value={details.triedAtSchool}
                    onChange={(e) => setField("triedAtSchool", e.target.value)}
                    className="ws-input"
                    rows={3}
                    placeholder="In your own words — only what you write here goes in the letter."
                  />
                </div>
              )}
              <div className="sm:col-span-2">
                <label className="ws-label" htmlFor="ws-extraPoint">
                  Add your own point (optional)
                </label>
                <textarea
                  id="ws-extraPoint"
                  value={details.extraPoint}
                  onChange={(e) => setField("extraPoint", e.target.value)}
                  className="ws-input"
                  rows={3}
                  placeholder="One short point in your own words, with an example if you can."
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={fillExample} className="ws-btn ws-btn-ghost">
                Fill with example
              </button>
              <button type="button" onClick={clearAll} className="ws-btn ws-btn-ghost">
                Clear / reset
              </button>
            </div>
          </div>
        </div>

        {/* ---------- Live preview column ---------- */}
        <aside
          ref={previewRef}
          aria-label="Live letter preview"
          className="scroll-mt-24 lg:sticky lg:top-24"
        >
          <div className="ws-card flex flex-col p-5 sm:p-6 lg:max-h-[calc(100vh-7.5rem)]">
            <div className="flex shrink-0 items-start justify-between gap-3">
              <div>
                <p className="ws-eyebrow">Live preview</p>
                <h3 className="text-lg font-bold text-[#0C2D4D]">
                  {generated ? generated.title : selectedType.title}
                </h3>
              </div>
              {isFree ? (
                <span className="ws-badge ws-badge-free">FREE</span>
              ) : (
                <span className="ws-badge ws-badge-pack">£19 PACK</span>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToSteps}
              className="ws-btn ws-btn-ghost mt-3 lg:hidden"
            >
              Back to steps
            </button>

            <p className="mt-3 text-sm text-slate-600">
              Tap any paragraph to edit it in your own words. The legal wording is
              locked and cannot be edited.
            </p>
            {hasEdits && (
              <div className="ws-notice mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-sm">
                  <CheckIcon className="h-4 w-4 shrink-0" />
                  Your edits are kept when you tick or type.
                </span>
                <button
                  type="button"
                  onClick={resetEdits}
                  className="text-sm font-semibold text-[#0C2D4D] underline focus:outline-none focus:ring-2 focus:ring-[#0E9488]"
                >
                  Reset edits
                </button>
              </div>
            )}

            {generated ? (
              <div className="mt-4 space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-[15px] leading-relaxed text-slate-800 shadow-sm lg:min-h-0 lg:flex-1">
                {visibleBlocks.map(renderBlock)}

                {!isFree && (
                  <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 p-5 text-center">
                    <LockIcon className="mx-auto h-8 w-8 text-amber-600" />
                    <p className="mt-2 font-bold text-[#0C2D4D]">
                      The rest of this letter is in the £19 pack
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      You have ticked {difficulties.length}{" "}
                      {difficulties.length === 1 ? "difficulty" : "difficulties"} and{" "}
                      {adjustments.length}{" "}
                      {adjustments.length === 1 ? "adjustment" : "adjustments"} — those
                      paragraphs, the closing and the sign-off are in the full letter.
                    </p>
                    <p className="mt-2 text-sm font-medium text-amber-800">
                      Checkout is not live yet. No purchase has been made, and this
                      preview cannot be copied or downloaded.
                    </p>
                    {letterType === "workplace" && selectedType.note && (
                      <p className="mt-3 text-left text-sm text-slate-700">
                        {selectedType.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">
                The letter could not be built. Please check your choices.
              </p>
            )}

            {isFree && (
              <div className="mt-5 shrink-0 rounded-2xl border border-teal-200 bg-teal-50 p-4">
                <p className="flex items-center gap-2 font-bold text-[#0C2D4D]">
                  <MailIcon className="h-5 w-5 text-[#0E9488]" />
                  Get your free letter
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  Enter your email and tick consent to unlock Copy, PDF and Word.
                  We would send your letter on Day 0, a check-in on Day 3, and a
                  follow-up help email on Day 7. Unsubscribe anytime.
                </p>
                <div className="mt-3">
                  <label className="ws-label" htmlFor="ws-email">
                    Email address
                  </label>
                  <input
                    id="ws-email"
                    ref={emailRef}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="ws-input"
                    placeholder="Your email address"
                    autoComplete="email"
                  />
                </div>
                <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-slate-800">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="ws-checkbox mt-0.5 shrink-0"
                  />
                  <span>
                    I agree to receive my free letter and the Day 0, Day 3 and Day 7
                    emails. I can unsubscribe anytime.
                  </span>
                </label>
                <p className="mt-3 text-xs text-slate-600">
                  Email delivery is not connected yet — nothing is sent or stored
                  from this page; your letter is made in your browser.
                </p>
              </div>
            )}

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { label: "Copy", onClick: handleCopy, icon: CopyIcon, primary: true },
                { label: "PDF", onClick: handleDownloadPdf, icon: DownloadIcon },
                { label: "Word", onClick: handleDownloadWord, icon: DownloadIcon },
              ].map((btn) => {
                const BtnIcon = btn.icon;
                const locked = !exportUnlocked;
                return (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.onClick}
                    aria-disabled={locked}
                    title={
                      !isFree
                        ? "In the £19 pack — checkout is not live yet"
                        : locked
                          ? "Enter your email and tick consent to unlock"
                          : undefined
                    }
                    className={
                      "ws-btn inline-flex items-center justify-center gap-1.5 px-3 " +
                      (locked
                        ? "cursor-not-allowed border border-slate-300 bg-slate-100 text-slate-500 shadow-none hover:bg-slate-100"
                        : btn.primary
                          ? "ws-btn-primary"
                          : "ws-btn-navy")
                    }
                  >
                    {locked ? (
                      <LockIcon className="h-4 w-4 shrink-0" />
                    ) : (
                      <BtnIcon className="h-4 w-4 shrink-0" />
                    )}
                    {btn.label}
                  </button>
                );
              })}
            </div>
            {!exportUnlocked && (
              <p className="mt-2 text-center text-xs font-medium text-slate-500">
                {isFree
                  ? "Locked until you enter your email and tick consent above."
                  : "Locked — this letter is in the £19 pack and checkout is not live yet."}
              </p>
            )}

            <div aria-live="polite" role="status">
              {status && (
                <p className="ws-notice mt-3 text-sm">{status}</p>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              This is general information, not legal advice. Sending a letter like
              this is allowed — it is never legally required, and it never
              guarantees support or an outcome.
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile sticky preview bar */}
      <div className="h-20 lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(12,45,77,0.12)] backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={scrollToPreview}
          className="flex w-full items-center justify-between gap-3 rounded-full bg-[#0C2D4D] px-5 py-3 text-left text-white focus:outline-none focus:ring-2 focus:ring-[#0E9488] focus:ring-offset-2"
          aria-label="Live preview — view or edit your letter"
        >
          <span className="min-w-0">
            <span className="block text-sm font-bold">Live preview</span>
            <span className="block truncate text-xs text-teal-100">
              {previewUpdated ? "Preview updated" : selectedType.title}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2 text-sm font-semibold">
            {previewUpdated && (
              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-[#0C2D4D]">
                Updated
              </span>
            )}
            <EyeIcon className="h-5 w-5" />
            View / edit letter
          </span>
        </button>
      </div>
    </section>
  );
}
