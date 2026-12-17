import { experiences, projects, skillGroups, socials, resumeUrl } from "~/data/portfolio";

export interface TermLine {
  id: number;
  type: "input" | "output" | "error" | "system";
  content: string;
  delay?: number;
}

export interface TermCommand {
  name: string;
  description: string;
  execute: (args: string[]) => TermLine[];
}

export const useTerminal = () => {
  const lines = ref<TermLine[]>([]);
  const isProcessing = ref(false);
  const history = ref<string[]>([]);
  const historyIndex = ref(-1);

  let lineId = 0;

  const addLine = (type: TermLine["type"], content: string, delay = 0) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        lines.value.push({ id: lineId++, type, content, delay });
        resolve();
      }, delay);
    });
  };

  const commands: TermCommand[] = [
    {
      name: "help",
      description: "List available commands",
      execute: () => [
        { id: lineId++, type: "output", content: "Available commands:" },
        { id: lineId++, type: "output", content: "  whoami      - About me" },
        { id: lineId++, type: "output", content: "  ls          - List sections (about, work, experience, contact)" },
        { id: lineId++, type: "output", content: "  cat <file>  - Read file (about.txt, work.json, experience.log, contact.txt)" },
        { id: lineId++, type: "output", content: "  skills      - Show skill matrix" },
        { id: lineId++, type: "output", content: "  projects    - List all projects" },
        { id: lineId++, type: "output", content: "  open <url>  - Open external link (github, linkedin, resume)" },
        { id: lineId++, type: "output", content: "  clear       - Clear terminal" },
        { id: lineId++, type: "output", content: "  theme       - Toggle light/dark mode" },
        { id: lineId++, type: "output", content: "  xray        - Toggle X-Ray engineering overlay" },
      ],
    },
    {
      name: "whoami",
      description: "Display identity and summary",
      execute: () => [
        { id: lineId++, type: "output", content: "Samson O. Ikuomenisan" },
        { id: lineId++, type: "output", content: "Senior Full-Stack & AI Systems Engineer" },
        { id: lineId++, type: "output", content: "Founder of Verix Innovations" },
        { id: lineId++, type: "output", content: "" },
        { id: lineId++, type: "output", content: "I ship production LLM platforms, event-driven fintech backends" },
        { id: lineId++, type: "output", content: "and the infrastructure they run on — containers, IaC, evals in CI." },
        { id: lineId++, type: "output", content: "" },
        { id: lineId++, type: "output", content: "Lagos, NG · UTC+1 · Open to senior roles and consulting" },
      ],
    },
    {
      name: "ls",
      description: "List available sections",
      execute: (args) => {
        if (args[0] === "work" || args[0] === "projects") {
          return projects.map((p, i) => ({
            id: lineId++,
            type: "output" as const,
            content: `${String(i + 1).padStart(2, "0")}  ${p.name.padEnd(24)} ${p.category}`,
          }));
        }
        if (args[0] === "experience") {
          return experiences.map((e, i) => ({
            id: lineId++,
            type: "output" as const,
            content: `${String(i + 1).padStart(2, "0")}  ${e.company.padEnd(32)} ${e.role}`,
          }));
        }
        return [
          { id: lineId++, type: "output", content: "about.txt      experience.log    work.json       contact.txt" },
          { id: lineId++, type: "output", content: "skills/         projects/       resume.pdf" },
        ];
      },
    },
    {
      name: "cat",
      description: "Read file contents",
      execute: (args) => {
        const file = args[0]?.toLowerCase();
        if (file === "about.txt" || file === "about") {
          return [
            { id: lineId++, type: "output", content: "Engineer, founder, and the person you call when an AI feature" },
            { id: lineId++, type: "output", content: "has to be fast, grounded, tested — and actually in production." },
            { id: lineId++, type: "output", content: "" },
            { id: lineId++, type: "output", content: "My trajectory started with the Google Africa Developer Scholarship" },
            { id: lineId++, type: "output", content: "in 2020. Since then: GreepPay's borderless payment frontend" },
            { id: lineId++, type: "output", content: "(Playwright E2E on money-critical flows), Goalmatic's AI automation" },
            { id: lineId++, type: "output", content: "platform (bounded agents, MCP, Langfuse-traced LLM calls with" },
            { id: lineId++, type: "output", content: "provider failover), and SabInovates' event-driven voice-AI backend" },
            { id: lineId++, type: "output", content: "(BullMQ, outbox pattern, chaos-tested idempotency) — plus founding" },
            { id: lineId++, type: "output", content: "Verix Innovations, a studio shipping RAG products on pgvector" },
            { id: lineId++, type: "output", content: "hybrid search over Terraform-provisioned infra." },
            { id: lineId++, type: "output", content: "" },
            { id: lineId++, type: "output", content: "I instrument what I ship: structured requestId logs, Prometheus" },
            { id: lineId++, type: "output", content: "golden signals, k6 before/after benchmarks, and eval suites gating" },
            { id: lineId++, type: "output", content: "every prompt change in CI." },
          ];
        }
        if (file === "contact.txt" || file === "contact") {
          return socials.map((s) => ({
            id: lineId++,
            type: "output" as const,
            content: `${s.label.padEnd(12)} ${s.href}`,
          }));
        }
        if (file === "work.json" || file === "work") {
          const flagships = projects.slice(0, 3);
          return flagships.map((p) => ({
            id: lineId++,
            type: "output" as const,
            content: `${p.name}: ${p.description.slice(0, 80)}...`,
          }));
        }
        if (file === "experience.log" || file === "experience") {
          return experiences.slice(0, 5).map((e) => ({
            id: lineId++,
            type: "output" as const,
            content: `[${e.duration}] ${e.company} — ${e.role}`,
          }));
        }
        return [{ id: lineId++, type: "error", content: `cat: ${file || "?"}: No such file` }];
      },
    },
    {
      name: "skills",
      description: "Show skill matrix",
      execute: () => {
        const result: TermLine[] = [];
        skillGroups.forEach((group) => {
          result.push({ id: lineId++, type: "output", content: `\n${group.label}:` });
          group.items.forEach((item) => {
            const bar = "█".repeat(Math.floor(item.level / 10));
            result.push({ id: lineId++, type: "output", content: `  ${item.name.padEnd(40)} ${bar} ${item.level}%` });
          });
        });
        return result;
      },
    },
    {
      name: "projects",
      description: "List all projects",
      execute: () =>
        projects.map((p, i) => ({
          id: lineId++,
          type: "output" as const,
          content: `${String(i + 1).padStart(2, "0")}  ${p.name.padEnd(24)} ${p.category.padEnd(20)} ${p.tools.join(", ")}`,
        })),
    },
    {
      name: "open",
      description: "Open external link",
      execute: (args) => {
        const target = args[0]?.toLowerCase();
        const links: Record<string, string> = {
          github: "https://github.com/Realgreat01",
          linkedin: "https://www.linkedin.com/in/samsonikuomenisan",
          resume: resumeUrl,
          email: "mailto:samson.ikuomenisan@gmail.com",
        };
        const url = links[target];
        if (url) {
          window.open(url, "_blank");
          return [{ id: lineId++, type: "output", content: `Opening ${target}...` }];
        }
        return [{ id: lineId++, type: "error", content: `open: unknown target '${target || "?"}'. Try: github, linkedin, resume, email` }];
      },
    },
    {
      name: "clear",
      description: "Clear terminal",
      execute: () => {
        lines.value = [];
        return [];
      },
    },
  ];

  const execute = async (input: string) => {
    if (!input.trim()) return;

    history.value.push(input);
    historyIndex.value = history.value.length;

    await addLine("input", input);
    isProcessing.value = true;

    const [cmd, ...args] = input.trim().split(/\s+/);
    const command = commands.find((c) => c.name === cmd.toLowerCase());

    if (command) {
      const result = command.execute(args);
      for (const line of result) {
        await addLine(line.type, line.content, 30);
      }
    } else {
      await addLine("error", `command not found: ${cmd}. Type 'help' for available commands.`, 30);
    }

    isProcessing.value = false;
  };

  const init = async () => {
    await addLine("system", "drcodes.dev terminal v1.0.0", 100);
    await addLine("system", "Type 'help' for available commands.", 50);
    await addLine("system", "", 0);
  };

  return {
    lines,
    isProcessing,
    history,
    historyIndex,
    execute,
    init,
  };
};