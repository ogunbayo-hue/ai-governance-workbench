(function () {
  const STORAGE_KEY = "aig_workbench_state_v1";
  const D = window.AIG_DATA;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.iso42001) parsed.iso42001 = D.defaultIso42001.map(x => ({ ...x }));
        if (!parsed.systemInventory) parsed.systemInventory = D.defaultSystemInventory.map(x => ({ ...x }));
        if (!parsed.vendorChecklist) parsed.vendorChecklist = D.defaultVendorChecklist.map(x => ({ ...x }));
        if (!parsed.lifecyclePack) parsed.lifecyclePack = {
          systemName: D.defaultLifecyclePack.systemName,
          artifacts: D.defaultLifecyclePack.artifacts.map(x => ({ ...x }))
        };
        if (!parsed.interviewPrep) parsed.interviewPrep = {
          pitch: "I have a background in [risk / compliance / privacy / ops / tech] and focused on AI governance because teams are adopting AI faster than their controls. I built an offline AI Governance Workbench with hands-on artifacts mapped to NIST AI RMF 1.0/2.0, the EU AI Act, and ISO 42001—including a full HR AI Risk Assessment, Governance Charter, and Risk & Control Efficacy Register. I'm looking for a role where I can help teams ship AI safely without slowing down the business.",
          walkthrough: "1. Context & Tiering: I start with TalentFlow Ranker v2.1, an AI hiring tool classified as High-Risk under EU AI Act Annex III.\n2. Risks & Failure Modes: I mapped bias/disparate impact, lack of explainability, and third-party LLM data leakage.\n3. Controls & Efficacy Tests: I paired each risk with concrete controls—pre-launch 4/5ths fairness testing, human-in-the-loop override tracking (NIST MEASURE 3.3), and vendor zero-data-retention checks.\n4. Governance Outcome: Everything rolls into a Risk & Control Register with residual risk acceptance and quarterly monitoring.",
          practiced: {},
          notes: {},
          revealed: {}
        };
        return parsed;
      }
    } catch (e) {}
    return {
      sprintChecks: {},
      euTier: "High-Risk",
      euChecks: {},
      riskAssessment: { ...D.defaultRiskAssessment },
      charter: { ...D.defaultCharter },
      failures: [...D.defaultFailures],
      register: [...D.defaultRegister],
      iso42001: D.defaultIso42001.map(x => ({ ...x })),
      systemInventory: D.defaultSystemInventory.map(x => ({ ...x })),
      vendorChecklist: D.defaultVendorChecklist.map(x => ({ ...x })),
      lifecyclePack: {
        systemName: D.defaultLifecyclePack.systemName,
        artifacts: D.defaultLifecyclePack.artifacts.map(x => ({ ...x }))
      },
      interviewPrep: {
        pitch: "I have a background in [risk / compliance / privacy / ops / tech] and focused on AI governance because teams are adopting AI faster than their controls. I built an offline AI Governance Workbench with hands-on artifacts mapped to NIST AI RMF 1.0/2.0, the EU AI Act, and ISO 42001—including a full HR AI Risk Assessment, Governance Charter, and Risk & Control Efficacy Register. I'm looking for a role where I can help teams ship AI safely without slowing down the business.",
        walkthrough: "1. Context & Tiering: I start with TalentFlow Ranker v2.1, an AI hiring tool classified as High-Risk under EU AI Act Annex III.\n2. Risks & Failure Modes: I mapped bias/disparate impact, lack of explainability, and third-party LLM data leakage.\n3. Controls & Efficacy Tests: I paired each risk with concrete controls—pre-launch 4/5ths fairness testing, human-in-the-loop override tracking (NIST MEASURE 3.3), and vendor zero-data-retention checks.\n4. Governance Outcome: Everything rolls into a Risk & Control Register with residual risk acceptance and quarterly monitoring.",
        practiced: {},
        notes: {},
        revealed: {}
      },
      notes: ""
    };
  }

  let state = loadState();
  let currentView = "overview";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const el = document.getElementById("save-indicator");
      if (el) {
        el.textContent = "Saved locally " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    } catch (e) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  const VIEW_TITLES = {
    overview: "Overview & Governance Maturity",
    sprint: "10-Day AI Governance Skill Sprint",
    nist: "NIST AI RMF, IR 8605 Security & ISO 42119-3",
    "mit-risks": "MIT AI Risk Repository (airisk.mit.edu)",
    industries: "Laws & Frameworks by Industry",
    "risk-assessment": "Work Product: AI Risk Assessment",
    "governance-template": "Work Product: AI Governance Charter",
    "eu-checklist": "Work Product: EU AI Act Compliance Checklist",
    "iso-42001": "Work Product: ISO/IEC 42001 Readiness & Statement of Applicability",
    "vendor-inventory": "Work Product: Vendor AI Due Diligence & System Inventory",
    failures: "Work Product: AI Failure Case Analyzer",
    "controls-register": "Controls, Efficacy Tests & Risk Register",
    "lifecycle-pack": "Work Product: Full Lifecycle 8-Artifact Pack",
    volunteer: "Nonprofit Volunteering & Career Playbook",
    "interview-prep": "Interview Prep & Mock Walkthrough",
    "github-guide": "GitHub Portfolio & Offline Setup"
  };

  function setView(view) {
    currentView = view;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.getElementById("topbar-title").textContent = VIEW_TITLES[view] || "AI Governance Workbench";
    document.getElementById("sidebar").classList.remove("open");
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    const root = document.getElementById("view-container");
    switch (currentView) {
      case "overview": root.innerHTML = renderOverview(); break;
      case "sprint": root.innerHTML = renderSprint(); bindSprint(); break;
      case "nist": root.innerHTML = renderNist(); break;
      case "mit-risks": root.innerHTML = renderMitRisks(); break;
      case "industries": root.innerHTML = renderIndustries(); break;
      case "risk-assessment": root.innerHTML = renderRiskAssessment(); bindRiskAssessment(); break;
      case "governance-template": root.innerHTML = renderCharter(); bindCharter(); break;
      case "eu-checklist": root.innerHTML = renderEuChecklist(); bindEuChecklist(); break;
      case "iso-42001": root.innerHTML = renderIso42001(); bindIso42001(); break;
      case "vendor-inventory": root.innerHTML = renderVendorInventory(); bindVendorInventory(); break;
      case "failures": root.innerHTML = renderFailures(); bindFailures(); break;
      case "controls-register": root.innerHTML = renderRegister(); bindRegister(); break;
      case "lifecycle-pack": root.innerHTML = renderLifecyclePack(); bindLifecyclePack(); break;
      case "volunteer": root.innerHTML = renderVolunteer(); break;
      case "interview-prep": root.innerHTML = renderInterviewPrep(); bindInterviewPrep(); break;
      case "github-guide": root.innerHTML = renderGithubGuide(); break;
      default: root.innerHTML = renderOverview();
    }
  }

  /* ---------------- VIEW 1: OVERVIEW ---------------- */
  function renderOverview() {
    const totalChecks = D.sprintDays.reduce((acc, d) => acc + d.checklist.length, 0);
    const doneChecks = Object.values(state.sprintChecks).filter(Boolean).length;
    const pct = Math.round((doneChecks / totalChecks) * 100);
    const practicedCount = (D.interviewQuestions || []).filter(q => state.interviewPrep && state.interviewPrep.practiced[q.id]).length;

    return `
      <p class="lead">
        <strong>The Big Picture:</strong> AI governance isn't a pile of disconnected checklists—it's one continuous loop from <strong>idea</strong> to <strong>retirement</strong>. Here is how everything in this workbench fits together.
      </p>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">End-to-End AI Governance Loop (4 Stages)</h3>
          <span class="badge badge-primary">Click any chip to jump in</span>
        </div>
        <div class="flow-pipeline">
          <div class="flow-step">
            <div>
              <div class="flow-step-num">Stage 1 &bull; Align &amp; Inventory</div>
              <h4>1. What AI do we have?</h4>
              <p>Talk to leadership on Day 1, inventory every AI/shadow-AI tool, and check its legal tier.</p>
            </div>
            <div class="flow-links">
              <button class="flow-chip" onclick="window.__go('volunteer')">Day 1 Leadership</button>
              <button class="flow-chip" onclick="window.__go('vendor-inventory')">System Inventory</button>
              <button class="flow-chip" onclick="window.__go('eu-checklist')">EU AI Act Tier</button>
            </div>
          </div>

          <div class="flow-step accent">
            <div>
              <div class="flow-step-num">Stage 2 &bull; Assess &amp; Secure</div>
              <h4>2. What could go wrong?</h4>
              <p>Identify bias, privacy, and AI security risks (data poisoning, prompt injection, vendor gaps).</p>
            </div>
            <div class="flow-links">
              <button class="flow-chip" onclick="window.__go('risk-assessment')">Risk Assessment</button>
              <button class="flow-chip" onclick="window.__go('nist')">NIST IR 8605</button>
              <button class="flow-chip" onclick="window.__go('mit-risks')">MIT Risk Taxonomy</button>
            </div>
          </div>

          <div class="flow-step warn">
            <div>
              <div class="flow-step-num">Stage 3 &bull; Test &amp; Gate</div>
              <h4>3. Do safeguards work?</h4>
              <p>Verify controls with real tests (ISO 42119-3), set human-override rules, and sign Go/No-Go.</p>
            </div>
            <div class="flow-links">
              <button class="flow-chip" onclick="window.__go('controls-register')">Controls &amp; Tests</button>
              <button class="flow-chip" onclick="window.__go('governance-template')">Governance Charter</button>
              <button class="flow-chip" onclick="window.__go('lifecycle-pack')">8-Artifact Pack</button>
            </div>
          </div>

          <div class="flow-step ok">
            <div>
              <div class="flow-step-num">Stage 4 &bull; Monitor &amp; Prove</div>
              <h4>4. Can we prove it?</h4>
              <p>Track drift &amp; overrides after launch, maintain ISO 42001 evidence, and export for audits or interviews.</p>
            </div>
            <div class="flow-links">
              <button class="flow-chip" onclick="window.__go('iso-42001')">ISO 42001 SoA</button>
              <button class="flow-chip" onclick="window.__go('interview-prep')">Interview Prep</button>
              <button class="flow-chip" onclick="window.__go('github-guide')">GitHub Portfolio</button>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="badge badge-primary">Path A &bull; Learning</div>
          <h3 style="margin-top:8px;">New to AI Governance?</h3>
          <p style="font-size:13px;color:var(--text-muted);">Progress: <strong>${pct}%</strong> (${doneChecks}/${totalChecks} checks). Follow the 10-day structured path.</p>
          <button class="btn btn-primary btn-sm" onclick="window.__go('sprint')">Start 10-Day Sprint</button>
        </div>
        <div class="card">
          <div class="badge badge-accent">Path B &bull; Job Portfolio</div>
          <h3 style="margin-top:8px;">Preparing for Interviews?</h3>
          <p style="font-size:13px;color:var(--text-muted);">Practiced: <strong>${practicedCount}/${(D.interviewQuestions || []).length}</strong> Q&amp;As. Build your 8-artifact credit model pack for \$0.</p>
          <button class="btn btn-secondary btn-sm" onclick="window.__go('lifecycle-pack')">8-Artifact Pack</button>
          <button class="btn btn-ghost btn-sm" onclick="window.__go('interview-prep')" style="margin-left:6px;">Mock Q&amp;A</button>
        </div>
        <div class="card">
          <div class="badge badge-ok">Path C &bull; Live GRC</div>
          <h3 style="margin-top:8px;">Governing a Real System?</h3>
          <p style="font-size:13px;color:var(--text-muted);"><strong>${state.register.length} active risks</strong> tracked. Use the 5-step register with 1-click starter templates.</p>
          <button class="btn btn-secondary btn-sm" onclick="window.__go('controls-register')">Open Risk Register</button>
        </div>
      </div>

      <details class="card">
        <summary style="cursor:pointer;font-weight:600;font-size:15px;">Reference: How the Frameworks Stack (Law &rarr; Values &rarr; Process &rarr; Systems)</summary>
        <p style="font-size:13.5px;margin-top:10px;">
          <strong>The Stack:</strong> Law binds. OECD signals intent. NIST structures process &amp; testing. ISO documents systems &amp; evidence.
        </p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Layer</th><th>Framework / Standard</th><th>What Job It Does</th></tr>
            </thead>
            <tbody>
              ${D.frameworkStack.map(f => `
                <tr>
                  <td><strong>${esc(f.layer)}</strong></td>
                  <td><span class="badge badge-primary">${esc(f.framework)}</span></td>
                  <td>${esc(f.job)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </details>

      <details class="card">
        <summary style="cursor:pointer;font-weight:600;font-size:15px;">Reference: 4-Stage Governance Maturity Blueprint (NIST AI RMF)</summary>
        <p style="font-size:13.5px;margin-top:10px;">
          Don't try to implement all 72 NIST subcategories on day one. Build maturity in four practical stages:
        </p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Maturity Stage</th><th>NIST Focus</th><th>What It Looks Like</th><th>Concrete Next Action</th></tr>
            </thead>
            <tbody>
              ${D.maturityRoadmap.map(r => `
                <tr>
                  <td><strong>${esc(r.level)}</strong></td>
                  <td><span class="badge badge-accent">${esc(r.nistFocus)}</span></td>
                  <td>${esc(r.characteristics)}</td>
                  <td>${esc(r.nextStep)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </details>
    `;
  }

  /* ---------------- VIEW 2: 10-DAY SPRINT ---------------- */
  function renderSprint() {
    const totalChecks = D.sprintDays.reduce((acc, d) => acc + d.checklist.length, 0);
    const doneChecks = Object.values(state.sprintChecks).filter(Boolean).length;
    const pct = Math.round((doneChecks / totalChecks) * 100);

    return `
      <p class="lead">Track your 10-day AI Governance Skill Sprint (30–60 min/day). Checkboxes save automatically offline.</p>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">10-Day Sprint Overview (${pct}% Complete &bull; ${doneChecks}/${totalChecks} checks)</h3>
          <span class="badge badge-primary">4 Phases</span>
        </div>
        <div class="flow-pipeline">
          <div class="flow-step">
            <div>
              <div class="flow-step-num">Days 1–3 &bull; Foundations</div>
              <h4>Understand AI &amp; Failures</h4>
              <p>Learn how ML works, study real AI failures, and map the 4 AI governance career clusters.</p>
            </div>
            <div class="flow-links">
              <a class="flow-chip" href="#sprint-day-1" style="text-decoration:none;">Day 1</a>
              <a class="flow-chip" href="#sprint-day-2" style="text-decoration:none;">Day 2</a>
              <a class="flow-chip" href="#sprint-day-3" style="text-decoration:none;">Day 3</a>
            </div>
          </div>
          <div class="flow-step accent">
            <div>
              <div class="flow-step-num">Days 4–6 &bull; Frameworks</div>
              <h4>NIST, EU AI Act &amp; ISO</h4>
              <p>Master the core frameworks: NIST AI RMF 1.0/2.0, EU AI Act risk tiers, and ISO/IEC 42001.</p>
            </div>
            <div class="flow-links">
              <a class="flow-chip" href="#sprint-day-4" style="text-decoration:none;">Day 4</a>
              <a class="flow-chip" href="#sprint-day-5" style="text-decoration:none;">Day 5</a>
              <a class="flow-chip" href="#sprint-day-6" style="text-decoration:none;">Day 6</a>
            </div>
          </div>
          <div class="flow-step warn">
            <div>
              <div class="flow-step-num">Days 7–9 &bull; Hands-On Skills</div>
              <h4>Assess, Govern &amp; Test</h4>
              <p>Build a Risk Assessment, Governance Charter, and test controls against OWASP/NIST IR 8605.</p>
            </div>
            <div class="flow-links">
              <a class="flow-chip" href="#sprint-day-7" style="text-decoration:none;">Day 7</a>
              <a class="flow-chip" href="#sprint-day-8" style="text-decoration:none;">Day 8</a>
              <a class="flow-chip" href="#sprint-day-9" style="text-decoration:none;">Day 9</a>
            </div>
          </div>
          <div class="flow-step ok">
            <div>
              <div class="flow-step-num">Day 10 &bull; Synthesis</div>
              <h4>Publish &amp; Volunteer</h4>
              <p>Export your Markdown portfolio to GitHub and launch your 2-week nonprofit starter plan.</p>
            </div>
            <div class="flow-links">
              <a class="flow-chip" href="#sprint-day-10" style="text-decoration:none;">Day 10</a>
              <button class="flow-chip" onclick="window.__go('lifecycle-pack')">8-Artifact Pack</button>
            </div>
          </div>
        </div>
      </div>

      ${D.sprintDays.map((day) => `
        <div class="card" id="sprint-day-${day.day}">
          <div class="card-header">
            <div>
              <span class="badge badge-primary">Day ${day.day} &bull; ${esc(day.phase)}</span>
              <h3 style="margin:6px 0 2px;">${esc(day.title)}</h3>
              <div style="font-size:13px;color:var(--text-muted);"><strong>Skill:</strong> ${esc(day.skill)}</div>
            </div>
          </div>
          <p style="font-size:13.5px;margin:8px 0;"><strong>Key Concepts:</strong> ${day.concepts.map(c => `<code>${esc(c)}</code>`).join(" ")}</p>
          <div class="callout">${esc(day.action)}</div>
          ${day.howTo ? `
            <div class="guide-box" style="margin:10px 0;">
              <h4>How to Do This Step by Step</h4>
              <ol style="margin:4px 0 0;padding-left:18px;">
                ${day.howTo.map(step => `<li>${esc(step)}</li>`).join("")}
              </ol>
            </div>
          ` : ""}
          ${(day.targetView || (day.externalLinks && day.externalLinks.length)) ? `
            <div class="btn-row" style="margin:8px 0 10px;">
              ${day.targetView ? `<button class="btn btn-secondary btn-sm" onclick="window.__go('${day.targetView}')">${esc(day.targetLabel || "Open Studio")}</button>` : ""}
              ${(day.externalLinks || []).map(l => `<a class="btn btn-ext btn-sm" href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &#8599;</a>`).join("")}
            </div>
          ` : ""}
          <div>
            ${day.checklist.map((item, idx) => {
              const key = `d${day.day}_${idx}`;
              const checked = state.sprintChecks[key] ? "checked" : "";
              const explain = day.explanations && day.explanations[idx];
              return `
                <div class="check-item" style="display:block;">
                  <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;">
                    <input type="checkbox" class="sprint-cb" data-key="${key}" ${checked} />
                    <span style="font-size:13.5px;">${esc(item)}</span>
                  </label>
                  ${explain ? `
                    <details style="margin:4px 0 0 26px;">
                      <summary style="font-size:12px;color:var(--accent);cursor:pointer;font-weight:500;">See plain-English explanation</summary>
                      <p style="font-size:12.5px;color:var(--text-muted);margin:4px 0 2px;">${esc(explain)}</p>
                    </details>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}
    `;
  }

  function bindSprint() {
    document.querySelectorAll(".sprint-cb").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        state.sprintChecks[e.target.dataset.key] = e.target.checked;
        saveState();
      });
    });
  }

  /* ---------------- VIEW 3: NIST 1.0 -> 2.0 ---------------- */
  function renderNist() {
    return `
      <p class="lead">
        Comparing <strong>NIST AI RMF 1.0 (AI 100-1)</strong> with <strong>SI RMF 2.0 Initial Public Draft (SP 2400-101.ipd)</strong>
        and what each shift means when building controls.
      </p>
      <div class="guide-box">
        <h4>What Is the NIST AI Risk Management Framework (Plain-English Overview)?</h4>
        <p><strong>NIST</strong> (the U.S. National Institute of Standards and Technology) created this free, voluntary playbook so organizations have a common way to build and govern safe, trustworthy AI. Even though it isn't a law, U.S. regulators (FTC, EEOC, state AGs) and enterprise buyers treat it as the baseline standard.</p>
        <p><strong>It organizes all AI governance work into 4 simple stages:</strong></p>
        <ul>
          <li><strong>GOVERN (Set the rules):</strong> Who owns AI risk, what is our risk tolerance, and who can approve or shut down a model?</li>
          <li><strong>MAP (Understand the context):</strong> What does this AI do, who could be harmed, and what laws apply?</li>
          <li><strong>MEASURE (Test &amp; prove):</strong> Run bias, hallucination, and security tests—and track how often humans override the AI.</li>
          <li><strong>MANAGE (Act on the results):</strong> Approve launch, fix issues, or pause/decommission systems that exceed risk tolerance.</li>
        </ul>
        <p><em>The table below shows what changed between the original 2023 version (1.0) and the December 2026 Draft (2.0).</em></p>
      </div>
      <div class="card">
        <h3>Key Shifts &amp; What to Check in Your Program</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Area / Subcategory</th><th>AI RMF 1.0 (Jan 2023)</th><th>SI RMF 2.0 Draft (Dec 2026)</th><th>Practical Program Action</th></tr>
            </thead>
            <tbody>
              ${D.nistCrosswalk.map(row => `
                <tr>
                  <td><strong>${esc(row.area)}</strong></td>
                  <td>${esc(row.v1)}</td>
                  <td>${esc(row.v2)}</td>
                  <td>${esc(row.check)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>How NIST's 4 Functions Become an Operational Loop</h3>
        <div class="grid-2">
          <div class="callout"><strong>1. GOVERN (Culture &amp; Rules):</strong> Write your AI Policy, define risk tolerance, assign system owners, and set up an AI Governance Committee.</div>
          <div class="callout"><strong>2. MAP (Context &amp; Inventory):</strong> Classify each AI use case (EU AI Act tier, stakeholders, data sensitivity) and log controls in your Control Registry (MAP 4.2).</div>
          <div class="callout"><strong>3. MEASURE (Test &amp; Monitor):</strong> Run bias, hallucination, and OWASP LLM security tests; track human override rates (MEASURE 3.3).</div>
          <div class="callout"><strong>4. MANAGE (Gate &amp; Respond):</strong> Require formal launch authorization (MANAGE 1.1) and pause/decommission systems that breach risk tolerance (MANAGE 2.4).</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">NIST IR 8605 Series (Dec 2026): Cybersecurity Control Overlays for AI/SI</h3>
          <span class="badge badge-warn">Public Comment until Feb 12, 2027</span>
        </div>
        <p style="font-size:13.5px;margin-top:0;">
          Addresses AI-specific cybersecurity threats that traditional cyber/GRC programs miss—bridging cybersecurity, third-party risk, audit, and AI governance:
        </p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>AI Security Threat</th><th>What Happens</th><th>Required Control / GRC Check</th></tr>
            </thead>
            <tbody>
              ${D.nistIr8605.map(x => `
                <tr>
                  <td><strong>${esc(x.threat)}</strong></td>
                  <td>${esc(x.description)}</td>
                  <td>${esc(x.control)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">ISO/IEC TS 42119-3:2026 (Dec 2026): 3 AI Testing Methods</h3>
          <span class="badge badge-accent">Evidence for ISO 42001 &amp; Vendors</span>
        </div>
        <p style="font-size:13.5px;margin-top:0;">
          When a vendor says <em>"our AI system passed testing,"</em> never stop there. Ask which method they used, what threshold passed, and what wasn't tested:
        </p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Testing Method</th><th>What It Involves</th><th>Due-Diligence Question to Ask</th></tr>
            </thead>
            <tbody>
              ${D.iso42119Methods.map(m => `
                <tr>
                  <td><strong>${esc(m.method)}</strong></td>
                  <td>${esc(m.whatItIs)}</td>
                  <td>${esc(m.questionToAsk)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---------------- VIEW 3B: MIT AI RISK TAXONOMY ---------------- */
  function renderMitRisks() {
    const m = D.mitTaxonomy;
    return `
      <p class="lead">
        The <strong>MIT AI Risk Repository</strong> (<a href="https://airisk.mit.edu" target="_blank" rel="noopener noreferrer"><code>airisk.mit.edu</code> &#8599;</a>) gives you a standardized taxonomy to make sure
        your AI Risk Assessments and Risk Registers don't have blind spots.
      </p>
      <div class="btn-row" style="margin-bottom:14px;">
        <a class="btn btn-primary btn-sm" href="https://airisk.mit.edu" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open MIT AI Risk Repository (airisk.mit.edu) &#8599;</a>
        <button class="btn btn-secondary btn-sm" onclick="window.__go('risk-assessment')">Apply in AI Risk Assessment</button>
      </div>
      <div class="guide-box">
        <h4>What Is the MIT AI Risk Repository &amp; Why Use It?</h4>
        <p>When you're asked <em>"What could go wrong with this AI?"</em>, it's easy to only think of bias or data leaks and miss things like automation bias or misinformation. MIT researchers reviewed 40+ AI risk frameworks and grouped 700+ known AI risks into <strong>7 clear buckets (Domains)</strong> plus a <strong>Causal Taxonomy</strong> (who caused it, was it intentional, and when did it happen).</p>
        <p><strong>How to use this page:</strong> Whenever you fill out an <em>AI Risk Assessment</em> or <em>Risk Register</em>, scan these 7 domains as a checklist so you don't miss a risk category.</p>
      </div>

      <div class="card">
        <h3>1. Causal Taxonomy (Who, Why, When)</h3>
        <div class="grid-3">
          ${m.causalDimensions.map(c => `
            <div class="callout" style="margin:0;">
              <strong>${esc(c.dim)}</strong><br/>
              <span style="font-size:13px;">${esc(c.values)}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">2. Domain Taxonomy (7 Domains Mapped to NIST Controls)</h3>
          <button class="btn btn-secondary btn-sm" onclick="window.__go('controls-register')">Use in Risk Register</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>MIT Risk Domain</th><th>Subdomains Covered</th><th>NIST AI RMF Link</th><th>Example Control</th></tr>
            </thead>
            <tbody>
              ${m.domains.map(d => `
                <tr>
                  <td><strong>${d.num}</strong></td>
                  <td><strong>${esc(d.name)}</strong></td>
                  <td>${esc(d.subdomains)}</td>
                  <td><span class="badge badge-accent">${esc(d.nistLink)}</span></td>
                  <td>${esc(d.exampleControl)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---------------- VIEW 4: INDUSTRIES ---------------- */
  function renderIndustries() {
    return `
      <p class="lead">How U.S. laws, the EU AI Act, NIST AI RMF, and ISO 42001 translate into concrete controls by industry.</p>
      <div class="guide-box">
        <h4>Why Do U.S. Companies Care About the EU AI Act—And What U.S. Laws Apply?</h4>
        <p><strong>1. Why the EU AI Act matters in the U.S. ("Extraterritorial Reach"):</strong> Just like GDPR, the EU AI Act applies to <em>any</em> company—including U.S. companies—whose AI outputs are used in the EU or affect EU residents. Global SaaS and enterprise vendors (like Ivanti, Salesforce, or Workday) build to the EU AI Act because enterprise customers demand it.</p>
        <p><strong>2. U.S. AI Laws (Federal + State Patchwork):</strong> The U.S. does not have one single federal "AI Act" yet; instead, enforcement happens through:</p>
        <ul>
          <li><strong>Existing Federal Agencies:</strong> <strong>FTC</strong> (deceptive AI claims &amp; chatbot liability), <strong>EEOC / Title VII / ADA</strong> (hiring/HR bias), <strong>CFPB / ECOA / FCRA</strong> (credit/lending adverse action), <strong>FDA / HIPAA</strong> (healthcare).</li>
          <li><strong>State AI Laws:</strong> <strong>Colorado AI Act</strong> (high-risk consequential decisions), <strong>NYC Local Law 144</strong> (mandatory annual bias audits for hiring AI), <strong>California CCPA/ADMT &amp; AB 2013</strong> (automated decision-making &amp; training data transparency), and <strong>Texas TRAIGA</strong>.</li>
        </ul>
      </div>
      <div class="grid-2">
        ${D.industries.map(ind => `
          <div class="card">
            <div class="card-header">
              <h3 style="margin:0;">${esc(ind.name)}</h3>
              <span class="badge badge-warn">${esc(ind.euTier.split("(")[0].trim())}</span>
            </div>
            <p style="font-size:13.5px;"><strong>Typical Use Cases:</strong> ${esc(ind.useCases)}</p>
            <p style="font-size:13.5px;"><strong>EU AI Act Classification:</strong> ${esc(ind.euTier)}</p>
            <p style="font-size:13.5px;"><strong>Applicable Laws:</strong> ${ind.keyLaws.map(l => `<code>${esc(l)}</code>`).join(" ")}</p>
            <p style="font-size:13.5px;"><strong>NIST Focus:</strong> ${esc(ind.nistFocus)}</p>
            <div style="font-size:13px;font-weight:600;margin-top:8px;">Must-Have Controls:</div>
            <ul style="margin:4px 0 0;padding-left:18px;font-size:13px;">
              ${ind.mustHaveControls.map(c => `<li>${esc(c)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    `;
  }

  /* ---------------- VIEW 5: AI RISK ASSESSMENT ---------------- */
  function renderRiskAssessment() {
    const r = state.riskAssessment;
    return `
      <p class="lead">Draft an AI Risk Assessment for a hypothetical (or real) company. Pre-loaded with <em>TalentFlow HR</em> as a complete example.</p>
      <div class="guide-box">
        <h4>What Is an AI Risk Assessment &amp; Why Do You Write One?</h4>
        <p>Before a company launches a new AI feature (or buys an AI tool), compliance and engineering sit down to answer: <strong>"Who could this hurt, how likely is it, and what safeguards do we need before launch?"</strong></p>
        <ul>
          <li><strong>Inherent Risk (Likelihood &times; Severity):</strong> How bad the risk is <em>before</em> you add safeguards.</li>
          <li><strong>Mitigations &amp; Controls:</strong> The technical or human-review fixes you add (e.g., stripping zip codes, adding human sign-off).</li>
          <li><strong>Residual Risk:</strong> How much risk is <em>left over</em> after your fixes.</li>
        </ul>
        <p><strong>Try it:</strong> Read the pre-loaded <em>TalentFlow HR</em> example first, then click <strong>Clear / Blank</strong> to write your own for a healthcare, finance, or support AI.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">AI Risk Assessment Studio</h3>
          <div class="btn-row">
            <button class="btn btn-ghost btn-sm" id="ra-reset-btn">Load Example</button>
            <button class="btn btn-secondary btn-sm" id="ra-blank-btn">Clear / Blank</button>
            <button class="btn btn-primary btn-sm" id="ra-export-btn">Export Markdown (.md)</button>
          </div>
        </div>

        <div class="form-grid">
          <div class="field"><label>Company / Organization</label><input id="ra-company" value="${esc(r.company)}" /></div>
          <div class="field"><label>AI System Name &amp; Version</label><input id="ra-system" value="${esc(r.systemName)}" /></div>
          <div class="field"><label>AI Architecture / Type</label><input id="ra-type" value="${esc(r.aiType)}" /></div>
          <div class="field"><label>EU AI Act Risk Tier</label><input id="ra-tier" value="${esc(r.euTier)}" /></div>
        </div>
        <div class="field"><label>System Purpose &amp; Decision Impact</label><textarea id="ra-purpose">${esc(r.purpose)}</textarea></div>
        <div class="form-grid">
          <div class="field"><label>Affected Stakeholders</label><input id="ra-stakeholders" value="${esc(r.stakeholders)}" /></div>
          <div class="field"><label>Training / Input Data</label><input id="ra-data" value="${esc(r.dataInputs)}" /></div>
        </div>
        <div class="field"><label>Identified Risks (one per line)</label><textarea id="ra-risks">${esc((r.risks || []).join("\n"))}</textarea></div>
        <div class="form-grid">
          <div class="field"><label>Inherent Likelihood</label><input id="ra-likelihood" value="${esc(r.likelihood)}" /></div>
          <div class="field"><label>Inherent Severity</label><input id="ra-severity" value="${esc(r.severity)}" /></div>
        </div>
        <div class="field"><label>Planned Mitigations &amp; Controls</label><textarea id="ra-mitigations">${esc(r.mitigations)}</textarea></div>
        <div class="field"><label>Residual Risk &amp; Monitoring Plan</label><input id="ra-residual" value="${esc(r.residualRisk)}" /></div>
      </div>
    `;
  }

  function bindRiskAssessment() {
    const map = {
      "ra-company": "company", "ra-system": "systemName", "ra-type": "aiType",
      "ra-tier": "euTier", "ra-purpose": "purpose", "ra-stakeholders": "stakeholders",
      "ra-data": "dataInputs", "ra-likelihood": "likelihood", "ra-severity": "severity",
      "ra-mitigations": "mitigations", "ra-residual": "residualRisk"
    };
    Object.entries(map).forEach(([id, key]) => {
      document.getElementById(id).addEventListener("input", (e) => {
        state.riskAssessment[key] = e.target.value;
        saveState();
      });
    });
    document.getElementById("ra-risks").addEventListener("input", (e) => {
      state.riskAssessment.risks = e.target.value.split("\n").filter(Boolean);
      saveState();
    });
    document.getElementById("ra-reset-btn").addEventListener("click", () => {
      state.riskAssessment = { ...D.defaultRiskAssessment };
      saveState();
      render();
    });
    document.getElementById("ra-blank-btn").addEventListener("click", () => {
      state.riskAssessment = { company: "", systemName: "", purpose: "", aiType: "", euTier: "", stakeholders: "", dataInputs: "", risks: [], likelihood: "", severity: "", mitigations: "", residualRisk: "" };
      saveState();
      render();
    });
    document.getElementById("ra-export-btn").addEventListener("click", () => {
      const r = state.riskAssessment;
      const md = `# AI Risk Assessment: ${r.systemName}\n\n` +
        `- **Organization:** ${r.company}\n- **AI Type:** ${r.aiType}\n- **EU AI Act Tier:** ${r.euTier}\n\n` +
        `## 1. System Purpose\n${r.purpose}\n\n` +
        `## 2. Stakeholders & Data\n- **Stakeholders:** ${r.stakeholders}\n- **Data Inputs:** ${r.dataInputs}\n\n` +
        `## 3. Identified Risks\n${(r.risks || []).map(x => `- ${x}`).join("\n")}\n\n` +
        `- **Inherent Likelihood:** ${r.likelihood}\n- **Inherent Severity:** ${r.severity}\n\n` +
        `## 4. Mitigations & Controls\n${r.mitigations}\n\n` +
        `## 5. Residual Risk\n${r.residualRisk}\n`;
      downloadFile("ai-risk-assessment.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 6: GOVERNANCE CHARTER ---------------- */
  function renderCharter() {
    const c = state.charter;
    return `
      <p class="lead">Create an AI Governance Policy &amp; Charter template aligned with NIST 2.0 Draft (authorization gates, override tracking, decommissioning).</p>
      <div class="guide-box">
        <h4>What Is an AI Governance Charter?</h4>
        <p>A Risk Assessment looks at <em>one</em> AI system. A <strong>Governance Charter</strong> sets the company-wide rules for <em>every</em> AI system:</p>
        <ul>
          <li><strong>Risk Tolerance (GOVERN 1.7):</strong> Where the company draws the line (e.g., "max 3% hallucination rate before launch").</li>
          <li><strong>Launch Gate (MANAGE 1.1):</strong> Who has to sign off before AI goes live to real users.</li>
          <li><strong>Override Tracking (MEASURE 3.3):</strong> Counting how often humans disagree with the AI—if it's too high, the AI isn't working.</li>
          <li><strong>Kill Switch / Decommissioning (MANAGE 2.4):</strong> Who is allowed to pause or shut down an AI system if it goes rogue.</li>
        </ul>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">AI Governance Charter Studio</h3>
          <div class="btn-row">
            <button class="btn btn-ghost btn-sm" id="ch-reset-btn">Load Example</button>
            <button class="btn btn-primary btn-sm" id="ch-export-btn">Export Markdown (.md)</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>Organization Name</label><input id="ch-org" value="${esc(c.orgName)}" /></div>
          <div class="field"><label>Accountable Owner / Committee</label><input id="ch-owner" value="${esc(c.owner)}" /></div>
        </div>
        <div class="field"><label>Scope (Systems &amp; Vendors Covered)</label><textarea id="ch-scope">${esc(c.scope)}</textarea></div>
        <div class="field"><label>Organizational Risk Tolerance Thresholds (GOVERN 1.7)</label><textarea id="ch-tol">${esc(c.riskTolerance)}</textarea></div>
        <div class="field"><label>System Authorization &amp; Reauthorization Gate (MANAGE 1.1)</label><textarea id="ch-auth">${esc(c.authGate)}</textarea></div>
        <div class="field"><label>Human Override Tracking Policy (MEASURE 3.3)</label><textarea id="ch-override">${esc(c.overridePolicy)}</textarea></div>
        <div class="field"><label>Decommissioning &amp; Pause Triggers (MANAGE 2.4)</label><textarea id="ch-decomm">${esc(c.decommission)}</textarea></div>
      </div>
    `;
  }

  function bindCharter() {
    const map = { "ch-org": "orgName", "ch-owner": "owner", "ch-scope": "scope", "ch-tol": "riskTolerance", "ch-auth": "authGate", "ch-override": "overridePolicy", "ch-decomm": "decommission" };
    Object.entries(map).forEach(([id, key]) => {
      document.getElementById(id).addEventListener("input", (e) => {
        state.charter[key] = e.target.value;
        saveState();
      });
    });
    document.getElementById("ch-reset-btn").addEventListener("click", () => {
      state.charter = { ...D.defaultCharter };
      saveState();
      render();
    });
    document.getElementById("ch-export-btn").addEventListener("click", () => {
      const c = state.charter;
      const md = `# AI Governance Charter — ${c.orgName}\n\n**Accountable Owner:** ${c.owner}\n\n` +
        `## Scope\n${c.scope}\n\n## Risk Tolerance (NIST GOVERN 1.7)\n${c.riskTolerance}\n\n` +
        `## Authorization Gate (NIST MANAGE 1.1)\n${c.authGate}\n\n` +
        `## Override Tracking (NIST MEASURE 3.3)\n${c.overridePolicy}\n\n` +
        `## Decommissioning Triggers (NIST MANAGE 2.4)\n${c.decommission}\n`;
      downloadFile("ai-governance-charter.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 7: EU AI ACT CHECKLIST ---------------- */
  const EU_ITEMS = {
    "High-Risk": [
      { id: "eu1", article: "Art. 9", text: "Risk Management System established across entire AI lifecycle" },
      { id: "eu2", article: "Art. 10", text: "Data Governance: training/validation/test datasets checked for bias & representativeness" },
      { id: "eu3", article: "Art. 11", text: "Technical Documentation (Annex IV) prepared before placing on market" },
      { id: "eu4", article: "Art. 12", text: "Automatic event logging / traceability enabled" },
      { id: "eu5", article: "Art. 13", text: "Transparency & Instructions for Use provided to deployers" },
      { id: "eu6", article: "Art. 14", text: "Human Oversight measures (ability to understand, override, or stop system)" },
      { id: "eu7", article: "Art. 15", text: "Accuracy, Robustness & Cybersecurity testing documented" },
      { id: "eu8", article: "Art. 27", text: "Fundamental Rights Impact Assessment (FRIA) completed (for deployers in public/essential services)" }
    ],
    "Limited-Risk": [
      { id: "eu_l1", article: "Art. 50(1)", text: "Users are clearly informed they are interacting with an AI system (chatbots/agents)" },
      { id: "eu_l2", article: "Art. 50(2)", text: "Synthetic audio/image/video/text outputs are marked in machine-readable format" },
      { id: "eu_l3", article: "Art. 50(4)", text: "Deepfakes / manipulated media clearly disclosed" }
    ],
    "GPAI": [
      { id: "eu_g1", article: "Art. 53(1)(a)", text: "Up-to-date technical documentation of model architecture & training" },
      { id: "eu_g2", article: "Art. 53(1)(c)", text: "Copyright compliance policy & EU text/data mining opt-out respect" },
      { id: "eu_g3", article: "Art. 53(1)(d)", text: "Publicly available summary of training content" }
    ]
  };

  function renderEuChecklist() {
    const items = EU_ITEMS[state.euTier] || EU_ITEMS["High-Risk"];
    const checkedCount = items.filter(i => state.euChecks[i.id]).length;
    return `
      <p class="lead">Select an EU AI Act tier to generate the required compliance checklist and export it as Markdown.</p>
      <div class="callout" style="margin-bottom:14px;">
        <strong>EU AI Act Risk Tiers:</strong>
        <strong>Prohibited (Unacceptable)</strong> — banned practices (e.g., social scoring, manipulative subliminal AI) &bull;
        <strong>High-Risk</strong> — Annex III systems (HR, credit, healthcare, critical infrastructure; Articles 9–15) &bull;
        <strong>Limited-Risk</strong> — transparency/disclosure obligations (Art. 50 chatbots, deepfakes) &bull;
        <strong>GPAI</strong> — foundation/general-purpose AI model obligations (Art. 53–55).
      </div>
      <div class="card">
        <div class="card-header">
          <div class="tabs" style="margin:0;">
            ${Object.keys(EU_ITEMS).map(t => `<button class="tab-btn ${state.euTier === t ? "active" : ""}" data-tier="${t}">${t}</button>`).join("")}
          </div>
          <button class="btn btn-primary btn-sm" id="eu-export-btn">Export Checklist (.md)</button>
        </div>
        <p style="font-size:13px;color:var(--text-muted);">Completed: <strong>${checkedCount} / ${items.length}</strong> requirements</p>
        <div>
          ${items.map(i => `
            <label class="check-item">
              <input type="checkbox" class="eu-cb" data-id="${i.id}" ${state.euChecks[i.id] ? "checked" : ""} />
              <div>
                <span class="badge badge-accent">${esc(i.article)}</span>
                <span style="font-size:13.5px;margin-left:6px;">${esc(i.text)}</span>
              </div>
            </label>
          `).join("")}
        </div>
      </div>
    `;
  }

  function bindEuChecklist() {
    document.querySelectorAll("[data-tier]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        state.euTier = e.target.dataset.tier;
        saveState();
        render();
      });
    });
    document.querySelectorAll(".eu-cb").forEach(cb => {
      cb.addEventListener("change", (e) => {
        state.euChecks[e.target.dataset.id] = e.target.checked;
        saveState();
        render();
      });
    });
    document.getElementById("eu-export-btn").addEventListener("click", () => {
      const items = EU_ITEMS[state.euTier] || [];
      const md = `# EU AI Act Compliance Checklist (${state.euTier})\n\n` +
        items.map(i => `- [${state.euChecks[i.id] ? "x" : " "}] **${i.article}:** ${i.text}`).join("\n");
      downloadFile(`eu-ai-act-${state.euTier.toLowerCase()}.md`, md, "text/markdown");
    });
  }

  /* ---------------- VIEW 7B: ISO 42001 READINESS & SoA ---------------- */
  function renderIso42001() {
    const rows = state.iso42001 || [];
    const applicable = rows.filter(r => r.applicable === "Yes");
    const implemented = applicable.filter(r => r.status === "Implemented").length;
    const pct = applicable.length ? Math.round((implemented / applicable.length) * 100) : 0;

    return `
      <p class="lead">
        Build an audit-ready <strong>ISO/IEC 42001 (AIMS) Readiness &amp; Statement of Applicability (SoA)</strong> covering Clauses 4–10 and Annex A controls—just like a Senior AI Compliance Analyst preparing for certification.
      </p>
      <div class="guide-box">
        <h4>What Do "Clauses 4–10", "Annex A", and "SoA" Mean in Plain English?</h4>
        <ul>
          <li><strong>Clauses 4–10 (How you run the program):</strong> Leadership buy-in, risk planning, staff training, pre-launch gates, monitoring, and fixing mistakes.</li>
          <li><strong>Annex A (Specific AI safeguards):</strong> 9 control areas (policies, data quality, transparency, human oversight, vendor checks).</li>
          <li><strong>Statement of Applicability (SoA):</strong> The master table an auditor asks for first. For each item, you state: <em>Does this apply to us? (Yes/No)</em>, <em>Is it built yet? (Status)</em>, and <em>Where is the proof? (Evidence)</em>.</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <span class="badge badge-primary">Audit Readiness: ${pct}% Implemented</span>
            <span style="font-size:13px;color:var(--text-muted);margin-left:8px;">(${implemented} of ${applicable.length} applicable items implemented)</span>
          </div>
          <div class="btn-row">
            <button class="btn btn-ghost btn-sm" id="iso-reset-btn">Load Example</button>
            <button class="btn btn-primary btn-sm" id="iso-export-btn">Export SoA (.md)</button>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>

        <div class="table-wrap" style="margin-top:14px;">
          <table>
            <thead>
              <tr>
                <th>Clause / Control</th>
                <th>Category</th>
                <th>Requirement</th>
                <th>Applicable</th>
                <th>Status</th>
                <th>Evidence / Artifact</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((r, idx) => `
                <tr>
                  <td><code>${esc(r.id)}</code></td>
                  <td style="font-size:12px;color:var(--text-muted);">${esc(r.category)}</td>
                  <td>${esc(r.title)}</td>
                  <td>
                    <select class="iso-app" data-idx="${idx}" style="padding:4px 6px;border-radius:5px;border:1px solid var(--border);font-size:12.5px;">
                      <option value="Yes" ${r.applicable === "Yes" ? "selected" : ""}>Yes</option>
                      <option value="No" ${r.applicable === "No" ? "selected" : ""}>No</option>
                    </select>
                  </td>
                  <td>
                    <select class="iso-status" data-idx="${idx}" style="padding:4px 6px;border-radius:5px;border:1px solid var(--border);font-size:12.5px;">
                      <option value="Implemented" ${r.status === "Implemented" ? "selected" : ""}>Implemented</option>
                      <option value="In Progress" ${r.status === "In Progress" ? "selected" : ""}>In Progress</option>
                      <option value="Planned" ${r.status === "Planned" ? "selected" : ""}>Planned</option>
                      <option value="Not Applicable" ${r.status === "Not Applicable" ? "selected" : ""}>Not Applicable</option>
                    </select>
                  </td>
                  <td>
                    <input class="iso-ev" data-idx="${idx}" value="${esc(r.evidence)}" style="width:100%;min-width:200px;padding:4px 7px;border-radius:5px;border:1px solid var(--border);font-size:12.5px;" />
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function bindIso42001() {
    document.querySelectorAll(".iso-app").forEach(sel => {
      sel.addEventListener("change", (e) => {
        state.iso42001[Number(e.target.dataset.idx)].applicable = e.target.value;
        saveState();
        render();
      });
    });
    document.querySelectorAll(".iso-status").forEach(sel => {
      sel.addEventListener("change", (e) => {
        state.iso42001[Number(e.target.dataset.idx)].status = e.target.value;
        saveState();
        render();
      });
    });
    document.querySelectorAll(".iso-ev").forEach(inp => {
      inp.addEventListener("input", (e) => {
        state.iso42001[Number(e.target.dataset.idx)].evidence = e.target.value;
        saveState();
      });
    });
    document.getElementById("iso-reset-btn").addEventListener("click", () => {
      state.iso42001 = D.defaultIso42001.map(x => ({ ...x }));
      saveState();
      render();
    });
    document.getElementById("iso-export-btn").addEventListener("click", () => {
      const header = "| Clause / Control | Category | Requirement | Applicable | Status | Evidence |\n|---|---|---|---|---|---|";
      const rows = (state.iso42001 || []).map(r => `| ${r.id} | ${r.category} | ${r.title} | ${r.applicable} | ${r.status} | ${r.evidence} |`);
      downloadFile("iso-42001-statement-of-applicability.md", `# ISO/IEC 42001 Readiness & Statement of Applicability (SoA)\n\n${header}\n${rows.join("\n")}\n`, "text/markdown");
    });
  }

  /* ---------------- VIEW 7C: VENDOR AI & SYSTEM INVENTORY ---------------- */
  function renderVendorInventory() {
    const inv = state.systemInventory || [];
    const vq = state.vendorChecklist || [];
    return `
      <p class="lead">
        Maintain an <strong>AI System Inventory</strong> (ISO 42001 A.4 / EU AI Act Art. 11) and run a <strong>Third-Party AI Vendor Due Diligence</strong> review before purchasing or deploying external AI tools (ISO 42001 A.10).
      </p>
      <div class="guide-box">
        <h4>Why Start With an Inventory &amp; Vendor Review?</h4>
        <ul>
          <li><strong>AI System Inventory:</strong> You can't govern "shadow AI" you don't know about. Every internal model and third-party AI tool gets listed here with one named owner and its EU AI Act risk tier.</li>
          <li><strong>Vendor Due Diligence:</strong> Most companies <em>buy</em> AI tools instead of building them. Before legal/procurement signs a contract, compliance checks these 5 questions (e.g., <em>"Will the vendor train their public model on our customer data?"</em>).</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">1. AI System Inventory</h3>
          <button class="btn btn-primary btn-sm" id="inv-export-btn">Export Inventory &amp; Vendor Review (.md)</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>System / Tool</th><th>Type</th><th>Owner</th><th>EU Tier</th><th>Data Class</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              ${inv.map((s, idx) => `
                <tr>
                  <td><code>${esc(s.id)}</code></td>
                  <td><strong>${esc(s.name)}</strong></td>
                  <td>${esc(s.type)}</td>
                  <td>${esc(s.owner)}</td>
                  <td>${esc(s.euTier)}</td>
                  <td>${esc(s.dataClass)}</td>
                  <td><span class="badge ${s.status.startsWith("Authorized") ? "badge-ok" : "badge-warn"}">${esc(s.status)}</span></td>
                  <td><button class="btn btn-ghost btn-sm inv-del" data-idx="${idx}">&times;</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="form-grid" style="margin-top:14px;">
          <div class="field"><label>System Name</label><input id="inv-name" placeholder="e.g., Copilot for Engineering" /></div>
          <div class="field"><label>Type</label><input id="inv-type" placeholder="Internal / Third-Party SaaS" /></div>
          <div class="field"><label>Owner</label><input id="inv-owner" placeholder="VP Engineering" /></div>
          <div class="field"><label>EU AI Act Tier</label><input id="inv-tier" placeholder="Limited Risk / High-Risk" /></div>
          <div class="field"><label>Data Classification</label><input id="inv-data" placeholder="Source Code / PII / Public" /></div>
          <div class="field"><label>Authorization Status</label><input id="inv-status" value="Under Review" /></div>
        </div>
        <button class="btn btn-secondary btn-sm" id="inv-add-btn">+ Add System to Inventory</button>
      </div>

      <div class="card">
        <h3>2. Third-Party AI Vendor Due Diligence Checklist (ISO 42001 A.10)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Domain</th><th>Due Diligence Question</th><th>Assessment</th></tr></thead>
            <tbody>
              ${vq.map((q, idx) => `
                <tr>
                  <td><span class="badge badge-accent">${esc(q.domain)}</span></td>
                  <td>${esc(q.question)}</td>
                  <td>
                    <select class="vq-status" data-idx="${idx}" style="padding:4px 6px;border-radius:5px;border:1px solid var(--border);font-size:12.5px;">
                      <option value="Pass" ${q.status === "Pass" ? "selected" : ""}>Pass</option>
                      <option value="Needs Review" ${q.status === "Needs Review" ? "selected" : ""}>Needs Review</option>
                      <option value="Fail / Blocker" ${q.status === "Fail / Blocker" ? "selected" : ""}>Fail / Blocker</option>
                    </select>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function bindVendorInventory() {
    document.getElementById("inv-add-btn").addEventListener("click", () => {
      const name = document.getElementById("inv-name").value.trim();
      if (!name) return;
      state.systemInventory.push({
        id: "SYS-00" + (state.systemInventory.length + 1),
        name,
        type: document.getElementById("inv-type").value.trim() || "Third-Party SaaS",
        owner: document.getElementById("inv-owner").value.trim() || "Unassigned",
        euTier: document.getElementById("inv-tier").value.trim() || "Minimal Risk",
        dataClass: document.getElementById("inv-data").value.trim() || "Internal",
        status: document.getElementById("inv-status").value.trim() || "Under Review"
      });
      saveState();
      render();
    });
    document.querySelectorAll(".inv-del").forEach(btn => {
      btn.addEventListener("click", (e) => {
        state.systemInventory.splice(Number(e.target.dataset.idx), 1);
        saveState();
        render();
      });
    });
    document.querySelectorAll(".vq-status").forEach(sel => {
      sel.addEventListener("change", (e) => {
        state.vendorChecklist[Number(e.target.dataset.idx)].status = e.target.value;
        saveState();
      });
    });
    document.getElementById("inv-export-btn").addEventListener("click", () => {
      const invRows = (state.systemInventory || []).map(s => `| ${s.id} | ${s.name} | ${s.type} | ${s.owner} | ${s.euTier} | ${s.dataClass} | ${s.status} |`).join("\n");
      const vqRows = (state.vendorChecklist || []).map(q => `| ${q.domain} | ${q.question} | ${q.status} |`).join("\n");
      const md = `# AI System Inventory & Vendor Due Diligence\n\n## 1. AI System Inventory\n| ID | Name | Type | Owner | EU Tier | Data Class | Status |\n|---|---|---|---|---|---|---|\n${invRows}\n\n## 2. Vendor AI Due Diligence (ISO 42001 A.10)\n| Domain | Question | Status |\n|---|---|---|\n${vqRows}\n`;
      downloadFile("ai-inventory-and-vendor-review.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 8: FAILURE ANALYZER ---------------- */
  function renderFailures() {
    return `
      <p class="lead">Study real-world AI failures and add your own post-mortem analyses to build a portfolio of failure case studies.</p>
      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">Add New Failure Case Study</h3>
          <button class="btn btn-primary btn-sm" id="fail-export-btn">Export All Cases (.md)</button>
        </div>
        <div class="form-grid">
          <div class="field"><label>Case Title &amp; Year</label><input id="f-title" placeholder="e.g., Zillow Offers Pricing Model (2021)" /></div>
          <div class="field"><label>Primary Failure Mode</label><input id="f-mode" placeholder="e.g., Concept Drift & Overconfidence" /></div>
        </div>
        <div class="field"><label>What Happened</label><textarea id="f-what" placeholder="Describe the failure and real-world harm..."></textarea></div>
        <div class="form-grid">
          <div class="field"><label>Root Cause</label><input id="f-root" placeholder="Why did it happen?" /></div>
          <div class="field"><label>Missed Controls (NIST / EU AI Act)</label><input id="f-ctrl" placeholder="e.g., MANAGE 2.4, Drift Monitoring" /></div>
        </div>
        <button class="btn btn-secondary btn-sm" id="f-add-btn">+ Add Failure Case</button>
      </div>

      ${state.failures.map((f, idx) => `
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-danger">${esc(f.mode)}</span>
              <h3 style="margin:6px 0 0;">${esc(f.title)}</h3>
            </div>
            <button class="btn btn-ghost btn-sm fail-del" data-idx="${idx}">Remove</button>
          </div>
          <p style="font-size:13.5px;"><strong>What Happened:</strong> ${esc(f.whatHappened)}</p>
          <p style="font-size:13.5px;"><strong>Root Cause:</strong> ${esc(f.rootCause)}</p>
          <p style="font-size:13.5px;margin-bottom:0;"><strong>Controls Missed:</strong> <code>${esc(f.controlsMissed)}</code></p>
        </div>
      `).join("")}
    `;
  }

  function bindFailures() {
    document.getElementById("f-add-btn").addEventListener("click", () => {
      const title = document.getElementById("f-title").value.trim();
      const mode = document.getElementById("f-mode").value.trim();
      const whatHappened = document.getElementById("f-what").value.trim();
      const rootCause = document.getElementById("f-root").value.trim();
      const controlsMissed = document.getElementById("f-ctrl").value.trim();
      if (!title || !whatHappened) return;
      state.failures.unshift({ id: "case-" + Date.now(), title, mode, whatHappened, rootCause, controlsMissed });
      saveState();
      render();
    });
    document.querySelectorAll(".fail-del").forEach(btn => {
      btn.addEventListener("click", (e) => {
        state.failures.splice(Number(e.target.dataset.idx), 1);
        saveState();
        render();
      });
    });
    document.getElementById("fail-export-btn").addEventListener("click", () => {
      const md = `# AI Failure Case Studies\n\n` + state.failures.map(f =>
        `## ${f.title}\n- **Failure Mode:** ${f.mode}\n- **What Happened:** ${f.whatHappened}\n- **Root Cause:** ${f.rootCause}\n- **Missed Controls:** ${f.controlsMissed}\n`
      ).join("\n");
      downloadFile("ai-failure-analyses.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 9: CONTROLS, TESTS & REGISTER ---------------- */
  function renderRegister() {
    return `
      <p class="lead">
        End-to-end GRC engine: map each <strong>Risk</strong> &rarr; <strong>Framework Controls</strong> &rarr;
        <strong>Mitigation</strong> &rarr; <strong>Efficacy Test &amp; Evidence</strong> &rarr; <strong>Residual Risk &amp; Formal Acceptance</strong>.
      </p>

      <div class="card" style="background:var(--primary-soft);border-color:var(--primary);">
        <h3 style="margin-top:0;">New to Risk Registers? Start Here (5 Plain-English Steps)</h3>
        <ol style="padding-left:18px;font-size:13.5px;margin-bottom:6px;">
          <li><strong>Risk:</strong> What could go wrong? <em>(Example: "Chatbot invents a fake refund policy.")</em></li>
          <li><strong>Safeguard (Control + Mitigation):</strong> What rule or tech stops it? <em>(Example: "Only quote approved policy docs; humans approve refunds.")</em></li>
          <li><strong>Efficacy Test:</strong> How do you prove the safeguard works? <em>(Example: "Test 50 tricky prompts before launch; require &ge;95% pass.")</em></li>
          <li><strong>Residual Risk:</strong> After the safeguard, how risky is it? <em>(Low, Medium, or High.)</em></li>
          <li><strong>Acceptance:</strong> Which leader signs off on that leftover risk? <em>(Example: "Head of Support until next review.")</em></li>
        </ol>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">
          <strong>Tip:</strong> Don't invent framework codes from memory—use the 1-click starter buttons below to pre-fill a row, then tweak it for your system.
        </p>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">Risk, Control, Efficacy &amp; Acceptance Register</h3>
          <div class="btn-row">
            <button class="btn btn-ghost btn-sm" id="reg-reset-btn">Load Example Rows</button>
            <button class="btn btn-secondary btn-sm" id="reg-csv-btn">Export CSV</button>
            <button class="btn btn-primary btn-sm" id="reg-md-btn">Export Markdown (.md)</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Risk</th><th>Mapped Controls</th><th>Mitigation</th>
                <th>Efficacy Test &amp; Evidence</th><th>Result</th><th>Residual</th><th>Acceptance</th><th></th>
              </tr>
            </thead>
            <tbody>
              ${state.register.map((r, idx) => `
                <tr>
                  <td><code>${esc(r.id)}</code></td>
                  <td>${esc(r.risk)}</td>
                  <td>${esc(r.controls)}</td>
                  <td>${esc(r.mitigation)}</td>
                  <td>${esc(r.testMethod)}</td>
                  <td><span class="badge ${r.testResult.startsWith("PASS") ? "badge-ok" : "badge-warn"}">${esc(r.testResult)}</span></td>
                  <td>${esc(r.residual)}</td>
                  <td>${esc(r.acceptance)}</td>
                  <td><button class="btn btn-ghost btn-sm reg-del" data-idx="${idx}">&times;</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="margin:0;">Add New Register Entry</h3>
          <div class="btn-row">
            <button class="btn btn-ghost btn-sm rg-preset" data-preset="chatbot" type="button">Fill: Chatbot Hallucination</button>
            <button class="btn btn-ghost btn-sm rg-preset" data-preset="bias" type="button">Fill: Hiring Bias</button>
            <button class="btn btn-ghost btn-sm rg-preset" data-preset="shadow" type="button">Fill: Shadow AI Leak</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>Risk ID</label><input id="rg-id" value="RSK-00${state.register.length + 1}" /></div>
          <div class="field"><label>Mapped Controls (NIST / EU / ISO)</label><input id="rg-ctrl" placeholder="e.g., NIST MAP 4.2 | EU Art. 14" /></div>
        </div>
        <div class="field"><label>Risk Description</label><input id="rg-risk" placeholder="What could go wrong?" /></div>
        <div class="field"><label>Mitigation</label><input id="rg-mit" placeholder="Technical or process safeguard" /></div>
        <div class="form-grid">
          <div class="field"><label>Efficacy Test Method</label><input id="rg-test" placeholder="How do you prove the control works?" /></div>
          <div class="field"><label>Test Result</label><input id="rg-res" placeholder="e.g., PASS (98% grounded)" /></div>
          <div class="field"><label>Residual Risk</label><select id="rg-resid"><option>Low</option><option>Medium</option><option>High</option></select></div>
          <div class="field"><label>Formal Risk Acceptance</label><input id="rg-acc" placeholder="Accepted by [Role] until [Date]" /></div>
        </div>
        <button class="btn btn-primary btn-sm" id="rg-add-btn">+ Add to Register</button>
      </div>
    `;
  }

  function bindRegister() {
    document.querySelectorAll(".rg-preset").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const presets = {
          chatbot: {
            ctrl: "NIST MEASURE 2.5 | EU AI Act Art. 50",
            risk: "Customer chatbot invents inaccurate refund or policy terms.",
            mit: "Ground answers in approved policy docs (RAG) + require human approval for refunds.",
            test: "Run 50-prompt golden test set before release and log citation accuracy.",
            res: "PASS (96% grounded)",
            resid: "Low",
            acc: "Head of CX — quarterly review"
          },
          bias: {
            ctrl: "NIST MEASURE 2.11 | EU AI Act Art. 10 & 15 | ISO 42001 A.6.2",
            risk: "AI resume screener scores qualified candidates lower across protected groups.",
            mit: "Remove proxy features + run pre-launch fairness audit + human recruiter review.",
            test: "Measure 4/5ths adverse-impact ratio across demographic test slices.",
            res: "PASS (0.86 ratio)",
            resid: "Medium",
            acc: "VP People — 6-month re-audit"
          },
          shadow: {
            ctrl: "NIST GOVERN 1.2 | ISO 42001 A.10",
            risk: "Staff paste customer PII into unapproved public AI tools.",
            mit: "Publish 1-page AI Acceptable Use Policy + provide enterprise zero-retention AI tool.",
            test: "Quarterly staff attestation + DLP/firewall check for unapproved AI domains.",
            res: "PASS (94% attested)",
            resid: "Low",
            acc: "CISO / IT Lead — annual review"
          }
        };
        const p = presets[e.target.dataset.preset];
        if (!p) return;
        document.getElementById("rg-ctrl").value = p.ctrl;
        document.getElementById("rg-risk").value = p.risk;
        document.getElementById("rg-mit").value = p.mit;
        document.getElementById("rg-test").value = p.test;
        document.getElementById("rg-res").value = p.res;
        document.getElementById("rg-resid").value = p.resid;
        document.getElementById("rg-acc").value = p.acc;
      });
    });
    document.getElementById("rg-add-btn").addEventListener("click", () => {
      const id = document.getElementById("rg-id").value.trim();
      const risk = document.getElementById("rg-risk").value.trim();
      if (!id || !risk) return;
      state.register.push({
        id,
        risk,
        controls: document.getElementById("rg-ctrl").value.trim(),
        mitigation: document.getElementById("rg-mit").value.trim(),
        testMethod: document.getElementById("rg-test").value.trim(),
        testResult: document.getElementById("rg-res").value.trim() || "PENDING",
        residual: document.getElementById("rg-resid").value,
        acceptance: document.getElementById("rg-acc").value.trim()
      });
      saveState();
      render();
    });
    document.querySelectorAll(".reg-del").forEach(btn => {
      btn.addEventListener("click", (e) => {
        state.register.splice(Number(e.target.dataset.idx), 1);
        saveState();
        render();
      });
    });
    document.getElementById("reg-reset-btn").addEventListener("click", () => {
      state.register = [...D.defaultRegister];
      saveState();
      render();
    });
    document.getElementById("reg-md-btn").addEventListener("click", () => {
      const header = "| ID | Risk | Mapped Controls | Mitigation | Efficacy Test | Result | Residual | Acceptance |\n|---|---|---|---|---|---|---|---|";
      const rows = state.register.map(r => `| ${r.id} | ${r.risk} | ${r.controls} | ${r.mitigation} | ${r.testMethod} | ${r.testResult} | ${r.residual} | ${r.acceptance} |`);
      downloadFile("ai-risk-control-register.md", `# AI Risk, Control & Efficacy Register\n\n${header}\n${rows.join("\n")}\n`, "text/markdown");
    });
    document.getElementById("reg-csv-btn").addEventListener("click", () => {
      const q = (s) => `"${String(s || "").replace(/"/g, '""')}"`;
      const lines = ["ID,Risk,Controls,Mitigation,TestMethod,TestResult,Residual,Acceptance"];
      state.register.forEach(r => lines.push([r.id, r.risk, r.controls, r.mitigation, r.testMethod, r.testResult, r.residual, r.acceptance].map(q).join(",")));
      downloadFile("ai-risk-control-register.csv", lines.join("\n"), "text/csv");
    });
  }

  /* ---------------- VIEW 9B: FULL LIFECYCLE 8-ARTIFACT PACK ---------------- */
  function renderLifecyclePack() {
    const lp = state.lifecyclePack;
    return `
      <p class="lead">
        Build a complete, end-to-end <strong>8-artifact AI governance portfolio</strong> for one system (from Design to Decommissioning) mapped to NIST AI RMF—without paying \$3k for a bootcamp.
      </p>
      <div class="card">
        <div class="card-header">
          <div class="field" style="flex:1;margin:0;">
            <label>System Under Governance</label>
            <input id="lc-system" value="${esc(lp.systemName)}" />
          </div>
          <div class="btn-row" style="align-self:flex-end;">
            <button class="btn btn-ghost btn-sm" id="lc-load-btn">Load CreditGuard Example</button>
            <button class="btn btn-ghost btn-sm" id="lc-clear-btn">Clear / Blank</button>
            <button class="btn btn-primary btn-sm" id="lc-export-btn">Export 8-Artifact Portfolio (.md)</button>
          </div>
        </div>
      </div>

      ${lp.artifacts.map((a, idx) => `
        <div class="card">
          <div class="card-header">
            <h3 style="margin:0;">${esc(a.title)}</h3>
            <span class="badge badge-primary">${esc(a.nist)}</span>
          </div>
          <div class="field" style="margin-bottom:0;">
            <textarea class="lc-text" data-idx="${idx}" style="min-height:105px;">${esc(a.content)}</textarea>
          </div>
        </div>
      `).join("")}
    `;
  }

  function bindLifecyclePack() {
    document.getElementById("lc-system").addEventListener("input", (e) => {
      state.lifecyclePack.systemName = e.target.value;
      saveState();
    });
    document.querySelectorAll(".lc-text").forEach(ta => {
      ta.addEventListener("input", (e) => {
        state.lifecyclePack.artifacts[Number(e.target.dataset.idx)].content = e.target.value;
        saveState();
      });
    });
    document.getElementById("lc-load-btn").addEventListener("click", () => {
      state.lifecyclePack = {
        systemName: D.defaultLifecyclePack.systemName,
        artifacts: D.defaultLifecyclePack.artifacts.map(x => ({ ...x }))
      };
      saveState();
      render();
    });
    document.getElementById("lc-clear-btn").addEventListener("click", () => {
      state.lifecyclePack.systemName = "";
      state.lifecyclePack.artifacts.forEach(a => { a.content = ""; });
      saveState();
      render();
    });
    document.getElementById("lc-export-btn").addEventListener("click", () => {
      const lp = state.lifecyclePack;
      const md = `# Full Lifecycle AI Governance Portfolio\n**System:** ${lp.systemName}\n\n` +
        lp.artifacts.map(a => `## ${a.title}\n**NIST AI RMF:** ${a.nist}\n\n${a.content}\n`).join("\n---\n\n");
      downloadFile("full-lifecycle-8-artifact-portfolio.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 10: VOLUNTEERING ---------------- */
  function renderVolunteer() {
    return `
      <p class="lead">How to get real, resume-worthy AI governance experience by helping nonprofits—before you land your first full-time role.</p>
      <div class="grid-2">
        <div class="card">
          <h3>Where to Find Nonprofits Using AI</h3>
          <ul style="padding-left:18px;font-size:13.5px;">
            <li><strong>Catchafire &amp; Taproot Plus:</strong> Filter for "IT Policy", "Data Privacy", "AI Strategy", or "Cybersecurity".</li>
            <li><strong>Local Civic Tech / Code for America Brigades:</strong> Offer to review community AI tools for bias and transparency.</li>
            <li><strong>Small EdTech / Health / Legal-Aid Nonprofits:</strong> Many staff already use ChatGPT/Claude with donor or client data without an Acceptable Use Policy.</li>
            <li><strong>AI Governance Communities:</strong> IAPP, Women in AI Governance, All Tech Is Human, and local university clinics.</li>
          </ul>
        </div>
        <div class="card">
          <h3>2-Week Pro-Bono "AI Governance Starter" Offer</h3>
          <ol style="padding-left:18px;font-size:13.5px;">
            <li><strong>Days 1–3 (Inventory):</strong> Interview 2–3 staff to list every AI tool in use (including shadow AI).</li>
            <li><strong>Days 4–7 (Risk &amp; Policy):</strong> Run 1 high-priority tool through the <em>AI Risk Assessment</em> &amp; tailor a 2-page <em>Acceptable Use Policy</em>.</li>
            <li><strong>Days 8–12 (Controls):</strong> Set up a simple <em>Risk &amp; Control Register</em> (privacy opt-outs, human review, vendor check).</li>
            <li><strong>Day 14 (Handoff):</strong> Present a 20-minute briefing to their leadership + ask for a LinkedIn recommendation &amp; permission to share an anonymized case study.</li>
          </ol>
        </div>
      </div>
      <div class="card">
        <h3>Day 1: Talk to Leadership (Discovery &amp; Alignment)</h3>
        <p style="font-size:13.5px;margin-top:0;">Before auditing tools or writing policies, use your Day 1 leadership conversation to align on sponsorship, risk appetite, and decision rights:</p>
        <ol style="padding-left:18px;font-size:13.5px;">
          <li><strong>Business Goals &amp; AI Appetite:</strong> Which AI initiatives are live, planned, or used informally (shadow AI), and what level of regulatory, privacy, or reputational risk is leadership willing to accept?</li>
          <li><strong>Scope &amp; Priority Systems:</strong> Which departments or workflows come first (e.g., HR screening, donor/customer chatbots, internal LLMs)?</li>
          <li><strong>Decision Rights &amp; Escalation (RACI):</strong> Who approves an AI tool for launch, who owns risk acceptance, and who has authority to pause or override a system?</li>
          <li><strong>Sponsorship &amp; Access:</strong> Confirm sign-off to interview staff for the Days 1–3 tool inventory and agree on the Day 14 briefing deliverables.</li>
        </ol>
      </div>
      <div class="card">
        <h3>Outreach Pitch Template</h3>
        <pre>Subject: Pro-bono help: 2-week AI Governance &amp; Safe-Use Starter for [Nonprofit Name]

Hi [Name],
I'm an AI governance practitioner building practical experience helping mission-driven teams use AI safely. Many nonprofits are adopting tools like ChatGPT or AI donor/client tools faster than their policies can keep up.

I'd love to donate ~8-10 hours over two weeks to deliver three concrete artifacts for [Nonprofit Name] at no cost:
1. A lightweight AI Tool Inventory &amp; Risk Snapshot
2. A tailored Staff AI Acceptable Use Policy (protecting donor/client privacy)
3. A simple Vendor &amp; Human-Oversight Checklist

Happy to share sample templates first. Would a 15-minute intro call next week work?
Best,
[Your Name]</pre>
      </div>
    `;
  }

  /* ---------------- VIEW 10B: INTERVIEW PREP & MOCK ---------------- */
  function renderInterviewPrep() {
    const ip = state.interviewPrep;
    const qs = D.interviewQuestions || [];
    const practicedCount = qs.filter(q => ip.practiced[q.id]).length;

    return `
      <p class="lead">Prepare how you open the interview, walk through your portfolio work products, and practice realistic mock Q&amp;A—all saved locally.</p>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 style="margin:0;">1. How to Start ("Tell Me About Yourself")</h3>
            <span class="badge badge-primary">60-Sec Opener</span>
          </div>
          <p style="font-size:13px;color:var(--text-muted);margin-top:0;">
            Formula: <strong>Background</strong> &rarr; <strong>Why AI Governance</strong> &rarr; <strong>Hands-On Portfolio Proof</strong> &rarr; <strong>Target Impact</strong>.
          </p>
          <div class="field" style="margin-bottom:0;">
            <label>Your 60-Second Opener (Editable)</label>
            <textarea id="ip-pitch" style="min-height:130px;">${esc(ip.pitch)}</textarea>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 style="margin:0;">2. "Walk Me Through Your Work" Script</h3>
            <span class="badge badge-accent">Portfolio Walkthrough</span>
          </div>
          <p style="font-size:13px;color:var(--text-muted);margin-top:0;">
            Use a 4-step arc: <strong>Context &amp; Tiering</strong> &rarr; <strong>Risks</strong> &rarr; <strong>Controls &amp; Tests</strong> &rarr; <strong>Register Outcome</strong>.
          </p>
          <div class="field" style="margin-bottom:0;">
            <label>Your 2-Minute Walkthrough Script (Editable)</label>
            <textarea id="ip-walkthrough" style="min-height:130px;">${esc(ip.walkthrough)}</textarea>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 style="margin:0;">3. Mock Interview Q&amp;A Practice</h3>
            <p style="font-size:13px;color:var(--text-muted);margin:4px 0 0;">Practiced: <strong>${practicedCount} / ${qs.length}</strong> questions</p>
          </div>
          <button class="btn btn-primary btn-sm" id="ip-export-btn">Export Prep Sheet (.md)</button>
        </div>

        ${qs.map((q, idx) => {
          const isRev = !!ip.revealed[q.id];
          const isPrac = !!ip.practiced[q.id];
          return `
            <div class="card" style="margin-bottom:12px;background:var(--surface-alt);">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <div>
                  <span class="badge badge-accent">${esc(q.category)}</span>
                  <h4 style="margin:6px 0 4px;">Q${idx + 1}. ${esc(q.question)}</h4>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                  <label style="display:flex;align-items:center;gap:5px;font-size:12.5px;cursor:pointer;">
                    <input type="checkbox" class="ip-prac" data-id="${q.id}" ${isPrac ? "checked" : ""} />
                    Practiced
                  </label>
                  <button class="btn btn-secondary btn-sm ip-toggle-ans" data-id="${q.id}">${isRev ? "Hide Sample" : "Show Sample Answer"}</button>
                </div>
              </div>
              ${isRev ? `<div class="callout" style="margin:8px 0;background:var(--surface);"><strong>Sample Strong Answer:</strong> ${esc(q.sampleAnswer)}</div>` : ""}
              <div class="field" style="margin:8px 0 0;">
                <label>Your Answer Notes</label>
                <textarea class="ip-note" data-id="${q.id}" placeholder="Draft your bullet points or STAR example here..." style="min-height:64px;">${esc(ip.notes[q.id] || "")}</textarea>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function bindInterviewPrep() {
    document.getElementById("ip-pitch").addEventListener("input", (e) => {
      state.interviewPrep.pitch = e.target.value;
      saveState();
    });
    document.getElementById("ip-walkthrough").addEventListener("input", (e) => {
      state.interviewPrep.walkthrough = e.target.value;
      saveState();
    });
    document.querySelectorAll(".ip-prac").forEach(cb => {
      cb.addEventListener("change", (e) => {
        state.interviewPrep.practiced[e.target.dataset.id] = e.target.checked;
        saveState();
        render();
      });
    });
    document.querySelectorAll(".ip-toggle-ans").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        state.interviewPrep.revealed[id] = !state.interviewPrep.revealed[id];
        saveState();
        render();
      });
    });
    document.querySelectorAll(".ip-note").forEach(ta => {
      ta.addEventListener("input", (e) => {
        state.interviewPrep.notes[e.target.dataset.id] = e.target.value;
        saveState();
      });
    });
    document.getElementById("ip-export-btn").addEventListener("click", () => {
      const ip = state.interviewPrep;
      const qs = D.interviewQuestions || [];
      const md = `# AI Governance Interview Prep & Mock Notes\n\n` +
        `## 60-Second Opener\n${ip.pitch}\n\n` +
        `## Portfolio Walkthrough Script\n${ip.walkthrough}\n\n` +
        `## Mock Q&A\n` +
        qs.map((q, i) =>
          `### Q${i + 1}. ${q.question}\n` +
          `- **Category:** ${q.category}\n` +
          `- **Practiced:** ${ip.practiced[q.id] ? "Yes" : "No"}\n` +
          `- **Sample Answer:** ${q.sampleAnswer}\n` +
          `- **My Notes:** ${ip.notes[q.id] || "_None yet_"}\n`
        ).join("\n");
      downloadFile("ai-governance-interview-prep.md", md, "text/markdown");
    });
  }

  /* ---------------- VIEW 11: GITHUB PORTFOLIO GUIDE ---------------- */
  function renderGithubGuide() {
    return `
      <p class="lead">Yes—you should absolutely put this on GitHub! It hosts your offline workbench for free via GitHub Pages AND showcases your work products to hiring managers.</p>
      <div class="card">
        <h3>Recommended GitHub Repository Structure</h3>
        <pre>ai-governance-portfolio/
├── README.md                  # Your 1-page summary + links to all work products
├── index.html                 # This offline workbench (hostable on GitHub Pages)
├── styles.css
├── app.js
├── data.js
└── portfolio-work-products/   # Exported .md files from the studios above
    ├── 01-talentflow-risk-assessment.md
    ├── 02-northstar-governance-charter.md
    ├── 03-eu-ai-act-high-risk-checklist.md
    ├── 04-ai-failure-case-studies.md
    └── 05-risk-control-efficacy-register.md</pre>
      </div>
      <div class="card">
        <h3>Publish to GitHub &amp; GitHub Pages in 4 Commands</h3>
        <pre>git init
git add .
git commit -m "Initial AI Governance Workbench and portfolio"
git branch -M main
git remote add origin https://github.com/&lt;YOUR-USERNAME&gt;/ai-governance-portfolio.git
git push -u origin main</pre>
        <p style="font-size:13.5px;margin-bottom:0;">
          Then go to your repo on GitHub &rarr; <strong>Settings &rarr; Pages &rarr; Source: Deploy from branch (main / root)</strong>.
          You'll get a live URL and anyone can also download the ZIP to run 100% offline.
        </p>
      </div>
    `;
  }

  /* ---------------- INIT & GLOBAL EVENTS ---------------- */
  window.__go = setView;

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("export-docs-btn").addEventListener("click", () => {
    const md = [
      "# AI Governance Workbench — Complete Documentation & Playbook",
      "",
      "## 0. How the Frameworks Stack (Law → Values → Process → Systems)",
      "| Layer | Framework / Standard | What Job It Does |",
      "|---|---|---|",
      ...D.frameworkStack.map(f => `| ${f.layer} | ${f.framework} | ${f.job} |`),
      "",
      "## 1. Governance Maturity Blueprint (NIST AI RMF)",
      ...D.maturityRoadmap.map(r => `- **${r.level} (${r.focus}):** ${r.characteristics} _Next:_ ${r.nextStep}`),
      "",
      "## 1B. NIST AI RMF 1.0 → SI RMF 2.0 Draft (SP 2400-101.ipd) Crosswalk",
      "| Area | NIST AI RMF 1.0 (AI 100-1) | SI RMF 2.0 Draft (SP 2400-101.ipd) | Practitioner Check |",
      "|---|---|---|---|",
      ...D.nistCrosswalk.map(c => `| ${c.area} | ${c.v1} | ${c.v2} | ${c.check} |`),
      "",
      "## 2. 10-Day Skill Sprint",
      ...D.sprintDays.map(d => `### Day ${d.day}: ${d.title} (${d.phase})\n- **Action:** ${d.action}\n` + d.checklist.map(c => `- [ ] ${c}`).join("\n")),
      "",
      "## 3. Day 1: Talk to Leadership (Discovery & Alignment)",
      "1. **Business Goals & AI Appetite:** Identify live, planned, and shadow AI tools and acceptable risk levels.",
      "2. **Scope & Priority Systems:** Agree on which workflows/departments come first.",
      "3. **Decision Rights & Escalation (RACI):** Confirm who approves launches, accepts risk, and can pause/override a system.",
      "4. **Sponsorship & Access:** Secure sign-off for Days 1-3 staff inventory and Day 14 leadership briefing.",
      "",
      "## 4. EU AI Act Risk Tiers",
      "- **Prohibited (Unacceptable):** Banned practices (social scoring, manipulative subliminal AI).",
      "- **High-Risk (Annex III):** HR, credit, healthcare, critical infrastructure (Articles 9-15, FRIA).",
      "- **Limited-Risk:** Transparency/disclosure obligations (Art. 50 chatbots, deepfakes).",
      "- **GPAI:** Foundation/general-purpose AI model obligations (Art. 53-55).",
      "",
      "## 5. How to Use the Risk Register (5 Plain-English Steps)",
      "1. **Risk:** What could go wrong?",
      "2. **Safeguard (Control + Mitigation):** What rule or tech stops it?",
      "3. **Efficacy Test:** How do you prove the safeguard works?",
      "4. **Residual Risk:** How risky is it after the safeguard? (Low / Medium / High)",
      "5. **Acceptance:** Which leader signs off on that leftover risk?",
      "",
      "### Current Risk Register",
      "| ID | Risk | Mapped Controls | Mitigation | Efficacy Test | Result | Residual | Acceptance |",
      "|---|---|---|---|---|---|---|---|",
      ...state.register.map(r => `| ${r.id} | ${r.risk} | ${r.controls} | ${r.mitigation} | ${r.testMethod} | ${r.testResult} | ${r.residual} | ${r.acceptance} |`),
      "",
      "## 6. Interview Prep & Mock Q&A",
      `### 60-Second Opener\n${state.interviewPrep.pitch}`,
      "",
      `### Portfolio Walkthrough\n${state.interviewPrep.walkthrough}`,
      "",
      ...(D.interviewQuestions || []).map((q, i) => `### Q${i + 1}. ${q.question}\n- **Category:** ${q.category}\n- **Sample Answer:** ${q.sampleAnswer}\n- **My Notes:** ${state.interviewPrep.notes[q.id] || "_None yet_"}\n`)
    ].join("\n");
    downloadFile("ai-governance-documentation.md", md, "text/markdown");
  });

  document.getElementById("export-all-btn").addEventListener("click", () => {
    downloadFile("ai-governance-workbench-backup.json", JSON.stringify(state, null, 2), "application/json");
  });

  render();
})();
