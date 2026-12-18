// WaitSupport Approved Design v1 — one consistent inline SVG icon set.
// Stroke currentColor, strokeWidth 1.8, 24 viewBox. No emoji icons.
// Usage: <MailIcon className="h-5 w-5" /> or Icons.mail.

function baseProps(className, props) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    className,
    ...props,
  };
}

export function MailIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function SchoolIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M3 21h18" />
      <path d="M5 21V10.5L12 5l7 5.5V21" />
      <path d="M10 21v-5.5h4V21" />
      <path d="M12 10h.01" />
    </svg>
  );
}

export function BriefcaseIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13.5h18" />
      <path d="M10 13.5v2h4v-2" />
    </svg>
  );
}

export function FileIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  );
}

export function FollowupIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

export const RefreshIcon = FollowupIcon;

export function DiaryIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2Z" />
      <path d="M12 6v14" />
    </svg>
  );
}

export function UsersIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M16 5.2a3.5 3.5 0 0 1 0 6.6" />
      <path d="M18.5 14.8c1.7.8 2.5 2.4 2.5 5.2" />
    </svg>
  );
}

export function ChecklistIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="m3 6 1.5 1.5L7 5" />
      <path d="M11 6h10" />
      <path d="m3 12 1.5 1.5L7 11" />
      <path d="M11 12h10" />
      <path d="m3 18 1.5 1.5L7 17" />
      <path d="M11 18h10" />
    </svg>
  );
}

export function DownloadIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export function CopyIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function LockIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <path d="M12 15.5h.01" />
    </svg>
  );
}

export function CheckIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </svg>
  );
}

export const ArrowIcon = ArrowRightIcon;

export function CalendarIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3 10h18" />
    </svg>
  );
}

export function ClockIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function HeartIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function ScaleIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M12 4v16" />
      <path d="M8 20h8" />
      <path d="M5 6h14" />
      <path d="M5 6 2.2 12h5.6L5 6Z" />
      <path d="M2.2 12a2.9 2.9 0 0 0 5.6 0" />
      <path d="M19 6l-2.8 6h5.6L19 6Z" />
      <path d="M16.2 12a2.9 2.9 0 0 0 5.6 0" />
      <path d="M12 4h.01" />
    </svg>
  );
}

export function SparkleIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M11 3.5 12.7 8.3 17.5 10l-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7L11 3.5Z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </svg>
  );
}

export function MenuIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-6 w-6", ...props }) {
  return (
    <svg {...baseProps(className, props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// Envelope + check logo mark (Approved Design v1 — not a book, W or shield).
export function LogoMark({ className = "h-11 w-11", ...props }) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label="WaitSupport"
      className={className}
      {...props}
    >
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="12"
        fill="#0C2D4D"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="9" y="14" width="27" height="19" rx="3" />
        <path d="m10 16.5 12.5 9.5L35 16.5" />
      </g>
      <circle cx="36" cy="35" r="8.5" fill="#0E9488" stroke="#FFFFFF" strokeWidth="2" />
      <path
        d="m32.3 35.2 2.6 2.6 4.8-5.3"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const Icons = {
  mail: MailIcon,
  school: SchoolIcon,
  briefcase: BriefcaseIcon,
  file: FileIcon,
  followup: FollowupIcon,
  refresh: RefreshIcon,
  diary: DiaryIcon,
  users: UsersIcon,
  checklist: ChecklistIcon,
  download: DownloadIcon,
  copy: CopyIcon,
  lock: LockIcon,
  check: CheckIcon,
  arrow: ArrowRightIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  heart: HeartIcon,
  scale: ScaleIcon,
  sparkle: SparkleIcon,
  menu: MenuIcon,
  close: CloseIcon,
  chevronDown: ChevronDownIcon,
  logo: LogoMark,
};

export default Icons;
