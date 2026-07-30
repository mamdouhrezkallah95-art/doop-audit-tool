import { useState, useRef, useCallback, useEffect } from "react";

// ── DOOP Brand ──────────────────────────────────────────────────────────────
const COLORS = {
  orange: "#E8551A",
  orangeDark: "#C44412",
  orangeLight: "#FF6A2F",
  navy: "#1B2D50",
  navyDark: "#0F1E35",
  navyLight: "#243D69",
  pink: "#F4ADB8",
  pinkLight: "#FDE8EC",
  gray50: "#F8F9FA",
  gray100: "#F0F2F5",
  gray200: "#E2E6EA",
  gray400: "#9BA3AF",
  gray600: "#4B5563",
  gray800: "#1F2937",
  white: "#FFFFFF",
  criticalBg: "#FEE2E2", criticalText: "#991B1B", criticalBorder: "#F87171",
  highBg: "#FEF3C7", highText: "#92400E", highBorder: "#FCD34D",
  mediumBg: "#FEF9C3", mediumText: "#854D0E", mediumBorder: "#FDE047",
  lowBg: "#DCFCE7", lowText: "#166534", lowBorder: "#86EFAC",
};

const LOGO_B64 = "data:image/png;base64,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";

// ── Full Audit Prompt ───────────────────────────────────────────────────────
const buildPrompt = (url) => `You are a Senior UI/UX Consultant, CRO Specialist, SEO Expert, and Digital Growth Strategist.

Perform a comprehensive professional website audit for: ${url}

Analyze as if preparing a consulting report for the CEO, Marketing Director, and Product Team.

---

# AUDIT FRAMEWORK

## 1. First Impression Analysis
Evaluate: Professionalism | Brand perception | Visual hierarchy | Design quality | Clarity of value proposition | Emotional impact
Score from 1-10. Be specific about what you see.

## 2. UI (User Interface) Review
Evaluate each with Findings | Issues | Recommendations:
- Color system | Typography | Button consistency | Visual hierarchy | Layout structure | White space usage | Accessibility | Design consistency
Score from 1-10.

## 3. UX (User Experience) Review
Evaluate each with Findings | Problems | Improvement recommendations:
- Ease of navigation | User journey | Menu structure | Information architecture | Content discoverability | Form usability | Contact accessibility | Friction points
Score from 1-10.

## 4. Mobile Experience
Review: Mobile responsiveness | Touch interactions | Mobile navigation | Readability | CTA visibility | Mobile conversion flow
Provide: Strengths | Weaknesses | Improvements
Score from 1-10.

## 5. Conversion Rate Optimization (CRO)
Analyze: Call-to-actions | Lead capture | Contact forms | Booking flow | WhatsApp integration | Conversion funnel | Trust elements | Conversion barriers
Identify: Lost opportunities | Quick wins | High-impact improvements
Score from 1-10.

## 6. Trust & Credibility Audit
Evaluate: Testimonials | Reviews | Case studies | Certifications | Social proof | Team presentation | Contact information | Security signals
Score from 1-10.

## 7. SEO & Content Audit
Analyze: Homepage optimization | Headings structure | Content quality | Internal linking | Metadata opportunities | Keyword targeting | Blog strategy
Provide: SEO opportunities | Missing content | Recommended pages
Score from 1-10.

## 8. Performance & Technical Review
Evaluate: Page speed indicators | Image optimization | Technical UX concerns | Loading experience | Core Web Vitals risks
Score from 1-10.

## 9. Competitor-Level Assessment
- How it compares to top competitors
- What makes it stronger
- What makes it weaker

## 10. Executive Summary

### Overall Website Score: X/100

### Top 10 Critical Issues (ranked by priority)
Use this exact table format:
| # | Issue | Severity | Business Impact | Recommendation | Expected Outcome |
|---|-------|----------|----------------|----------------|-----------------|

Severity must be one of: Critical | High | Medium | Low

### Top 10 Quick Wins (ranked by ease + impact)
Use this exact table format:
| # | Action | Effort | Expected Impact |
|---|--------|--------|----------------|

### Estimated Business Impact
Explain impact on: Lead generation | Conversion rate | User engagement | Brand perception | SEO visibility

---

OUTPUT RULES:
- Use markdown tables extensively throughout
- Every issue must have Severity (Critical/High/Medium/Low), Business Impact, Recommendation, Expected Outcome
- Be extremely specific — cite actual elements, URLs, text found on the page
- No generic advice — every point must be actionable and site-specific
- Lead with the score for each section`;

