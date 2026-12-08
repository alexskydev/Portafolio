/** Print/preview stylesheet for the CV HTML blob. Kept separate for readability. */
export const CV_PRINT_STYLES = `
  :root {
    --em: #d946ef;
    --em-soft: #fdf4ff;
    --em-deep: #a21caf;
    --text: #1e293b;
    --soft: #475569;
    --muted: #64748b;
    --line: #cbd5e1;
    --chip: #e2e8f0;
    --chip-text: #475569;
    --page: #fff;
    --bg: #f1f5f9;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: Inter, Segoe UI, system-ui, -apple-system, sans-serif;
    color: var(--text);
    background: var(--bg);
  }
  .toolbar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.75rem 1rem;
    padding: 0.85rem 1rem;
    background: #f8fafc;
    border-bottom: 1px solid #e2e8f0;
  }
  .download-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    border: 0;
    padding: 0.55rem 1.1rem;
    border-radius: 999px;
    background: linear-gradient(135deg, #e879f9, var(--em) 45%, #c026d3);
    color: #fff;
    font: 600 0.92rem Inter, Segoe UI, sans-serif;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(217, 70, 239, 0.28);
  }
  .download-btn:hover { filter: brightness(1.05); }
  .hint { color: var(--muted); font-size: 0.82rem; }
  .sheet {
    max-width: 210mm;
    margin: 1.25rem auto 2rem;
    padding: 18mm 16mm;
    background: var(--page);
    box-shadow: 0 10px 40px rgba(15, 23, 42, 0.08);
  }
  .hero {
    display: flex;
    gap: 1.15rem;
    align-items: center;
    padding-bottom: 0.95rem;
    margin-bottom: 1.1rem;
    border-bottom: 2.5px solid var(--em);
  }
  .photo {
    width: 118px;
    height: 118px;
    border-radius: 999px;
    object-fit: cover;
    border: 2px solid color-mix(in srgb, var(--em) 35%, transparent);
    flex-shrink: 0;
  }
  h1 {
    margin: 0;
    font-size: 1.85rem;
    letter-spacing: -0.02em;
    color: #0f172a;
  }
  .role {
    margin: 0.25rem 0 0;
    color: var(--em);
    font-size: 1.05rem;
    font-weight: 700;
  }
  .stack {
    margin: 0.15rem 0 0;
    color: var(--muted);
    font-size: 0.78rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    margin-top: 0.65rem;
    font-size: 0.72rem;
    color: var(--muted);
  }
  .contacts span { white-space: nowrap; }
  h2 {
    margin: 0 0 0.7rem;
    color: var(--em);
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border-bottom: 1px solid var(--em);
    padding-bottom: 0.35rem;
  }
  h3 {
    margin: 0;
    font-size: 0.92rem;
    color: #0f172a;
  }
  h4 {
    margin: 0;
    font-size: 0.8rem;
    color: #0f172a;
  }
  .section { margin-bottom: 1.15rem; }
  .body { margin: 0 0 0.45rem; font-size: 0.78rem; line-height: 1.55; color: var(--soft); }
  .body.soft { color: var(--muted); }
  .label { color: #334155; font-weight: 700; }
  .entry { margin-bottom: 0.95rem; }
  .entry-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.35rem 1rem;
    align-items: flex-start;
    margin-bottom: 0.2rem;
  }
  .aside {
    display: grid;
    justify-items: end;
    gap: 0.08rem;
    text-align: right;
  }
  .company {
    margin: 0.12rem 0 0;
    color: var(--em);
    font-size: 0.78rem;
    font-weight: 650;
  }
  .role-right {
    margin: 0;
    font-size: 0.7rem;
    white-space: nowrap;
  }
  .period {
    color: #334155;
    font-size: 0.72rem;
    font-weight: 650;
  }
  .duration, .meta-line {
    color: var(--muted);
    font-size: 0.68rem;
    margin: 0.1rem 0 0;
  }
  .italic {
    margin: 0.35rem 0 0.45rem;
    color: var(--muted);
    font-size: 0.76rem;
    font-style: italic;
    line-height: 1.5;
  }
  .group {
    margin: 0.55rem 0 0.2rem;
    color: #64748b;
    font-size: 0.68rem;
    font-weight: 750;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .bullets {
    list-style: none;
    margin: 0.1rem 0 0.45rem;
    padding: 0;
  }
  .bullets li {
    position: relative;
    padding-left: 0.9rem;
    margin-bottom: 0.18rem;
    color: var(--soft);
    font-size: 0.74rem;
    line-height: 1.45;
  }
  .bullets li::before {
    content: "▹";
    position: absolute;
    left: 0;
    top: 0;
    color: var(--em);
    font-weight: 700;
  }
  .skills {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.35rem;
    align-items: start;
  }
  .skills-col {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }
  .skill-title {
    margin: 0 0 0.15rem;
    color: var(--em);
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .skill-items {
    margin: 0;
    color: var(--muted);
    font-size: 0.7rem;
    line-height: 1.45;
  }
  .chips, .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.28rem;
    margin: 0.35rem 0 0.4rem;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 0.1rem 0.4rem;
    border-radius: 4px;
    background: var(--chip);
    color: var(--chip-text);
    font-size: 0.62rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .chip.plain { font-family: inherit; font-size: 0.68rem; }
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 0.12rem 0.45rem;
    border-radius: 4px;
    background: color-mix(in srgb, var(--em) 16%, white);
    color: var(--em-deep);
    font-size: 0.62rem;
    font-weight: 650;
  }
  .status {
    display: inline-flex;
    margin: 0.25rem 0 0.35rem;
    padding: 0.12rem 0.45rem;
    border-radius: 4px;
    background: color-mix(in srgb, var(--em) 14%, white);
    color: var(--em-deep);
    font-size: 0.62rem;
    font-weight: 650;
  }
  .split {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 1.25rem;
    align-items: start;
  }
  .cert { margin-bottom: 0.7rem; }
  .cert .company { margin-top: 0.1rem; }
  @media (max-width: 820px) {
    .sheet { margin: 0; box-shadow: none; padding: 1.1rem; }
    .skills, .split { grid-template-columns: 1fr; }
    .hero { flex-direction: column; align-items: flex-start; }
  }
  @media print {
    body { background: #fff; }
    .toolbar { display: none !important; }
    .sheet {
      margin: 0;
      padding: 10mm 12mm;
      box-shadow: none;
      max-width: none;
    }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
`;
