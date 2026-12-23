import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 11h6m-6 4h6m-6 3h3"/></>,
  folder: <><path d="M3 7h7l2 2h9v11H3zM3 7V4h7l2 3"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8m-8 4h5"/></>,
  route: <><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a3 3 0 0 1 0 6H8a4 4 0 0 0 0 8h9"/></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-4-5"/></>,
  wallet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-5 5h2m-11 2h4"/></>,
};

const serviceIcons: Record<string, string> = {
  "fnol-intake-support": "clipboard",
  "claims-document-coordination": "folder",
  "policyholder-status-support": "message",
  "adjuster-work-queue-support": "route",
  "subrogation-admin-support": "wallet",
  "claims-quality-support": "shield",
  "claims-correspondence-support": "mail",
  "vendor-and-expert-coordination": "users"
};

export function ServiceCapabilityIcon({ item }: { item: string }) {
  const shape = shapes[serviceIcons[item]];
  if (!shape) return null;
  return (
    <svg data-home-service-icon="" aria-hidden="true" focusable="false"
      width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      style={{ width: 24, height: 24, flex: "0 0 24px", marginTop: 1 }}>
      {shape}
    </svg>
  );
}
