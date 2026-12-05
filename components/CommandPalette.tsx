"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  FileText,
  FolderOpen,
  GraduationCap,
  Hash,
  Mail,
  Moon,
  Search,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site, mailto, cvHref } from "./site.data";
import { projects } from "./projects.data";
import { toggleTheme } from "@/lib/theme";

/** Fired by the nav button; the shortcut is handled here. */
export const OPEN_PALETTE_EVENT = "open-command-palette";

type Command = {
  id: string;
  group: "Go to" | "Case studies" | "Actions";
  label: string;
  hint?: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  /** extra words to match, e.g. a project's stack */
  keywords?: string;
  run: () => void;
};

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services & how I work" },
  { id: "open-source", label: "Open source" },
  { id: "contact", label: "Contact" },
];

/**
 * ⌘K / Ctrl+K palette: jump to a section or case study, or copy the email,
 * switch theme, open the CV. Built on <dialog>, which supplies the focus
 * trap, Escape handling and top-layer stacking; the list follows the ARIA
 * combobox + listbox pattern so the active option is announced.
 */
export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  const close = useCallback(() => dialogRef.current?.close(), []);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setNotice("");
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  /* ————— shortcut + nav button ————— */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, [open, close]);

  const commands = useMemo<Command[]>(() => {
    const goToSection = (id: string) => {
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    };
    const openExternal = (href: string) =>
      window.open(href, "_blank", "noopener,noreferrer");

    return [
      ...sections.map<Command>(({ id, label }) => ({
        id: `section-${id}`,
        group: "Go to",
        label,
        icon: Hash,
        run: () => goToSection(id),
      })),
      {
        id: "education",
        group: "Go to",
        label: "Education & the Holy Graph",
        icon: GraduationCap,
        keywords: "42 school cursus peer",
        run: () => router.push("/education"),
      },
      ...projects.map<Command>((p) => ({
        id: `project-${p.slug}`,
        group: "Case studies",
        label: p.title,
        hint: p.tagline,
        icon: FolderOpen,
        keywords: [p.tagline, ...(p.tech ?? [])].join(" "),
        run: () => router.push(`/work/${p.slug}`),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        icon: Copy,
        keywords: "contact mail",
        run: () => {
          navigator.clipboard
            .writeText(site.email)
            .then(() => setNotice(`${site.email} copied to the clipboard`))
            .catch(() => {
              setNotice("Couldn't copy: opening your mail app");
              window.location.href = mailto;
            });
        },
      },
      {
        id: "cv",
        group: "Actions",
        label: "View CV",
        icon: FileText,
        keywords: "resume pdf download",
        run: () => router.push(cvHref),
      },
      {
        id: "theme",
        group: "Actions",
        label: "Toggle dark / light theme",
        icon: Moon,
        keywords: "dark light mode appearance",
        run: toggleTheme,
      },
      {
        id: "email",
        group: "Actions",
        label: "Send an email",
        icon: Mail,
        keywords: "contact",
        run: () => {
          window.location.href = mailto;
        },
      },
      {
        id: "github",
        group: "Actions",
        label: "Open GitHub",
        icon: GithubIcon,
        keywords: "code repositories",
        run: () => openExternal(site.github),
      },
      {
        id: "linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        icon: LinkedinIcon,
        run: () => openExternal(site.linkedin),
      },
    ];
  }, [pathname, router]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return commands;
    return commands.filter((c) => {
      const haystack = `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${c.group}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }, [commands, query]);

  const current = Math.min(active, Math.max(results.length - 1, 0));

  /* consecutive runs of one group; `i` stays the flat index for arrowing */
  const groups = useMemo(() => {
    const out: { group: Command["group"]; items: { command: Command; i: number }[] }[] = [];
    results.forEach((command, i) => {
      const last = out[out.length - 1];
      if (last?.group === command.group) last.items.push({ command, i });
      else out.push({ group: command.group, items: [{ command, i }] });
    });
    return out;
  }, [results]);

  function runCommand(command: Command) {
    // copying keeps the palette open so the confirmation can be read
    if (command.id !== "copy-email") close();
    command.run();
  }

  function onInputKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = results[current];
      if (command) runCommand(command);
    }
  }

  /* keep the highlighted option in view while arrowing through a long list */
  useEffect(() => {
    document
      .getElementById(`${listId}-${current}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [current, listId]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      // a click on the ::backdrop lands on the <dialog> element itself
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-[1.25rem] border border-line bg-bg-elevated p-0 text-ink shadow-[0_40px_120px_rgb(0_0_0/0.45)] backdrop:bg-black/50 print:hidden"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={18} aria-hidden="true" className="shrink-0 text-muted" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={
            results.length > 0 ? `${listId}-${current}` : undefined
          }
          aria-autocomplete="list"
          aria-label="Search sections, case studies and actions"
          placeholder="Search sections, case studies, actions…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKeyDown}
          className="h-14 w-full bg-transparent text-base text-ink placeholder:text-muted-dim focus:outline-none"
        />
        <kbd className="hidden shrink-0 rounded-md border border-line px-1.5 py-0.5 text-[11px] font-semibold text-muted sm:block">
          Esc
        </kbd>
      </div>

      <div
        id={listId}
        role="listbox"
        aria-label="Results"
        className="max-h-[min(24rem,60vh)] overflow-y-auto p-2"
      >
        {results.length === 0 && (
          <p className="px-3 py-8 text-center text-sm text-muted">
            Nothing matches “{query}”.
          </p>
        )}
        {/* one role="group" per heading, so the heading is announced as the
            options' group label (results stay in group order) */}
        {groups.map(({ group, items }) => (
          <div
            key={group}
            role="group"
            aria-labelledby={`${listId}-group-${group.replace(/\s+/g, "-")}`}
          >
            <p
              id={`${listId}-group-${group.replace(/\s+/g, "-")}`}
              className="px-3 pt-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-dim"
            >
              {group}
            </p>
            {items.map(({ command, i }) => {
              const Icon = command.icon;
              const isActive = i === current;
              return (
                <div
                  key={command.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActive(i)}
                  onClick={() => runCommand(command)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                    isActive ? "bg-bg-elevated-2 text-ink" : "text-muted"
                  }`}
                >
                  <Icon size={16} className={isActive ? "text-accent" : undefined} />
                  <span className="min-w-0 flex-1 truncate">
                    <span className="font-semibold text-ink">{command.label}</span>
                    {command.hint && (
                      <span className="ml-2 text-muted-dim">{command.hint}</span>
                    )}
                  </span>
                  {isActive &&
                    (command.group === "Actions" ? (
                      <CornerDownLeft size={14} aria-hidden="true" className="text-muted-dim" />
                    ) : (
                      <ArrowRight size={14} aria-hidden="true" className="text-muted-dim" />
                    ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 text-[11px] text-muted-dim">
        <span>↑↓ to move · Enter to select</span>
        <span role="status">{notice}</span>
      </div>
    </dialog>
  );
}
