export type WriteupCategory = "writeup" | "cheatsheet" | "walkthrough";

export type Writeup = {
  tag: string;
  title: string;
  description: string;
  href: string;
  category: WriteupCategory;
};

// The HTML files live in public/writeups/.
export const WRITEUPS: Writeup[] = [
  {
    tag: "CVE",
    title: "Privilege Escalation: a sudo Chroot Flaw (CVE-2025-32463)",
    description:
      "A step-by-step walkthrough of a sudo chroot path-resolution flaw used to escalate from a low-priv shell to root.",
    href: "/writeups/escalation.html",
    category: "writeup",
  },
  {
    tag: "DFIR",
    title: "File Investigation: reading a file without trusting its name",
    description:
      "Chaining xxd, strings, exiftool and binwalk to identify and carve a mystery file from its magic bytes.",
    href: "/writeups/File-Investigation.html",
    category: "walkthrough",
  },
  {
    tag: "AI",
    title: "Prompt Injection: Cracking the LLMborghini Challenge",
    description:
      "Two attempts at an indirect vs. direct prompt injection against a TryHackMe AI agent — one blocked, one that broke the agent's persona and leaked its internal tools.",
    href: "/writeups/llmborghini-prompt-injection.html",
    category: "walkthrough",
  },
  {
    tag: "LNX",
    title: "The Linux Cheat Sheet",
    description:
      "A living reference: networking, log triage, backups, containers, firewalls, hardening, and remote access — with runnable tutorials.",
    href: "/writeups/linux-cheat-sheet.html",
    category: "cheatsheet",
  },
  {
    tag: "WIN",
    title: "The Windows Cheat Sheet",
    description:
      "Identifying the OS, finding and reading files, file systems, NTFS permissions, and icacls access control.",
    href: "/writeups/windows-cheat-sheet.html",
    category: "cheatsheet",
  },
  {
    tag: "AI",
    title: "The AI Prompt Cheat Sheet",
    description:
      "Prompt injection and system-prompt extraction: a ready-to-use payload, why it works, variants to try, and how to defend against it.",
    href: "/writeups/ai-prompt-cheat-sheet.html",
    category: "cheatsheet",
  },
];