// ── Markdown Renderer ───────────────────────────────────────────────────────
function parseMd(text) {
  if (!text) return "";

  const lines = text.split("\n");
  let html = "";
  let inTable = false;
  let tableHeaders = [];
  let tableRows = [];
  let inList = false;

  const flushTable = () => {
    if (!tableHeaders.length) return;
    let t = `<table class="md-table"><thead><tr>`;
    tableHeaders.forEach(h => { t += `<th>${inline(h.trim())}</th>`; });
    t += `</tr></thead><tbody>`;
    tableRows.forEach(row => {
      t += `<tr>`;
      row.forEach((cell, ci) => {
        const c = cell.trim();
        const sevClass = ci === 1 || ci === 2 ? getSeverityClass(c) : "";
        t += `<td class="${sevClass}">${inline(c)}</td>`;
      });
      t += `</tr>`;
    });
    t += `</tbody></table>`;
    html += t;
    inTable = false; tableHeaders = []; tableRows = [];
  };

  const flushList = () => {
    if (inList) { html += `</ul>`; inList = false; }
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();

    // Table row
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushList();
      const cells = trimmed.slice(1, -1).split("|");
      const isSep = cells.every(c => /^[\s\-:]+$/.test(c));
      if (!inTable) {
        inTable = true;
        tableHeaders = cells;
      } else if (!isSep) {
        tableRows.push(cells);
      }
      return;
    }

    if (inTable) flushTable();

    // Headings
    if (trimmed.startsWith("### ")) {
      flushList();
      html += `<h3 class="md-h3">${inline(trimmed.slice(4))}</h3>`;
      return;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      html += `<h2 class="md-h2">${inline(trimmed.slice(3))}</h2>`;
      return;
    }
    if (trimmed.startsWith("# ")) {
      flushList();
      html += `<h1 class="md-h1">${inline(trimmed.slice(2))}</h1>`;
      return;
    }

    // HR
    if (/^---+$/.test(trimmed)) {
      flushList();
      html += `<hr class="md-hr"/>`;
      return;
    }

    // List item
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      if (!inList) { html += `<ul class="md-ul">`; inList = true; }
      html += `<li class="md-li">${inline(trimmed.slice(2))}</li>`;
      return;
    }

    flushList();

    // Empty line
    if (!trimmed) {
      html += `<div class="md-spacer"></div>`;
      return;
    }

    // Score line detection
    if (trimmed.match(/score[:\s]+\d+\s*\/\s*\d+/i)) {
      const m = trimmed.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) {
        const score = parseInt(m[1]);
        const max = parseInt(m[2]);
        const pct = Math.round((score / max) * 100);
        const color = pct >= 70 ? "#16a34a" : pct >= 50 ? "#d97706" : "#dc2626";
        html += `<div class="md-score" style="border-left:4px solid ${color}">
          <span class="md-score-label">${inline(trimmed.replace(/\d+\s*\/\s*\d+/, "").replace(/^score[:\s]*/i, "").trim() || "Score")}</span>
          <span class="md-score-val" style="color:${color}">${score} / ${max}</span>
          <div class="md-score-bar"><div style="width:${pct}%;background:${color}"></div></div>
        </div>`;
        return;
      }
    }

    html += `<p class="md-p">${inline(trimmed)}</p>`;
  });

  if (inTable) flushTable();
  if (inList) html += `</ul>`;

  return html;
}

function inline(t) {
  return t
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>');
}

function getSeverityClass(text) {
  const t = text.toLowerCase();
  if (t === "critical") return "sev-critical";
  if (t === "high") return "sev-high";
  if (t === "medium") return "sev-medium";
  if (t === "low") return "sev-low";
  return "";
}

