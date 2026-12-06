
"use client";

import { useState } from "react";

const matches = [
  {
    id: 1,
    title: "Desafío de Trinquete",
    players: "Primera categoría",
    location: "Argentina",
    category: "DESTACADO",
    status: "REPETICIÓN",
    video: "https://www.youtube.com/embed/videoseries?list=PL",
    description: "Partido destacado de pelota paleta.",
  },
  {
    id: 2,
    title: "Pelota Paleta Argentina",
    players: "Encuentros nacionales",
    location: "Argentina",
    category: "TORNEOS",
    status: "REPETICIÓN",
    video: "https://www.youtube.com/embed/videoseries?list=PL",
    description: "Encuentros y competencias de pelota paleta.",
  },
  {
    id: 3,
    title: "Especial Pelotaris",
    players: "Pelota profesional",
    location: "Argentina",
    category: "ESPECIAL",
    status: "REPETICIÓN",
    video: "https://www.youtube.com/embed/videoseries?list=PL",
    description: "Contenido audiovisual de nuestro deporte.",
  },
];

export default function StreamingPage() {
  const [selected, setSelected] = useState(matches[0]);
  const [filter, setFilter] = useState("TODOS");

  const filteredMatches =
    filter === "TODOS"
      ? matches
      : matches.filter((match) => match.category === filter);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b100e",
        color: "#f4f5f2",
        padding: "24px 18px 60px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "auto" }}>

        {/* NAVEGACIÓN */}

        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "45px",
          }}
        >
          <a
            href="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "23px",
              fontWeight: 900,
            }}
          >
            PALETA<span style={{ color: "#b6ed55" }}>PRO</span>
          </a>

          <a
            href="/"
            style={{
              color: "#b6ed55",
              textDecoration: "none",
              fontSize: "13px",
            }}
          >
            ← VOLVER AL INICIO
          </a>
        </nav>

        {/* ENCABEZADO */}

        <section style={{ marginBottom: "32px" }}>
          <div
            style={{
              color: "#b6ed55",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "3px",
              marginBottom: "12px",
            }}
          >
            PALETAPRO ORIGINALS
          </div>

          <h1
            style={{
              fontSize: "clamp(38px, 7vw, 65px)",
              lineHeight: 1,
              margin: "0 0 15px",
              fontWeight: 900,
            }}
          >
            PALETA<span style={{ color: "#b6ed55" }}> LIVE</span>
          </h1>

          <p style={{ color: "#9da9a0", fontSize: "15px" }}>
            La pasión de la pelota paleta, en vivo y en cualquier lugar.
          </p>
        </section>

        {/* INDICADORES */}

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "25px",
          }}
        >
          <span style={tagStyle}>
            <span style={{ color: "#ff4545" }}>●</span> SEÑAL DEMO
          </span>
          <span style={tagStyle}>🏓 PELOTA PALETA</span>
          <span style={tagStyle}>🇦🇷 ARGENTINA</span>
        </div>

        {/* REPRODUCTOR */}

        <section
          style={{
            background: "#151d18",
            border: "1px solid #29352c",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "35px",
          }}
        >
          <div
            style={{
              background: "#080c0a",
              aspectRatio: "16 / 9",
              position: "relative",
            }}
          >
            <iframe
              key={selected.id}
              src={selected.video}
              title={selected.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                border: 0,
                position: "absolute",
                inset: 0,
              }}
            />
          </div>

          <div style={{ padding: "20px" }}>
            <div
              style={{
                color: "#b6ed55",
                fontSize: "11px",
                fontWeight: 800,
                marginBottom: "8px",
              }}
            >
              {selected.category} · {selected.status}
            </div>

            <h2 style={{ margin: "0 0 8px", fontSize: "24px" }}>
              {selected.title}
            </h2>

            <p style={{ color: "#9da9a0", margin: 0 }}>
              {selected.description}
            </p>

            <div style={{ color: "#758078", fontSize: "12px", marginTop: "12px" }}>
              {selected.players} · {selected.location}
            </div>
          </div>
        </section>

        {/* FILTROS */}

        <section>
          <h2 style={{ fontSize: "25px", marginBottom: "18px" }}>
            Explorá los encuentros
          </h2>

          <div
            style={{
              display: "flex",
              gap: "9px",
              flexWrap: "wrap",
              marginBottom: "22px",
            }}
          >
            {["TODOS", "DESTACADO", "TORNEOS", "ESPECIAL"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                style={{
                  padding: "11px 17px",
                  borderRadius: "30px",
                  border: "1px solid #344238",
                  background: filter === item ? "#b6ed55" : "#151d18",
                  color: filter === item ? "#10160f" : "#dce3dc",
                  fontWeight: 800,
                  fontSize: "11px",
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {/* PARTIDOS */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "17px",
            }}
          >
            {filteredMatches.map((match) => (
              <button
                key={match.id}
                onClick={() => setSelected(match)}
                style={{
                  textAlign: "left",
                  padding: "20px",
                  borderRadius: "13px",
                  border:
                    selected.id === match.id
                      ? "1px solid #b6ed55"
                      : "1px solid #29352c",
                  background: "#151d18",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "#b6ed55",
                    fontWeight: 800,
                    marginBottom: "14px",
                  }}
                >
                  🏓 {match.category}
                </div>

                <h3 style={{ fontSize: "19px", margin: "0 0 10px" }}>
                  {match.title}
                </h3>

                <p style={{ color: "#9da9a0", fontSize: "13px" }}>
                  {match.players}
                </p>

                <div
                  style={{
                    color: "#b6ed55",
                    fontSize: "12px",
                    fontWeight: 800,
                    marginTop: "17px",
                  }}
                >
                  ▶ VER EN REPRODUCTOR
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* PIE */}

        <footer
          style={{
            borderTop: "1px solid #29352c",
            marginTop: "55px",
            paddingTop: "25px",
            color: "#758078",
            fontSize: "12px",
          }}
        >
          PALETAPRO LIVE · TRADICIÓN QUE SE TRANSMITE.
        </footer>
      </div>
    </main>
  );
}

const tagStyle = {
  background: "#18221b",
  border: "1px solid #29382c",
  borderRadius: "30px",
  padding: "9px 13px",
  fontSize: "11px",
  fontWeight: 800,
  color: "#dce3dc",
};
          
