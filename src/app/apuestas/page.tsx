
"use client";

import { useState } from "react";

const matches = [
  {
    id: 1,
    tournament: "TORNEO DEMOSTRATIVO",
    date: "PARTIDO DE EJEMPLO",
    playerA: "Pelotari A",
    playerB: "Pelotari B",
  },
  {
    id: 2,
    tournament: "COPA PALETA PRO",
    date: "PARTIDO DE EJEMPLO",
    playerA: "Pelotari C",
    playerB: "Pelotari D",
  },
  {
    id: 3,
    tournament: "DESAFÍO TRINQUETE",
    date: "PARTIDO DE EJEMPLO",
    playerA: "Pelotari E",
    playerB: "Pelotari F",
  },
];

export default function ApuestasPage() {
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [registered, setRegistered] = useState<
    { matchId: number; player: string }[]
  >([]);

  function registerPrediction(matchId: number) {
    const player = selected[matchId];

    if (!player) return;

    setRegistered((previous) => [
      ...previous.filter((item) => item.matchId !== matchId),
      { matchId, player },
    ]);
  }

  return (
    <main className="page">
      <section className="ecosystem">
        <div
          style={{
            padding: "35px 24px",
            borderRadius: 18,
            border: "1px solid #35452a",
            background: "linear-gradient(135deg, #172018, #101010 75%)",
            marginBottom: 30,
          }}
        >
          <span
            style={{
              color: "#b7e36b",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            PALETA PRO / PRONÓSTICOS
          </span>

          <h1 style={{ fontSize: "clamp(34px, 7vw, 58px)", margin: "20px 0" }}>
            La pasión también se juega.
          </h1>

          <p style={{ color: "#b8c2b8", lineHeight: 1.7 }}>
            Elegí quién ganará cada encuentro, registrá tus pronósticos
            y participá del futuro ranking de pronosticadores.
          </p>

          <div
            style={{
              display: "inline-block",
              marginTop: 15,
              padding: "9px 13px",
              border: "1px solid #536b35",
              borderRadius: 8,
              color: "#b7e36b",
              fontSize: 11,
              fontWeight: 800,
            }}
          >
            ● DEMOSTRACIÓN GRATUITA · SIN DINERO REAL
          </div>
        </div>

        <div className="section-heading">
          <span>PRONÓSTICOS DEPORTIVOS</span>
          <h2>Elegí a tu ganador.</h2>
          <p>Estos encuentros son ejemplos de demostración.</p>
        </div>

        <div style={{ display: "grid", gap: 18 }}>
          {matches.map((match) => {
            const chosen = selected[match.id];
            const saved = registered.find(
              (item) => item.matchId === match.id
            );

            return (
              <article
                key={match.id}
                className="module-card"
                style={{ padding: 20 }}
              >
                <div className="card-top">
                  <span>{match.tournament}</span>
                  <span>🏆</span>
                </div>

                <p
                  style={{
                    color: "#9aabc1",
                    fontSize: 11,
                    marginTop: 15,
                  }}
                >
                  {match.date}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center",
                    gap: 10,
                    margin: "18px 0",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelected((previous) => ({
                        ...previous,
                        [match.id]: match.playerA,
                      }))
                    }
                    style={{
                      padding: "16px 8px",
                      borderRadius: 10,
                      border:
                        chosen === match.playerA
                          ? "2px solid #b7e36b"
                          : "1px solid #35452a",
                      background:
                        chosen === match.playerA ? "#293820" : "#172018",
                      color: "white",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    {match.playerA}
                    <div style={{ fontSize: 11, marginTop: 6 }}>
                      ELEGIR
                    </div>
                  </button>

                  <strong style={{ color: "#b7e36b" }}>VS</strong>

                  <button
                    type="button"
                    onClick={() =>
                      setSelected((previous) => ({
                        ...previous,
                        [match.id]: match.playerB,
                      }))
                    }
                    style={{
                      padding: "16px 8px",
                      borderRadius: 10,
                      border:
                        chosen === match.playerB
                          ? "2px solid #b7e36b"
                          : "1px solid #35452a",
                      background:
                        chosen === match.playerB ? "#293820" : "#172018",
                      color: "white",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    {match.playerB}
                    <div style={{ fontSize: 11, marginTop: 6 }}>
                      ELEGIR
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!chosen}
                  onClick={() => registerPrediction(match.id)}
                  style={{
                    width: "100%",
                    padding: 13,
                    borderRadius: 9,
                    border: "none",
                    background: chosen ? "#b7e36b" : "#394238",
                    color: chosen ? "#14200e" : "#aab5a8",
                    fontWeight: 900,
                    cursor: chosen ? "pointer" : "not-allowed",
                  }}
                >
                  REGISTRAR PRONÓSTICO
                </button>

                {saved && (
                  <p
                    style={{
                      color: "#b7e36b",
                      fontSize: 13,
                      marginBottom: 0,
                      textAlign: "center",
                    }}
                  >
                    ✓ Pronóstico registrado: {saved.player}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div
          className="module-card"
          style={{ marginTop: 25 }}
        >
          <span className="nav-label">MI ACTIVIDAD</span>
          <h2 style={{ marginTop: 12 }}>Mis pronósticos</h2>
          <p>
            Pronósticos registrados en esta sesión:
            {" "}{registered.length}
          </p>

          {registered.length === 0 ? (
            <p style={{ color: "#9aabc1" }}>
              Todavía no registraste ningún pronóstico.
            </p>
          ) : (
            registered.map((item) => (
              <p key={item.matchId} style={{ color: "#b7e36b" }}>
                Encuentro {item.matchId}: {item.player}
              </p>
            ))
          )}
        </div>

        <p
          style={{
            color: "#879487",
            fontSize: 11,
            lineHeight: 1.6,
            marginTop: 25,
            textAlign: "center",
          }}
        >
          Versión demostrativa. Los encuentros y participantes son ficticios.
          No se realizan apuestas ni transacciones de dinero.
        </p>
      </section>
    </main>
  );
    }