// ── Main Component ──────────────────────────────────────────────────────────
export default function DoopAuditTool() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [view, setView] = useState("input"); // input | results | history
  const [currentUrl, setCurrentUrl] = useState("");
  const [selectedHistory, setSelectedHistory] = useState(null);
  const resultRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollTop = resultRef.current.scrollHeight;
    }
  }, [result]);

  const [fetchStatus, setFetchStatus] = useState(""); // "fetching" | "fetched" | "fallback"

  const runAudit = useCallback(async () => {
    if (!url.trim()) return;
    if (abortRef.current) abortRef.current.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    setLoading(true);
    setResult("");
    setError("");
    setFetchStatus("fetching");
    setCurrentUrl(url.trim());
    setView("results");

    // Step 1 — fetch real HTML
    let html = null;
    try {
      html = await fetchSiteHTML(url.trim());
    } catch {}
    setFetchStatus(html ? "fetched" : "fallback");

    let fullText = "";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 8000,
          stream: true,
          messages: buildMessages(url.trim(), html),
        }),
      });

      if (!res.ok) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e?.error?.message || `HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value);
        for (const line of chunk.split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === "content_block_delta" && parsed.delta?.text) {
              fullText += parsed.delta.text;
              setResult(fullText);
            }
          } catch {}
        }
      }

      if (fullText) {
        const entry = {
          id: Date.now(), url: url.trim(),
          date: new Date().toLocaleString(),
          result: fullText,
          codeAudit: !!html,
        };
        setHistory(prev => [entry, ...prev.slice(0, 19)]);
      }
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);

// ── Fetch real HTML via CORS proxy ─────────────────────────────────────────
const fetchSiteHTML = async (targetUrl) => {
  const proxies = [
    `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`,
    `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`,
    `https://thingproxy.freeboard.io/fetch/${targetUrl}`,
  ];
  for (const proxy of proxies) {
    try {
      const res = await fetch(proxy, { signal: AbortSignal.timeout(15000) });
      if (!res.ok) continue;
      let html;
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        html = data.contents || data.body || data;
      } else {
        html = await res.text();
      }
      if (typeof html === "string" && html.length > 500) return html;
    } catch {}
  }
  return null;
};

  const buildMessages = (url, html) => {
    const base = buildPrompt(url);
    if (!html) return [{ role: "user", content: base }];
    // Trim to ~60K chars to stay within token budget
    const trimmed = html.length > 60000 ? html.slice(0, 60000) + "\n<!-- [HTML truncated at 60K chars] -->" : html;
    return [{
      role: "user",
      content: `${base}

---

## ACTUAL LIVE HTML SOURCE CODE
The following is the real fetched HTML from the live website. Base ALL findings on this actual code — do NOT guess or use generic advice. Cite specific lines, attributes, URLs, tag content, and values you find in the code.

\`\`\`html
${trimmed}
\`\`\`

Now perform the full audit above based strictly on this actual code.`,
    }];
  };

  const buildReportHTML = (content, siteUrl, date) => `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<title>Website Audit — ${siteUrl}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Arial,sans-serif;font-size:13px;color:#1f2937;background:#fff}
  .cover{background:#1B2D50;color:white;padding:48px 40px 36px}
  .cover-top{display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:20px;border-bottom:2px solid rgba(232,85,26,0.6)}
  .cover-logo{height:48px;background:white;padding:6px 10px;border-radius:8px}
  .cover-brand{font-size:13px;color:#94a3b8;letter-spacing:0.1em;font-weight:700;text-transform:uppercase}
  .cover h1{font-size:30px;font-weight:700;margin:0 0 10px}
  .cover .accent{color:#E8551A;font-size:20px;font-weight:700;margin-bottom:8px}
  .cover .meta{color:#94a3b8;font-size:13px;line-height:1.8}
  .print-btn{display:inline-block;margin-top:20px;background:#E8551A;color:white;padding:10px 22px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;border:none;letter-spacing:0.03em}
  .body{padding:32px 40px 48px}
  h1.md-h1{font-size:19px;color:#1B2D50;border-bottom:3px solid #E8551A;padding-bottom:7px;margin:32px 0 14px}
  h2.md-h2{font-size:15px;color:#1B2D50;margin:20px 0 8px;font-weight:700}
  h3.md-h3{font-size:13px;color:#E8551A;margin:14px 0 6px;font-weight:700}
  .md-p{margin:5px 0;line-height:1.7;font-size:13px}
  .md-hr{border:none;border-top:1px solid #e2e8f0;margin:18px 0}
  .md-spacer{height:5px}
  .md-ul{padding-left:20px;margin:6px 0}
  .md-li{margin:4px 0;font-size:13px;line-height:1.6}
  .md-table{width:100%;border-collapse:collapse;margin:12px 0;font-size:12px}
  .md-table th{background:#1B2D50;color:white;padding:9px 10px;text-align:left;font-size:12px}
  .md-table td{border:1px solid #e2e8f0;padding:8px 10px;vertical-align:top;font-size:12px;line-height:1.55}
  .md-table tr:nth-child(even) td{background:#f8fafc}
  .sev-critical{background:#fee2e2!important;color:#991b1b;font-weight:700;text-align:center}
  .sev-high{background:#fef3c7!important;color:#92400e;font-weight:700;text-align:center}
  .sev-medium{background:#fef9c3!important;color:#854d0e;font-weight:700;text-align:center}
  .sev-low{background:#dcfce7!important;color:#166534;font-weight:700;text-align:center}
  .md-score{display:flex;align-items:center;gap:14px;background:#EEF2FF;border-radius:8px;padding:12px 16px;margin:14px 0;border-left:4px solid #1B2D50}
  .md-score-label{font-size:13px;font-weight:600;color:#1B2D50;flex:1}
  .md-score-val{font-size:22px;font-weight:700;min-width:60px;text-align:right}
  .md-score-bar{width:90px;height:8px;background:#e2e8f0;border-radius:4px;overflow:hidden}
  .md-score-bar div{height:100%;border-radius:4px}
  code{background:#f1f5f9;padding:1px 5px;border-radius:3px;font-size:11px}
  .footer{background:#f8f9fa;border-top:2px solid #e2e8f0;padding:16px 40px;display:flex;justify-content:space-between;font-size:11px;color:#9ba3af;margin-top:40px}
  @media print{
    body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .print-btn{display:none}
    .cover{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  }
</style></head><body>
<div class="cover">
  <div class="cover-top">
    <img class="cover-logo" src="${LOGO_B64}" alt="DOOP">
    <span class="cover-brand">Website Audit Intelligence</span>
  </div>
  <h1>Comprehensive Website Audit Report</h1>
  <div class="accent">${siteUrl}</div>
  <div class="meta">Generated: ${date}<br>Prepared by: DOOP GROUP | doopgroups.com</div>
  <button class="print-btn" onclick="window.print()">🖨 Print / Save as PDF</button>
</div>
<div class="body">${parseMd(content)}</div>
<div class="footer"><span>© DOOP GROUP — doopgroups.com</span><span>Confidential — Internal Use Only</span></div>
</body></html>`;

  const downloadReport = () => {
    const content = view === "history" && selectedHistory ? selectedHistory.result : result;
    const siteUrl = view === "history" && selectedHistory ? selectedHistory.url : currentUrl;
    const date = view === "history" && selectedHistory ? selectedHistory.date : new Date().toLocaleString();
    const domain = siteUrl.replace(/^https?:\/\//, "").replace(/\//g, "-").slice(0, 40);

    const html = buildReportHTML(content, siteUrl, date);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `audit-${domain}-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const displayResult = view === "history" && selectedHistory ? selectedHistory.result : result;
  const displayUrl = view === "history" && selectedHistory ? selectedHistory.url : currentUrl;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: COLORS.gray50, display: "flex", flexDirection: "column" }}>

      {/* Print styles */}
      <style>{`
        .md-h1 { font-size: 20px; font-weight: 700; color: ${COLORS.navy}; border-bottom: 3px solid ${COLORS.orange}; padding-bottom: 6px; margin: 28px 0 12px; }
        .md-h2 { font-size: 16px; font-weight: 600; color: ${COLORS.navy}; margin: 20px 0 8px; }
        .md-h3 { font-size: 14px; font-weight: 600; color: ${COLORS.orange}; margin: 14px 0 6px; }
        .md-p { margin: 5px 0; line-height: 1.65; color: ${COLORS.gray800}; font-size: 13px; }
        .md-hr { border: none; border-top: 1px solid ${COLORS.gray200}; margin: 16px 0; }
        .md-spacer { height: 6px; }
        .md-ul { padding-left: 20px; margin: 6px 0; }
        .md-li { margin: 4px 0; font-size: 13px; color: ${COLORS.gray800}; line-height: 1.6; }
        .md-table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 12px; }
        .md-table th { background: ${COLORS.navy}; color: white; padding: 8px 10px; text-align: left; font-size: 12px; }
        .md-table td { border: 1px solid ${COLORS.gray200}; padding: 7px 10px; vertical-align: top; font-size: 12px; line-height: 1.5; }
        .md-table tr:nth-child(even) td { background: ${COLORS.gray50}; }
        .sev-critical { background: ${COLORS.criticalBg} !important; color: ${COLORS.criticalText}; font-weight: 700; text-align: center; }
        .sev-high { background: ${COLORS.highBg} !important; color: ${COLORS.highText}; font-weight: 700; text-align: center; }
        .sev-medium { background: ${COLORS.mediumBg} !important; color: ${COLORS.mediumText}; font-weight: 700; text-align: center; }
        .sev-low { background: ${COLORS.lowBg} !important; color: ${COLORS.lowText}; font-weight: 700; text-align: center; }
        .md-score { display: flex; align-items: center; gap: 16px; background: #EEF2FF; border-radius: 8px; padding: 12px 16px; margin: 14px 0; }
        .md-score-label { font-size: 13px; font-weight: 600; color: ${COLORS.navy}; flex: 1; }
        .md-score-val { font-size: 22px; font-weight: 700; min-width: 64px; text-align: right; }
        .md-score-bar { width: 100px; height: 8px; background: ${COLORS.gray200}; border-radius: 4px; overflow: hidden; }
        .md-score-bar div { height: 100%; border-radius: 4px; transition: width 0.4s; }
        .md-table code { background: #f1f5f9; padding: 1px 5px; border-radius: 3px; font-size: 11px; }
        .pulse { animation: pulse 1.5s infinite; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: ${COLORS.gray100}; } ::-webkit-scrollbar-thumb { background: ${COLORS.gray400}; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <div style={{ background: COLORS.white, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", borderBottom: `3px solid ${COLORS.orange}`, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={LOGO_B64} alt="DOOP" style={{ height: 36, objectFit: "contain" }} />
          <div style={{ borderLeft: `2px solid ${COLORS.gray200}`, paddingLeft: 14 }}>
            <div style={{ color: COLORS.navy, fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>Website Audit</div>
            <div style={{ color: COLORS.orange, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Intelligence Tool</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["input", "results", "history"].map(v => (
            <button key={v} onClick={() => { if (v !== "history" || history.length) setView(v); }}
              style={{ background: view === v ? COLORS.navy : COLORS.gray100, color: view === v ? "white" : COLORS.gray600, border: `1px solid ${view === v ? COLORS.navy : COLORS.gray200}`, borderRadius: 7, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}>
              {v === "history" ? `History (${history.length})` : v === "results" ? "Results" : "New Audit"}
            </button>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px", gap: 14, overflow: "hidden" }}>

        {/* Input Panel */}
        {view === "input" && (
          <div style={{ maxWidth: 680, margin: "40px auto", width: "100%" }}>
            <div style={{ background: COLORS.white, borderRadius: 16, padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: `1px solid ${COLORS.gray200}` }}>
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.orange, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>DOOP GROUP</div>
                <h2 style={{ margin: "0 0 8px", color: COLORS.navy, fontSize: 24, fontWeight: 700 }}>Website Audit Intelligence</h2>
                <p style={{ color: COLORS.gray400, fontSize: 13, margin: 0 }}>Comprehensive 10-section professional audit — UI, UX, CRO, SEO, Trust & more</p>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: COLORS.gray600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Website URL</label>
                <input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && runAudit()}
                  placeholder="https://example.com"
                  style={{ width: "100%", padding: "13px 16px", border: `2px solid ${COLORS.gray200}`, borderRadius: 10, fontSize: 14, outline: "none", transition: "border-color 0.2s", boxSizing: "border-box", color: COLORS.navy, fontFamily: "Arial" }}
                  onFocus={e => e.target.style.borderColor = COLORS.orange}
                  onBlur={e => e.target.style.borderColor = COLORS.gray200}
                />
              </div>

              <button onClick={runAudit} disabled={loading || !url.trim()}
                style={{ width: "100%", padding: "14px", background: url.trim() ? `linear-gradient(135deg, ${COLORS.orange} 0%, ${COLORS.orangeDark} 100%)` : COLORS.gray200, color: url.trim() ? "white" : COLORS.gray400, border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: url.trim() ? "pointer" : "not-allowed", transition: "all 0.2s", boxShadow: url.trim() ? "0 4px 16px rgba(232,85,26,0.35)" : "none", letterSpacing: "0.03em" }}>
                {loading ? "⟳ Running Audit..." : "▶  Run Audit"}
              </button>

              {error && (
                <div style={{ marginTop: 14, background: COLORS.criticalBg, border: `1px solid ${COLORS.criticalBorder}`, borderRadius: 8, padding: "10px 14px", color: COLORS.criticalText, fontSize: 13 }}>
                  ⚠ {error}
                </div>
              )}

              <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
                {["First Impression", "UI / UX", "Mobile", "CRO", "Trust & SEO"].map(item => (
                  <div key={item} style={{ background: COLORS.gray50, borderRadius: 8, padding: "10px 8px", textAlign: "center", border: `1px solid ${COLORS.gray200}` }}>
                    <div style={{ fontSize: 10, color: COLORS.gray400, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results Panel */}
        {view === "results" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, overflow: "hidden" }}>
            {/* Toolbar */}
            <div style={{ background: COLORS.white, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", border: `1px solid ${COLORS.gray200}`, flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {loading && <div className="spin" style={{ width: 16, height: 16, border: `2px solid ${COLORS.orange}`, borderTopColor: "transparent", borderRadius: "50%" }} />}
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{displayUrl || "Audit Results"}</div>
                  {loading && fetchStatus === "fetching" && <div className="pulse" style={{ fontSize: 11, color: COLORS.orange, fontWeight: 600 }}>① جاري جلب كود الموقع...</div>}
                  {loading && fetchStatus === "fetched" && <div className="pulse" style={{ fontSize: 11, color: "#16a34a", fontWeight: 600 }}>② تحليل الكود الفعلي للموقع...</div>}
                  {loading && fetchStatus === "fallback" && <div className="pulse" style={{ fontSize: 11, color: COLORS.gray400, fontWeight: 600 }}>② تحليل تجريبي (تعذّر جلب الكود)...</div>}
                  {!loading && result && fetchStatus === "fetched" && <div style={{ fontSize: 11, color: "#16a34a", fontWeight: 700 }}>✓ تدقيق مبني على الكود الفعلي للموقع</div>}
                  {!loading && result && fetchStatus === "fallback" && <div style={{ fontSize: 11, color: COLORS.gray400, fontWeight: 600 }}>⚠ تدقيق تجريبي — الموقع منع الجلب المباشر</div>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {displayResult && (
                  <button onClick={downloadReport}
                    style={{ background: COLORS.orange, color: "white", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                    📥 Download PDF
                  </button>
                )}
                <button onClick={() => { setView("input"); setUrl(""); }}
                  style={{ background: COLORS.orange, color: "white", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  + New Audit
                </button>
              </div>
            </div>

            {/* Report content */}
            <div ref={resultRef} style={{ flex: 1, overflowY: "auto", background: COLORS.white, borderRadius: 12, padding: "24px 28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid ${COLORS.gray200}` }}>
              {!displayResult && !loading && (
                <div style={{ textAlign: "center", padding: "60px 20px", color: COLORS.gray400 }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
                  <p style={{ fontSize: 14 }}>Enter a URL and click Run Audit to start</p>
                </div>
              )}
              {loading && !displayResult && (
                <div style={{ textAlign: "center", padding: "60px 20px" }}>
                  <div className="spin" style={{ width: 40, height: 40, border: `4px solid ${COLORS.gray200}`, borderTopColor: COLORS.orange, borderRadius: "50%", margin: "0 auto 20px" }} />
                  {fetchStatus === "fetching" && (
                    <>
                      <p style={{ color: COLORS.navy, fontSize: 15, fontWeight: 700, marginBottom: 6 }}>① جاري جلب كود الموقع...</p>
                      <p style={{ color: COLORS.gray400, fontSize: 13 }}>{url}</p>
                    </>
                  )}
                  {(fetchStatus === "fetched" || fetchStatus === "fallback") && (
                    <>
                      <p style={{ color: COLORS.navy, fontSize: 15, fontWeight: 700, marginBottom: 6 }}>
                        {fetchStatus === "fetched" ? "② تحليل الكود الفعلي..." : "② تحليل الموقع..."}
                      </p>
                      {fetchStatus === "fetched" && (
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#dcfce7", color: "#166534", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                          ✓ تم جلب الكود — تدقيق دقيق جاري
                        </div>
                      )}
                      {fetchStatus === "fallback" && (
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: COLORS.gray100, color: COLORS.gray600, borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600, marginBottom: 8 }}>
                          ⚠ تعذّر جلب الكود — تحليل تجريبي
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
              {displayResult && (
                <div dangerouslySetInnerHTML={{ __html: parseMd(displayResult) }} />
              )}
              {loading && displayResult && (
                <div className="pulse" style={{ height: 3, background: COLORS.orange, borderRadius: 2, marginTop: 16 }} />
              )}
            </div>
          </div>
        )}

        {/* History Panel */}
        {view === "history" && (
          <div style={{ display: "flex", gap: 14, flex: 1, overflow: "hidden" }}>
            {/* Sidebar */}
            <div style={{ width: 240, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, overflowY: "auto" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gray400, textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 2px" }}>Past Audits</div>
              {history.length === 0 ? (
                <div style={{ background: COLORS.white, borderRadius: 10, padding: 20, textAlign: "center", color: COLORS.gray400, fontSize: 13, border: `1px solid ${COLORS.gray200}` }}>No audits yet</div>
              ) : history.map(h => (
                <div key={h.id} onClick={() => setSelectedHistory(h)}
                  style={{ background: COLORS.white, borderRadius: 10, padding: "12px 14px", cursor: "pointer", border: `2px solid ${selectedHistory?.id === h.id ? COLORS.orange : COLORS.gray200}`, boxShadow: selectedHistory?.id === h.id ? `0 0 0 1px ${COLORS.orange}20` : "0 1px 4px rgba(0,0,0,0.05)", transition: "all 0.15s" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.url.replace(/^https?:\/\//, "")}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray400, marginTop: 2 }}>{h.date}</div>
                  {h.codeAudit && <div style={{ fontSize: 10, color: "#16a34a", fontWeight: 700, marginTop: 3 }}>✓ كود فعلي</div>}
                  {h.codeAudit === false && <div style={{ fontSize: 10, color: COLORS.gray400, fontWeight: 600, marginTop: 3 }}>⚠ تجريبي</div>}
                </div>
              ))}
            </div>

            {/* Selected report */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
              {selectedHistory ? (
                <>
                  <div style={{ background: COLORS.white, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", border: `1px solid ${COLORS.gray200}`, flexShrink: 0 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{selectedHistory.url}</div>
                      <div style={{ fontSize: 11, color: COLORS.gray400 }}>{selectedHistory.date}</div>
                    </div>
                    <button onClick={downloadReport}
                      style={{ background: COLORS.orange, color: "white", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                      📥 Download PDF
                    </button>
                  </div>
                  <div style={{ flex: 1, overflowY: "auto", background: COLORS.white, borderRadius: 12, padding: "24px 28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid ${COLORS.gray200}` }}>
                    <div dangerouslySetInnerHTML={{ __html: parseMd(selectedHistory.result) }} />
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, background: COLORS.white, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${COLORS.gray200}`, color: COLORS.gray400, fontSize: 14 }}>
                  Select an audit from the left to view it
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ background: COLORS.navyDark, padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>© DOOP GROUP — doopgroups.com</span>
        <span style={{ color: COLORS.orange, fontSize: 11, fontWeight: 600 }}>Confidential — Internal Use Only</span>
      </div>
    </div>
  );
}
