import Link from "next/link";
import { AGENTS } from "@/lib/compliance/agents";
import { ROSTER } from "@/lib/agents/roster";
import { Card, CardGrid, More, PageTitle, Section } from "@/components/ui";
import { AboutNav, NextPage, Takeaways } from "@/components/about";

export const metadata = { title: "Architecture" };

function Layer({ x, y, w, label, sub, cls }: { x: number; y: number; w: number; label: string; sub: string; cls: string }) {
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height={54} rx={2} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <text x={x + 12} y={y + 22} fontSize={13} fill="currentColor" className="font-medium">{label}</text>
      <text x={x + 12} y={y + 41} fontSize={11} fill="currentColor" opacity={0.75}>{sub}</text>
    </g>
  );
}

const PRINCIPLES: [string, string][] = [
  ["Write the spec before the code", "A build spec names every surface, the data model, each engine's responsibility, the demo path and the tests. Decisions made while building are written back, numbered."],
  ["Make everything a person might change into data", "A client is a file. A rule is JSON with a condition tree the console edits at runtime. A desk and a connector are entries. A validator fails the build on anything inconsistent."],
  ["Keep the engines deterministic; put the model at the edges", "The same facts produce the same verdict, so a past decision can be replayed. Where a model would compose or read free text, the deterministic version is built and the screen says which step a model owns."],
  ["Enforce the invariants with tools, and see each guard fail first", "Never sends, the model never decides, nothing clears its own findings, design tokens only, no client data in code. Each is a dependency rule or a test, and each was seen failing on a planted violation, re-run on 2026-10-25."],
  ["Read the output before writing the test", "Most defects were found by reading engine output and screenshots, not by the passing suite. Each became a test."],
  ["Evaluate against an expected side that shares no code", "A 300-household corpus, an expected side with its own reader and arithmetic, hand-reviewed labels, precision and recall per rule, a golden file enforced in the check suite."],
  ["Tighten only, at every layer", "Firm, segment, advisor, client. Preferences resolve most-specific-wins; rules and desks resolve strictest-wins; the learning loop and the proposer suggest and never apply."],
];

