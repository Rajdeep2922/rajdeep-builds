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

export function StepArrowIcon({ direction = 'right', className = '' }) {
  return (
    <svg
      className={className}
      width="13"
      height="11"
      viewBox="0 0 13 11"
      fill="none"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <path
          d="M11.5 5.5H1.75M1.75 5.5L5.5 1.75M1.75 5.5L5.5 9.25"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      ) : (
        <path
          d="M1.5 5.5H11.25M11.25 5.5L7.5 1.75M11.25 5.5L7.5 9.25"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      )}
    </svg>
  );
}
