import React from "react";

interface SkillIconProps {
  name: string;
}

/**
 * Crisp inline SVG brand/technology icons for the Skills grid.
 */
export function SkillIcon({ name }: SkillIconProps) {
  const baseClass = "h-5 w-5 shrink-0";

  switch (name) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={`${baseClass} text-[#61DAFB]`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3.5" fill="#F7DF1E" />
          <path d="M10.5 16.8c0 1.2-.7 1.8-1.8 1.8-.8 0-1.3-.4-1.6-1l1.1-.7c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.2h1.3v4.3zm2.3.1c.3.6.8 1 1.7 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.8-1.3-1.2l-.5-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.5-.6-1-.6s-.8.3-.8.6c0 .5.3.7 1.1 1l.5.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.6 2.2-1.5 0-2.4-.7-2.9-1.6l1-.6z" fill="#09090B" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={`${baseClass} text-[#38BDF8]`} fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.45L18.35 4.5H12z" fill="#EF652A" />
          <path d="M7.5 8h9l-.2 2h-6.6l.2 2h6.2l-.55 5.5L12 18.6l-3.55-1.1-.25-2.5h2l.1 1.15 1.7.45 1.7-.45.2-2.15H7.9L7.5 8z" fill="#FFF" />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
          <path d="M8.5 7.5h4.2c1.6 0 2.7.8 2.7 2.2 0 .9-.5 1.7-1.3 2 .9.3 1.6 1.1 1.6 2.2 0 1.6-1.2 2.6-3.1 2.6H8.5v-9zm1.8 3.7h2.1c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1h-2.1v2.2zm0 3.8h2.3c.9 0 1.4-.4 1.4-1.2 0-.8-.5-1.2-1.4-1.2h-2.3V15z" fill="#FFF" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 12h9v4a4.5 4.5 0 0 1-9 0v-4z" className="text-[#EA2D2E]" />
          <path d="M15 13h1.5a2 2 0 0 1 0 4H15" className="text-[#EA2D2E]" />
          <path d="M8.5 8.5c0-1.2 1.5-1.8 1.5-3M12 8.5c0-1.2 1.5-1.8 1.5-3" className="text-[#5382A1]" />
          <path d="M4.5 20.5h12" className="text-[#5382A1]" />
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M12 2l8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2z" fill="#6DB33F" />
          <path d="M15.8 8.2c-2.6.2-5.4 1.9-6.6 4.5-.6 1.3-.6 2.5-.1 3.4l.7-.5c-.4-.7-.4-1.6.1-2.5.9-1.8 3-3.1 5-3.4-.8 1.9-2.2 3.3-4.1 3.9l.5.9c2.5-.8 4.4-2.8 5-5.6l-.5-.7z" fill="#FFF" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={`${baseClass} text-[#00758F]`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M12 2.5c2.8 3.2 4.5 6.4 4.5 9.7 0 3.1-1.6 5.8-4 7.3V21.5h-1v-2c-2.4-1.5-4-4.2-4-7.3 0-3.3 1.7-6.5 4.5-9.7z" fill="#47A248" />
          <path d="M12 2.5v17c2.4-1.5 4-4.2 4-7.3 0-3.3-1.7-6.5-4-9.7z" fill="#59B85B" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M21.2 11.1L12.9 2.8a1.3 1.3 0 0 0-1.8 0L9.4 4.5l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.5 5.4l-5.7 5.7a1.3 1.3 0 0 0 0 1.8l8.3 8.3a1.3 1.3 0 0 0 1.8 0l8.3-8.3a1.3 1.3 0 0 0 0-1.8z" fill="#F05032" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={`${baseClass} text-[var(--text)]`} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case "gcloud":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M16.5 18H7.2a4.2 4.2 0 0 1-.4-8.38A5.5 5.5 0 0 1 17.3 8.5a4.5 4.5 0 0 1-.8 9.5z" fill="#4285F4" />
          <path d="M12 6.5a5.5 5.5 0 0 1 5.3 2 4.5 4.5 0 0 1 3.7 4.4c0 .3-.03.6-.08.9A4.5 4.5 0 0 0 16.5 18H12V6.5z" fill="#34A853" fillOpacity="0.85" />
          <circle cx="9" cy="13.5" r="2.2" fill="#FBBC05" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.5H7.5S5 6.3 5 9.8c0 3.5 2.2 3.4 2.2 3.4h1.3v-1.6s-.1-2.2 2.1-2.2h3.6s2 0 2-1.9V4.9S16.5 3 11.9 3zm-1.6 1.2a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z" fill="#3776AB" />
          <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.5h4.5s2.5.3 2.5-3.2c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.6s.1 2.2-2.1 2.2H9.8s-2 0-2 1.9v2.6S7.5 21 12.1 21zm1.6-1.2a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z" fill="#FFD43B" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="5.8" fill="#777BB4" />
          <path d="M6.4 14.3l.9-4.6h2c1.1 0 1.7.5 1.5 1.5-.2 1.1-1 1.7-2.1 1.7h-.9l-.3 1.4H6.4zm1.5-2.3h.7c.5 0 .9-.2 1-.8.1-.5-.2-.7-.7-.7h-.7l-.3 1.5zm3.3 2.3l.9-4.6h1.1l-.3 1.3h1c1 0 1.4.5 1.2 1.4l-.4 1.9h-1.1l.4-1.7c.1-.4 0-.6-.5-.6h-.8l-.4 2.3h-1.1zm4.4 0l.9-4.6h2c1.1 0 1.7.5 1.5 1.5-.2 1.1-1 1.7-2.1 1.7h-.9l-.3 1.4h-1.1zm1.5-2.3h.7c.5 0 .9-.2 1-.8.1-.5-.2-.7-.7-.7h-.7l-.3 1.5z" fill="#FFF" />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 24 24" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M13.5 8.5l2.8 2.8-5.1 5.1-2.8-2.8 5.1-5.1z" fill="#FFF" />
          <path d="M14.8 7.2l2 2-1.1 1.1-2-2 1.1-1.1zM7.6 14.4l2 2-1.8.8.8-1.8z" fill="#FFF" opacity="0.9" />
        </svg>
      );
    default:
      return null;
  }
}
