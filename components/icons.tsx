export function StoreIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 10.5C4 9.67157 4.67157 9 5.5 9H18.5C19.3284 9 20 9.67157 20 10.5V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V10.5Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M2.8 8.2L4.5 4.4C4.79154 3.8039 5.38249 3.41421 6.04 3.41421H17.96C18.6175 3.41421 19.2085 3.8039 19.5 4.4L21.2 8.2C21.5285 8.88645 21.0298 9.7 20.2735 9.7H3.72652C2.97024 9.7 2.47152 8.88645 2.8 8.2Z"
        fill="currentColor"
      />
      <path
        d="M8 14H16"
        stroke="#06070a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L13.3473 8.65267L20 10L13.3473 11.3473L12 18L10.6527 11.3473L4 10L10.6527 8.65267L12 2Z"
        fill="currentColor"
      />
      <path
        d="M18 12L18.6923 15.3077L22 16L18.6923 16.6923L18 20L17.3077 16.6923L14 16L17.3077 15.3077L18 12Z"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  );
}

export function FilterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6H20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7 12H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10 18H14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
