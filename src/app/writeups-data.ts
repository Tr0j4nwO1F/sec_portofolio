export type WriteupCategory = "writeup" | "cheatsheet" | "walkthrough";

export type Writeup = {
  tag: string;
  title: string;
  description: string;
  href: string;
  /** Thumbnail shown on the home page card. */
  preview: string;
  /** ISO date (YYYY-MM-DD) the piece was published; used to order newest first. */
  date: string;
  category: WriteupCategory;
};

// The HTML files live in public/writeups/.
const ALL_WRITEUPS: Writeup[] = [
  {
    tag: "Sysmon",
    title: "Sysmon: Config Rules & Threat Hunting Cheat Sheet",
    description:
      "Sysmon event IDs, XML rules (RuleGroup, include/exclude, conditions), four worked examples, PowerShell Get-WinEvent hunting and reverse-shell triage.",
    href: "/writeups/sysmon-cheat-sheet.html",
    preview: "/writeups/thumbs/sysmon.svg",
    date: "2027-01-02",
    category: "cheatsheet",
  },
  {
    tag: "Elastic",
    title: "Elastic Query Languages: Cheat Sheet",
    description:
      "Quick reference for KQL, Lucene (regex, ranges, fuzzy, proximity), EQL sequences and ES|QL pipes, with ready-made security-event hunts.",
    href: "/writeups/elastic-query-languages-cheat-sheet.html",
    preview: "/writeups/thumbs/elastic-queries.svg",
    date: "2026-12-31",
    category: "cheatsheet",
  },
  {
    tag: "Regex",
    title: "Regular Expressions: Cheat Sheet & Tutorials",
    description:
      "Charsets, wildcards, quantifiers, anchors, groups and lookarounds, plus grep/sed/awk commands, ready-made security patterns and four log-hunting labs.",
    href: "/writeups/regex-cheat-sheet.html",
    preview: "/writeups/thumbs/regex.svg",
    date: "2026-12-31",
    category: "cheatsheet",
  },
  {
    tag: "WIN",
    title: "Windows Hardening: Cheat Sheet & Tutorials",
    description:
      "Harden a Windows workstation: UAC and accounts, firewall, Defender and Office, BitLocker, patching and logging, with PowerShell commands and four short labs.",
    href: "/writeups/windows-hardening-cheat-sheet.html",
    preview: "/writeups/thumbs/windows-hardening.svg",
    date: "2026-12-30",
    category: "cheatsheet",
  },
  {
    tag: "Linux",
    title: "Linux System Hardening: Cheat Sheet & Tutorials",
    description:
      "Harden Linux layer by layer: GRUB and LUKS, firewall, SSH, accounts, services, updates and auditd, with copy-paste commands and five hands-on tutorials.",
    href: "/writeups/linux-system-hardening-cheat-sheet.html",
    preview: "/writeups/thumbs/linux-hardening.svg",
    date: "2026-12-30",
    category: "cheatsheet",
  },
  {
    tag: "CVE",
    title: "Privilege Escalation: a sudo Chroot Flaw (CVE-2025-32463)",
    description:
      "A step-by-step walkthrough of a sudo chroot path-resolution flaw used to escalate from a low-priv shell to root.",
    href: "/writeups/escalation.html",
    preview: "/writeups/thumbs/sudo-chroot.svg",
    date: "2026-12-22",
    category: "writeup",
  },
  {
    tag: "DFIR",
    title: "File Investigation: reading a file without trusting its name",
    description:
      "Chaining xxd, strings, exiftool and binwalk to identify and carve a mystery file from its magic bytes.",
    href: "/writeups/File-Investigation.html",
    preview: "/writeups/thumbs/file-investigation.svg",
    date: "2026-12-18",
    category: "walkthrough",
  },
  {
    tag: "AI",
    title: "Prompt Injection: Cracking the LLMborghini Challenge",
    description:
      "Two attempts at an indirect vs. direct prompt injection against a TryHackMe AI agent — one blocked, one that broke the agent's persona and leaked its internal tools.",
    href: "/writeups/llmborghini-prompt-injection.html",
    preview: "/writeups/img/0_EkaAJnE91mevestO.png",
    date: "2026-12-27",
    category: "walkthrough",
  },
  {
    tag: "LNX",
    title: "The Linux Cheat Sheet",
    description:
      "A living reference: networking, log triage, backups, containers, firewalls, hardening, and remote access — with runnable tutorials.",
    href: "/writeups/linux-cheat-sheet.html",
    preview: "/writeups/thumbs/linux-cheat-sheet.svg",
    date: "2026-12-18",
    category: "cheatsheet",
  },
  {
    tag: "WIN",
    title: "The Windows Cheat Sheet",
    description:
      "Identifying the OS, finding and reading files, file systems, NTFS permissions, and icacls access control.",
    href: "/writeups/windows-cheat-sheet.html",
    preview: "/writeups/thumbs/windows-cheat-sheet.svg",
    date: "2026-12-23",
    category: "cheatsheet",
  },
  {
    tag: "AI",
    title: "Securing the AI Supply Chain: Cheat Sheet & Tutorials",
    description:
      "Pickle and Lambda-layer attacks, Fickling and ModelScan, SafeTensors, checksums, dependency audits and SBOMs — with five hands-on tutorials.",
    href: "/writeups/securing-ai-supply-chain-cheat-sheet.html",
    preview: "/writeups/thumbs/ai-supply-chain.svg",
    date: "2026-12-29",
    category: "cheatsheet",
  },
  {
    tag: "AI",
    title: "The AI Prompt Cheat Sheet",
    description:
      "Prompt injection and system-prompt extraction: a ready-to-use payload, why it works, variants to try, and how to defend against it.",
    href: "/writeups/ai-prompt-cheat-sheet.html",
    preview: "/writeups/thumbs/ai-prompt-cheat-sheet.svg",
    date: "2026-12-27",
    category: "cheatsheet",
  },
];

// Newest first (ties keep the order they are listed above).
export const WRITEUPS: Writeup[] = [...ALL_WRITEUPS].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const RECENT_WRITEUPS_LIMIT = 6;
export const RECENT_WRITEUPS: Writeup[] = WRITEUPS.slice(0, RECENT_WRITEUPS_LIMIT);
