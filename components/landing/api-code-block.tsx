"use client";

import { useState, type ComponentType } from "react";
import { Check, ChevronRight, Copy, SquareTerminal, Zap } from "lucide-react";
import { SiGo, SiNodedotjs, SiPhp, SiPython, SiRust } from "react-icons/si";

type LangId = "node" | "serverless" | "python" | "go" | "php" | "rust" | "cli";
type Sample = { name: string; code: string };
type Lang = {
  id: LangId;
  label: string;
  Icon: ComponentType<{ className?: string }>;
  samples: Sample[];
};

const LANGS: Lang[] = [
  {
    id: "node",
    label: "Node.js",
    Icon: SiNodedotjs,
    samples: [
      {
        name: "Express",
        code: `import express from 'express';
import { Reru } from '@reru/sdk';

const reru = new Reru({ apiKey: process.env.RERU_API_KEY! });
const app = express();
app.use(express.json());

app.post('/signup', async (req, res) => {
  const result = await reru.validate(req.body.email);

  if (!result.valid) {
    return res.status(422).json({ error: 'Invalid email' });
  }

  res.json({ ok: true });
});`,
      },
      {
        name: "Next.js",
        code: `// app/api/signup/route.ts
import { Reru } from '@reru/sdk';

const reru = new Reru({ apiKey: process.env.RERU_API_KEY! });

export async function POST(req: Request) {
  const { email } = await req.json();
  const result = await reru.validate(email);

  if (!result.valid) {
    return Response.json({ error: 'Invalid email' }, { status: 422 });
  }

  return Response.json({ ok: true });
}`,
      },
      {
        name: "Hono",
        code: `import { Hono } from 'hono';
import { Reru } from '@reru/sdk';

const reru = new Reru({ apiKey: process.env.RERU_API_KEY! });
const app = new Hono();

app.post('/signup', async (c) => {
  const { email } = await c.req.json();
  const result = await reru.validate(email);

  return c.json({ ok: result.valid }, result.valid ? 200 : 422);
});

export default app;`,
      },
    ],
  },
  {
    id: "serverless",
    label: "Serverless",
    Icon: Zap,
    samples: [
      {
        name: "AWS Lambda",
        code: `import { Reru } from '@reru/sdk';

const reru = new Reru({ apiKey: process.env.RERU_API_KEY! });

export const handler = async (event: { body: string }) => {
  const { email } = JSON.parse(event.body);
  const result = await reru.validate(email);

  return {
    statusCode: result.valid ? 200 : 422,
    body: JSON.stringify(result),
  };
};`,
      },
      {
        name: "Cloudflare",
        code: `import { Reru } from '@reru/sdk';

export default {
  async fetch(req: Request, env: { RERU_API_KEY: string }) {
    const reru = new Reru({ apiKey: env.RERU_API_KEY });
    const { email } = (await req.json()) as { email: string };

    return Response.json(await reru.validate(email));
  },
};`,
      },
    ],
  },
  {
    id: "python",
    label: "Python",
    Icon: SiPython,
    samples: [
      {
        name: "SDK",
        code: `import os
from reru import Reru

reru = Reru(api_key=os.environ["RERU_API_KEY"])

result = reru.validate("hello@company.com")
print(result.valid, result.risk)`,
      },
      {
        name: "FastAPI",
        code: `import os
from fastapi import FastAPI, HTTPException
from reru import Reru

app = FastAPI()
reru = Reru(api_key=os.environ["RERU_API_KEY"])

@app.post("/signup")
def signup(email: str):
    result = reru.validate(email)

    if not result.valid:
        raise HTTPException(422, "Invalid email")

    return {"ok": True}`,
      },
    ],
  },
  {
    id: "go",
    label: "Go",
    Icon: SiGo,
    samples: [
      {
        name: "SDK",
        code: `package main

import (
	"context"
	"fmt"
	"log"
	"os"

	reru "github.com/reru/sdk-go"
)

func main() {
	client := reru.New(os.Getenv("RERU_API_KEY"))

	result, err := client.Validate(context.Background(), "hello@company.com")
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println(result.Valid, result.Risk)
}`,
      },
    ],
  },
  {
    id: "php",
    label: "PHP",
    Icon: SiPhp,
    samples: [
      {
        name: "SDK",
        code: `<?php

require 'vendor/autoload.php';

$reru = new Reru(apiKey: getenv('RERU_API_KEY'));

$result = $reru->validate('hello@company.com');

echo $result->valid ? 'valid' : 'invalid';`,
      },
    ],
  },
  {
    id: "rust",
    label: "Rust",
    Icon: SiRust,
    samples: [
      {
        name: "Tokio",
        code: `use reru::Reru;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let reru = Reru::new(std::env::var("RERU_API_KEY")?);

    let result = reru.validate("hello@company.com").await?;
    println!("{} {}", result.valid, result.risk);

    Ok(())
}`,
      },
    ],
  },
  {
    id: "cli",
    label: "CLI",
    Icon: SquareTerminal,
    samples: [
      {
        name: "Shell",
        code: `reru validate hello@company.com \\
  --checks syntax,mx,disposable,catch-all \\
  --format json`,
      },
    ],
  },
];

