"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/context/lang";
import type { Project } from "@/data/content";

type Result = "" | "ok" | "no";

interface Race {
  phase: "idle" | "sending" | "safe" | "race";
  a: Result;
  b: Result;
  stock: number;
}

const IDLE: Race = { phase: "idle", a: "", b: "", stock: 1 };

export function RaceDemo() {
  const { t, lang } = useLang();
  const d = t.raceDemo;
  const [controlled, setControlled] = useState(false);
  const [race, setRace] = useState(IDLE);
  const timer = useRef<number>();

  const reset = () => {
    window.clearTimeout(timer.current);
    setRace(IDLE);
  };

  useEffect(() => {
    setRace(IDLE);
    return () => window.clearTimeout(timer.current);
  }, [lang]);

  const selectMode = (value: boolean) => {
    setControlled(value);
    reset();
  };

  const send = () => {
    if (race.phase === "sending") return;
    setRace({ ...IDLE, phase: "sending" });
    timer.current = window.setTimeout(() => {
      if (!controlled) {
        setRace({ phase: "race", a: "ok", b: "ok", stock: -1 });
        return;
      }
      const aWins = Math.random() < 0.5;
      setRace({ phase: "safe", a: aWins ? "ok" : "no", b: aWins ? "no" : "ok", stock: 0 });
    }, 1000);
  };

  const label = (result: Result) => (result === "ok" ? d.confirmed : result === "no" ? d.soldOut : d.wants);

  return (
    <div className="demo">
      <div className="mode" role="group" aria-label={d.label}>
        <button type="button" aria-pressed={!controlled} onClick={() => selectMode(false)}>
          {d.off}
        </button>
        <button type="button" aria-pressed={controlled} onClick={() => selectMode(true)}>
          {d.on}
        </button>
      </div>
      <div className={race.phase === "sending" ? "race go" : "race"}>
        <div className="who" data-result={race.a}>
          <b>{d.orderA}</b>
          <span>{label(race.a)}</span>
        </div>
        <div className="num" data-bad={race.stock < 0}>
          {d.available}
          <output>{race.stock}</output>
        </div>
        <div className="who" data-result={race.b}>
          <b>{d.orderB}</b>
          <span>{label(race.b)}</span>
        </div>
      </div>
      <p className="res" role="status">
        {d[race.phase]}
      </p>
      <button type="button" className="cta" aria-disabled={race.phase === "sending"} onClick={send}>
        {d.send}
      </button>
    </div>
  );
}

const NEXT_STEPS = [[1], [2], [3, 5], [4, 5], [], []];

interface OrderLog {
  kind: "hint" | "opened" | "same" | "accepted" | "rejected" | "closed";
  from: number;
  to: number;
}

const HINT: OrderLog = { kind: "hint", from: 0, to: 0 };

function OrderDemo() {
  const { t, lang } = useLang();
  const d = t.orderDemo;
  const [current, setCurrent] = useState(0);
  const [past, setPast] = useState<number[]>([]);
  const [log, setLog] = useState(HINT);

  useEffect(() => setLog(HINT), [lang]);

  const select = (to: number) => {
    const closed = NEXT_STEPS[current].length === 0;
    const entry = (kind: OrderLog["kind"]) => setLog({ kind, from: current, to });

    if (closed && to === 0) {
      setCurrent(0);
      setPast([]);
      entry("opened");
    } else if (to === current) {
      entry("same");
    } else if (NEXT_STEPS[current].includes(to)) {
      setPast([...past, current]);
      setCurrent(to);
      entry("accepted");
    } else {
      entry(closed ? "closed" : "rejected");
    }
  };

  let message = d[log.kind].replace("{a}", d.steps[log.from]).replace("{b}", d.steps[log.to]);
  if (log.kind === "accepted" && NEXT_STEPS[log.to].length === 0) message += ` ${d.restart}`;

  return (
    <div className="pad">
      <div className="states" role="group" aria-label={d.label}>
        {d.steps.map((step, i) => (
          <button
            type="button"
            key={step}
            className={past.includes(i) ? "past" : undefined}
            aria-current={i === current ? "step" : undefined}
            onClick={() => select(i)}
          >
            {step}
          </button>
        ))}
      </div>
      <small role="status">{message}</small>
    </div>
  );
}

function EmailDemo() {
  const { t } = useLang();
  const d = t.emailDemo;
  const [active, setActive] = useState(0);
  const [lit, setLit] = useState(0);
  const [answered, setAnswered] = useState(true);
  const timers = useRef<number[]>([]);

  const clear = () => timers.current.forEach((id) => window.clearTimeout(id));

  useEffect(() => clear, []);

  const ask = (index: number) => {
    clear();
    setActive(index);
    setLit(0);
    setAnswered(false);
    timers.current = d.steps.map((_, i) =>
      window.setTimeout(() => {
        setLit(i + 1);
        if (i === d.steps.length - 1) setAnswered(true);
      }, i * 280)
    );
  };

  return (
    <div className="pad">
      <ol className="steps">
        {d.steps.map((step, i) => (
          <li key={step} className={i < lit ? "lit" : undefined}>
            {step}
          </li>
        ))}
      </ol>
      <p className="bub me">{d.replies[active].command}</p>
      <p className="bub" role="status">
        {answered ? d.replies[active].answer : "..."}
      </p>
      <div className="cmds" role="group" aria-label={d.label}>
        {d.replies.map((reply, i) => (
          <button type="button" key={reply.command} onClick={() => ask(i)}>
            {reply.command}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Preview({ project }: { project: Project }) {
  const { lang } = useLang();

  if (project.id === "serviceorder") return <OrderDemo />;
  if (project.id === "emailagent") return <EmailDemo />;
  if (!project.image) return null;

  return <Image {...project.image} alt={project[lang].imageAlt ?? ""} sizes="(max-width: 760px) 100vw, 580px" />;
}
