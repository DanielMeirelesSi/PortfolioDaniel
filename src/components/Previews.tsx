"use client";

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

export default function Preview({ id }: { id: Project["id"] }) {
  if (id === "kmcontrol") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">Dashboard · frota</span>
        </div>
        <div className="pv-body">
          <div className="pv-bars">
            <div className="pv-bar" style={{ height: "48%" }} />
            <div className="pv-bar acc" style={{ height: "82%" }} />
            <div className="pv-bar" style={{ height: "60%" }} />
            <div className="pv-bar" style={{ height: "72%" }} />
            <div className="pv-bar acc" style={{ height: "40%" }} />
            <div className="pv-bar" style={{ height: "66%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (id === "maisgrana") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">Dashboard financeiro</span>
        </div>
        <div className="pv-body">
          <div className="pv-bars">
            <div className="pv-bar" style={{ height: "40%" }} />
            <div className="pv-bar" style={{ height: "64%" }} />
            <div className="pv-bar acc" style={{ height: "90%" }} />
            <div className="pv-bar" style={{ height: "52%" }} />
            <div className="pv-bar" style={{ height: "74%" }} />
            <div className="pv-bar acc" style={{ height: "38%" }} />
          </div>
        </div>
      </div>
    );
  }

if (id === "internal") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">API · chamados</span>
        </div>
        <div className="pv-body">
          <div className="pv-api">
            <div className="pv-row">
              <span className="pv-m g">GET</span> /api/tickets
            </div>
            <div className="pv-row">
              <span className="pv-m">POST</span> /api/tickets
            </div>
            <div className="pv-row">
              <span className="pv-m g">GET</span> /api/tickets/{"{id}"}
            </div>
            <div className="pv-row">
              <span className="pv-m">PATCH</span> /api/tickets/{"{id}"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "banqueiro") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">Alocação de recursos</span>
        </div>
        <div className="pv-body">
          <div className="pv-grid">
            {["acc", "", "", "acc", "", "", "", "acc", "", "acc", "", "", "", "acc", "", "", "acc", "", "", "", "acc", "", "acc", ""].map((cell, i) => (
              <div key={i} className={`pv-cell ${cell}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === "emailagent") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">Agente · WhatsApp</span>
        </div>
        <div className="pv-body">
          <div className="pv-chat">
            <div className="pv-bub inb">resumo dos emails de hoje</div>
            <div className="pv-bub out">3 novos: 1 do banco, 2 do trabalho</div>
            <div className="pv-bub inb">algum urgente?</div>
            <div className="pv-bub out">sim, reunião remarcada às 15h</div>
          </div>
        </div>
      </div>
    );
  }

    if (id === "serviceorder") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">API · ordens de serviço</span>
        </div>
        <div className="pv-body">
          <div className="pv-api">
            <div className="pv-row">
              <span className="pv-m g">GET</span> /api/customers
            </div>
            <div className="pv-row">
              <span className="pv-m">POST</span> /api/customers
            </div>
            <div className="pv-row">
              <span className="pv-m g">GET</span> /api/orders
            </div>
            <div className="pv-row">
              <span className="pv-m">POST</span> /api/orders
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "estacionamento") {
    return (
      <div className="pv">
        <div className="pv-top">
          <span className="lbl">Terminal Java</span>
        </div>
        <div className="pv-body">
          <div className="pv-chat">
            <div className="pv-bub inb">1 - Registrar entrada</div>
            <div className="pv-bub inb">2 - Registrar saída</div>
            <div className="pv-bub out">Placa ABC1D23 · 1h20 · R$ 10,00</div>
            <div className="pv-bub inb">Faturamento: R$ 45,00</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pv">
      <div className="pv-top">
        <span className="lbl">API · ingressos</span>
      </div>
      <div className="pv-body">
        <div className="pv-api">
          <div className="pv-row">
            <span className="pv-m g">GET</span> /api/sessoes
          </div>
          <div className="pv-row">
            <span className="pv-m">POST</span> /api/ingressos/comprar
          </div>
          <div className="pv-row">
            <span className="pv-m g">GET</span> /api/sessoes/{"{id}"}/assentos
          </div>
          <div className="pv-row">
            <span className="pv-m g">GET</span> /api/filmes
          </div>
        </div>
      </div>
    </div>
  );
}