const LINKS = [
  { label: "MCP server", href: "#api" },
  { label: "CLI", href: "#api" },
  { label: "API reference", href: "#api" },
];

/* ---------------------------- tiny highlighter ---------------------------- */
/* One source string drives both the display and the copy button.            */

const KEYWORDS =
  "import|from|export|default|const|let|new|async|await|return|if|not|def|raise|package|func|require|echo|use|fn";

function tokenPattern(lang: LangId) {
  const comment =
    lang === "python" || lang === "cli" ? "#.*" : "(?<![:\\w])//.*";

  return new RegExp(
    [
      `(?<comment>${comment})`,
      `(?<string>"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`,
      `(?<keyword>(?<![\\w$.-])(?:${KEYWORDS})(?![\\w-]))`,
      `(?<flag>(?<=\\s)--[\\w-]+)`,
      `(?<call>\\b[A-Za-z_]\\w*!?(?=\\())`,
      `(?<prop>\\b[A-Za-z_]\\w*(?=:(?![:=])))`,
    ].join("|"),
    "g",
  );
}

/* Accents locked to the site blue — #0052ff is the only colour used. */
const TONES: Record<string, string> = {
  comment: "text-white/35",
  string: "text-[#0052ff]",
  keyword: "font-medium text-[#0052ff]",
  flag: "text-white/45",
  call: "font-medium text-[#0052ff]",
  prop: "text-[#0052ff]",
};

function highlight(line: string, pattern: RegExp) {
  const out = [];
  let last = 0;

  for (const match of line.matchAll(pattern)) {
    const [text] = match;
    const kind = Object.entries(match.groups ?? {}).find(([, v]) => v)?.[0];
    out.push(line.slice(last, match.index));
    out.push(
      <span key={match.index} className={TONES[kind ?? ""]}>
        {text}
      </span>,
    );
    last = match.index + text.length;
  }

  out.push(line.slice(last));
  return out;
}

/* --------------------------------- block ---------------------------------- */

export function ApiCodeBlock() {
  const [langId, setLangId] = useState<LangId>("node");
  const [sampleIndex, setSampleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const lang = LANGS.find((l) => l.id === langId) ?? LANGS[0];
  const sample = lang.samples[sampleIndex] ?? lang.samples[0];
  const pattern = tokenPattern(lang.id);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-10 font-[family-name:var(--font-overused-grotesk)] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className="min-w-0">
        <h3 className="max-w-md text-2xl leading-snug text-pretty">
          <span className="block text-white">From prompt to validated.</span>
          <span className="text-white/55">
            Check any email address from your code, terminal, or AI assistant.
          </span>
        </h3>
        <div className="mt-7 flex flex-wrap gap-2">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="api-chip group inline-flex items-center gap-1 rounded-none bg-white px-4 py-2 text-sm font-medium transition-colors hover:bg-[#0052ff]"
            >
              {/* Label colour is plain CSS (.api-chip-label in globals.css):
                  the reset's `a { color: inherit }` beats utilities on anchors */}
              <span className="api-chip-label">{link.label}</span>
              <ChevronRight className="api-chip-label size-3.5" aria-hidden />
            </a>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
          {LANGS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === lang.id}
              onClick={() => {
                setLangId(id);
                setSampleIndex(0);
                setCopied(false);
              }}
              className={`flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-none text-[12px] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-[#0052ff] ${
                id === lang.id
                  ? "bg-white/[0.09] text-white"
                  : "bg-white/[0.03] text-white/55 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <Icon className="size-[22px]" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-1.5 overflow-hidden rounded-none bg-white/[0.04]">
          <div className="flex items-center gap-2 border-b border-white/[0.08] p-1.5">
            <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
              {lang.samples.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  aria-pressed={s === sample}
                  onClick={() => {
                    setSampleIndex(i);
                    setCopied(false);
                  }}
                  className={`shrink-0 rounded-none px-3.5 py-2 text-sm transition-colors ${
                    s === sample
                      ? "bg-white/[0.08] text-white"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Copied" : "Copy code"}
              className="grid size-9 shrink-0 place-items-center rounded-none text-white/55 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </button>
          </div>

          <pre className="h-[31rem] overflow-auto py-4 font-[family-name:var(--font-jetbrains-mono)] text-[13px] leading-[1.7] text-white/90 [tab-size:2]">
            <code className="font-[inherit]">
              {sample.code.split("\n").map((line, i) => (
                <span key={i} className="flex">
                  <span
                    aria-hidden
                    className="w-14 shrink-0 pr-5 text-right text-white/25 select-none"
                  >
                    {i + 1}
                  </span>
                  <span className="pr-5 whitespace-pre">
                    {highlight(line, pattern)}
                  </span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}