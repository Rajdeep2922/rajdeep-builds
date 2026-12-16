export function MonogramMark({ className = '' }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="26.5" height="26.5" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M8.5 19.5V8.5H13.4C15.1 8.5 16.1 9.45 16.1 11.05C16.1 12.65 15.1 13.6 13.4 13.6H8.5M12.9 13.6L16.3 19.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="square"
      />
      <circle cx="19.8" cy="18.6" r="1.45" fill="#C48341" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.25 8.75L8.75 3.25M8.75 3.25H4.25M8.75 3.25V7.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function MenuToggleIcon({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M5 5L15 15M15 5L5 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      ) : (
        <>
          <path d="M2.5 6.5H17.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.5 13.5H17.5" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

export function PauseGlyphIcon({ paused }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      {paused ? (
        <path d="M2.5 1.8L8.2 5L2.5 8.2V1.8Z" fill="currentColor" />
      ) : (
        <>
          <rect x="2.2" y="1.8" width="1.9" height="6.4" fill="currentColor" />
          <rect x="5.9" y="1.8" width="1.9" height="6.4" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function ReplayIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.1 5.5A3.9 3.9 0 1 1 3.1 8.6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      <path
        d="M1.6 3.1V5.7H4.2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