export default function Architecture() {
  return (
    <>
      <PageTitle icon="planning" title="Architecture" sub="The approach: a spec before code, everything as data, deterministic engines with the model at the edges, invariants enforced by tools, and an evaluation that shares no code with what it scores." />
      <AboutNav />
      <Takeaways
        items={[
          <>Five layers, every arrow pointing up: read-only sources, data files, deterministic engines, agents, the human gate. Nothing points down or out.</>,
          <>Everything a person might change is data: clients, rules, desks, connectors, policy. A change is an attributed log entry, replayable to any past moment.</>,
          <>A model composes and reads at the edges; it never decides. The prototype runs every step deterministically and says on each screen which step a model would own.</>,
        ]}
      />

      <Section title="The layers">
        <div className="overflow-x-auto rounded border border-line bg-subtle p-4">
          <svg viewBox="0 0 760 410" role="img" aria-label="Five layers: read-only sources at the bottom, data, deterministic engines, agents, and the human gate at the top" className="min-w-[640px] text-ink">
            <Layer x={20} y={20} w={720} label="The human gate" sub="Accept or decline a prepared action; disposition a finding; add a rule; send from your own tools. Relay never sends" cls="text-advisor" />
            <Layer x={20} y={100} w={720} label="Agents" sub={`${AGENTS.length} compliance desks and ${ROSTER.map((x) => x.name === "Ask" ? "Ask" : x.name.toLowerCase()).join(", ")}: each reads, cites, prepares; none decides`} cls="text-agent" />
            <Layer x={20} y={180} w={720} label="Deterministic engines" sub="Constraints, ranking, recipients, the rule engine, retrieval, household arithmetic, option economics, the simulator; no model client imported" cls="text-ink" />
            <Layer x={20} y={260} w={720} label="Data: one file per record" sub="Clients, advisors, documents, rules, desks, connectors, policy, a change log; validated on every build" cls="text-ink" />
            <Layer x={20} y={340} w={720} label="Sources, read only" sub="CRM, custodian, portfolio, planning, archive, e-sign, documents, a dropped spreadsheet, a public record" cls="text-client" />
            {[[74, "prepared, cited"], [154, "verdicts, scores, options"], [234, "facts"], [314, "records"]].map(([y, t]) => (
              <g key={String(y)} className="text-ink-3">
                <path d={`M380 ${Number(y) + 26} v-26`} stroke="currentColor" strokeWidth={1.5} />
                <path d={`M375 ${Number(y) + 6} l5 -6 5 6`} stroke="currentColor" strokeWidth={1.5} fill="none" />
                <text x={392} y={Number(y) + 17} fontSize={11} fill="currentColor">{t}</text>
              </g>
            ))}
          </svg>
        </div>
        <p className="mt-2 text-meta text-ink-3">The guard that proves it is a dependency rule over every module and a browser check that a request to another host is blocked.</p>
      </Section>

      <Section title="Where the model sits, and where it never does">
        <p className="mb-3 text-body text-ink-2">
          The engines in the middle are deterministic: the same facts always produce the same verdict, so a past decision can be replayed against the rules as they stood. A model is allowed at three edges, drawn dashed. It reads free text into facts, it phrases what an engine decided, and it rewrites a query and reranks passages. It never decides eligibility, rank, regime or a verdict, and a dependency rule stops the engines importing a model client. The prototype makes no model calls: each screen says which step a model would own.
        </p>
        <div className="overflow-x-auto rounded border border-line bg-subtle p-4">
          <svg viewBox="0 0 760 330" role="img" aria-label="The deterministic path from sources to the human gate, with a model at three edges: reading free text into facts, phrasing what the engines decided, and rewriting retrieval queries" className="min-w-[640px] text-ink">
            {[
              [20, "Sources, read only", "records", "text-client"],
              [168, "Facts", "typed, cited", "text-ink"],
              [316, "Deterministic engines", "no model import", "text-ink"],
              [464, "Agents", "prepare, cite", "text-agent"],
              [612, "Human gate", "accept or decline", "text-advisor"],
            ].map(([x, l, s, cls]) => (
              <g key={String(x)} className={String(cls)}>
                <rect x={Number(x)} y={130} width={128} height={54} rx={2} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <text x={Number(x) + 10} y={152} fontSize={12} fill="currentColor" className="font-medium">{l}</text>
                <text x={Number(x) + 10} y={170} fontSize={11} fill="currentColor" opacity={0.75}>{s}</text>
              </g>
            ))}
            {[148, 296, 444, 592].map((x) => (
              <g key={x} className="text-ink-3">
                <path d={`M${x} 157 h18`} stroke="currentColor" strokeWidth={1.5} />
                <path d={`M${x + 12} 152 l6 5 -6 5`} stroke="currentColor" strokeWidth={1.5} fill="none" />
              </g>
            ))}
            <g className="text-ink-3">
              <path d="M380 130 v-14 h-130 v-32 h260 v32 h-130" fill="none" stroke="currentColor" strokeWidth={1.5} />
              <text x={380} y={101} fontSize={11} fill="currentColor" textAnchor="middle">no model client may be imported here</text>
              <text x={380} y={114} fontSize={11} fill="currentColor" textAnchor="middle">same facts, same verdict, replayable</text>
            </g>
            {[
              [84, "A model may read", "free text into a fact, with a confidence; under the floor it routes to a person"],
              [380, "A model may phrase", "a finding, a briefing, a draft the person sends; it never changes the verdict"],
              [676, "A model may rewrite", "a retrieval query and rerank; the floor and the refusal stay in code"],
            ].map(([x, l, s]) => (
              <g key={String(x)} className="text-agent">
                <rect x={Number(x) - 110} y={230} width={220} height={66} rx={2} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={Number(x)} y={251} fontSize={12} fill="currentColor" textAnchor="middle" className="font-medium">{l}</text>
                <foreignObject x={Number(x) - 104} y={258} width={208} height={36}>
                  <p style={{ fontSize: 10.5, lineHeight: "13px", margin: 0, textAlign: "center", opacity: 0.85 }}>{s}</p>
                </foreignObject>
                <path d={`M${Number(x)} 230 v-40`} stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 4" />
                <path d={`M${Number(x) - 5} 196 l5 -6 5 6`} stroke="currentColor" strokeWidth={1.5} fill="none" />
              </g>
            ))}
          </svg>
        </div>
        <p className="mt-2 text-meta text-ink-3">The three dashed edges point at Facts, at Agents and at the retrieval step inside the engines. None points at a verdict. The guard is the dependency rule named deterministic-no-model, seen failing on a planted import before it was cited.</p>
      </Section>

      <Section title="The data path: read from the systems of record, never written to">
        <p className="mb-3 text-body text-ink-2">
          Relay is a layer beside the firm&apos;s systems, not on top of them. The CRM, the custodian, the planning tool and the archive stay the systems of record and are read only. Relay keeps its own store of what it computed and what people decided, and that store never writes back. An accepted note is a draft the advisor sends from their own tools; an accepted task lands on the follow-up list; a disposition is a log entry. In the prototype the store is the data folder shipped with the page; in production it is a database of Relay&apos;s own, fed by a read replica or change feed from each source.
        </p>
        <CardGrid cols={3}>
          <Card icon="link" title="Sources: read replica or change feed"><p className="text-body text-ink-2">Each connector reads a replica or a change-data-capture stream, never the production tables, so Relay cannot lock, slow or alter a system of record. Coverage says which sources are connected and healthy; a rule that needs an absent source reports cannot evaluate.</p></Card>
          <Card icon="document" title="Relay's own store: documents and an append-only log"><p className="text-body text-ink-2">One document per client, rule, desk and connector, as the data folder is today, and an append-only log of findings, dispositions and rule changes. The log is what replay reads. Nothing in it is ever updated in place.</p></Card>
          <Card icon="library" title="Retrieval: an index beside the documents"><p className="text-body text-ink-2">The firm&apos;s documents are indexed for search with a reason per score and a floor. In production the index adds embeddings for recall; the floor, the citation and the refusal stay in code.</p></Card>
        </CardGrid>
        <p className="mt-2 text-meta text-ink-3">The guard is the same dependency rule that stops any outbound transport: there is no write path in the code to reach a source with.</p>
      </Section>

      <Section title="The approach, in the order it was applied">
        <ol className="space-y-2">
          {PRINCIPLES.map(([t, m], i) => (
            <li key={t} className="flex gap-3 rounded border border-line px-3 py-2.5">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-subtle text-meta font-semibold text-ink" aria-hidden="true">{i + 1}</span>
              <span className="min-w-0"><span className="block text-lead text-ink">{t}</span><span className="block text-body text-ink-2">{m}</span></span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="The stack">
        <CardGrid cols={3}>
          <Card icon="planning" title="Next.js, TypeScript strict, Tailwind on tokens"><p className="text-body text-ink-2">A static export with no server and no database; the whole product runs from the data folder in the browser.</p></Card>
          <Card icon="check" title="Vitest, dependency-cruiser, Playwright"><p className="text-body text-ink-2">Unit and invariant tests, architecture rules over every import path, and a browser suite at five widths.</p></Card>
          <Card icon="block" title="No model client, no network client"><p className="text-body text-ink-2">There is nothing to send with. The content security policy blocks any request to another host, and the browser suite proves it on every run.</p></Card>
        </CardGrid>
        <More summary="Where to read further">
          <ul className="space-y-1">
            <li><Link href="https://github.com/nikjain15/relay/blob/main/ARCHITECTURE.md" className="underline">ARCHITECTURE.md</Link>: the overview, and links to the three detailed architecture documents</li>
            <li><Link href="https://github.com/nikjain15/relay/blob/main/docs/BUILD-SPEC.md" className="underline">BUILD-SPEC.md</Link>: every surface, the data model, engine responsibilities, the demo path</li>
            <li><Link href="https://github.com/nikjain15/relay/blob/main/evals/README.md" className="underline">evals/README.md</Link>: the corpus, how the expected side is built, what the eval has caught</li>
          </ul>
        </More>
      </Section>
      <NextPage />
    </>
  );
}
