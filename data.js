// Offline data store for AI Governance Workbench
// Grounded in NIST AI RMF 1.0 (AI 100-1), SI RMF 2.0 IPD (SP 2400-101.ipd), EU AI Act, ISO/IEC 42001, and the 10-Day Skill Sprint.

window.AIG_DATA = {
  sprintDays: [
    {
      day: 1,
      phase: "Foundations",
      title: "How AI Actually Works",
      skill: "Understanding AI systems at a conceptual level",
      concepts: ["Machine Learning", "Training Data", "Models", "Inference", "Neural Networks"],
      action: "Complete Google's 'Introduction to Generative AI' (~45 min) and summarize ML vs. traditional rules in plain English.",
      targetView: "overview",
      targetLabel: "Open Big Picture Overview",
      externalLinks: [
        { label: "Google Intro to Generative AI", url: "https://www.cloudskillsboost.google/course_templates/536" }
      ],
      checklist: [
        "I can explain what machine learning is in one sentence",
        "I understand the difference between training and inference",
        "I can describe what a 'model' is to a non-technical person"
      ],
      explanations: [
        "Machine learning is teaching a computer to spot patterns from examples instead of programming step-by-step if/then rules.",
        "Training is when the system studies past data to learn patterns (like studying for an exam). Inference is when the live system uses what it learned to answer new inputs (taking the exam).",
        "A model is the mathematical 'brain' or pattern-matcher produced after training—you feed it inputs (like a resume or prompt) and it outputs a prediction or text."
      ]
    },
    {
      day: 2,
      phase: "Foundations",
      title: "Where AI Goes Wrong",
      skill: "Identifying AI failure modes and their consequences",
      concepts: ["Bias", "Hallucination", "Data Leakage", "Drift", "Adversarial Attacks"],
      action: "Analyze 3 major AI failures in the Failure Analyzer tab: Amazon hiring, Optum healthcare, and Air Canada chatbot.",
      targetView: "failures",
      targetLabel: "Open AI Failure Analyzer",
      externalLinks: [
        { label: "MIT AI Risk Repository", url: "https://airisk.mit.edu" }
      ],
      checklist: [
        "I can explain what went wrong in each case",
        "I understand why these failures weren't caught earlier",
        "I can describe at least 3 AI failure modes"
      ],
      explanations: [
        "Amazon: historical male-dominated hiring data taught the model to penalize women's resumes. Optum: healthcare cost was used as a proxy for sickness, under-referring Black patients. Air Canada: chatbot hallucinated a fake refund policy.",
        "Teams tested only overall accuracy—not demographic fairness, proxy bias, or real-world edge cases—and lacked pre-launch governance gates or human-override monitoring.",
        "1) Bias (unfair outcomes from skewed data/proxies), 2) Hallucination (confident false answers), 3) Drift (performance degrading as real-world data changes)."
      ]
    },
    {
      day: 3,
      phase: "Foundations",
      title: "What AI Governance Actually Is",
      skill: "Defining AI governance and its four function clusters",
      concepts: ["Policy & Compliance", "Ethics & Responsible AI", "Risk & Security", "Audit & Assurance"],
      action: "Map the 4 clusters, list 2-3 job titles per cluster, and rank your career interest.",
      targetView: "interview-prep",
      targetLabel: "Open Interview Prep & Mock",
      checklist: [
        "I can define AI governance in one sentence",
        "I can name and describe all four function clusters",
        "I have a preliminary sense of which cluster interests me most"
      ],
      explanations: [
        "AI governance is the set of policies, risk checks, human oversight, and audit evidence that ensures AI systems are safe, legal, and trustworthy.",
        "1) Policy & Compliance (laws, EU AI Act, Acceptable Use), 2) Ethics & Responsible AI (fairness, transparency, impact assessments), 3) Risk & Security (threat modeling, red-teaming, vendor checks), 4) Audit & Assurance (ISO 42001, control testing, evidence).",
        "Pick the cluster closest to your strengths (e.g., legal/policy -> Compliance; cyber/IT -> Risk & Security; audit/GRC -> Audit & Assurance)."
      ]
    },
    {
      day: 4,
      phase: "Frameworks",
      title: "NIST AI Risk Management Framework (1.0 & 2.0 Draft)",
      skill: "Applying Govern, Map, Measure, Manage across the AI lifecycle",
      concepts: ["Govern", "Map", "Measure", "Manage", "SI RMF 2.0 shifts (control registry, override tracking, authorization)"],
      action: "Read the NIST AI RMF executive summary and review the 1.0 vs. 2.0 Draft crosswalk.",
      targetView: "nist",
      targetLabel: "Open NIST RMF & IR 8605",
      externalLinks: [
        { label: "NIST AI RMF Official Site", url: "https://www.nist.gov/itl/ai-risk-management-framework" }
      ],
      checklist: [
        "I can explain all 4 NIST functions (Govern, Map, Measure, Manage)",
        "I know key 2.0 Draft shifts (MAP 4.2 control registry, MEASURE 3.3 override tracking, MANAGE 1.1 authorization)"
      ],
      explanations: [
        "GOVERN = set rules, roles & risk appetite; MAP = inventory systems & context; MEASURE = test for bias, security & accuracy; MANAGE = approve launches, monitor drift & decommission unsafe AI.",
        "NIST SI RMF 2.0 Draft (SP 2400-101.ipd) adds an explicit internal Control Registry (MAP 4.2), tracking human overrides (MEASURE 3.3), formal launch/reauthorization sign-off (MANAGE 1.1), and tolerance-based decommissioning (MANAGE 2.4)."
      ]
    },
    {
      day: 5,
      phase: "Frameworks",
      title: "EU AI Act Basics",
      skill: "Classifying AI systems by EU risk tier",
      concepts: ["Unacceptable Risk", "High-Risk (Annex III)", "Limited Risk (Transparency)", "Minimal Risk", "GPAI"],
      action: "Run a hypothetical system through the EU AI Act Checklist studio.",
      targetView: "eu-checklist",
      targetLabel: "Open EU AI Act Checklist",
      externalLinks: [
        { label: "EU AI Act Explorer", url: "https://artificialintelligenceact.eu/" }
      ],
      checklist: [
        "I can distinguish the 4 EU AI Act risk tiers",
        "I know which obligations apply to High-Risk systems (Articles 9-15)"
      ],
      explanations: [
        "1) Prohibited/Unacceptable (banned, e.g., social scoring), 2) High-Risk (Annex III: HR, credit, health—strict rules), 3) Limited-Risk (chatbots/deepfakes—must disclose AI), 4) Minimal-Risk (spam filters—no special EU AI Act rules), plus GPAI rules for foundation models.",
        "High-Risk systems need risk management (Art. 9), data governance (Art. 10), technical docs (Art. 11), logging (Art. 12), transparency (Art. 13), human oversight (Art. 14), accuracy/security (Art. 15), and Fundamental Rights Impact Assessments (Art. 27)."
      ]
    },
    {
      day: 6,
      phase: "Frameworks",
      title: "ISO/IEC 42001 Overview",
      skill: "Understanding the certifiable AI Management System (AIMS) standard",
      concepts: ["PDCA Cycle", "Clause 4-10 structure (like ISO 27001)", "Statement of Applicability", "Internal Audit"],
      action: "Compare ISO 42001's management system approach with NIST's risk-management approach.",
      targetView: "iso-42001",
      targetLabel: "Open ISO 42001 Readiness",
      externalLinks: [
        { label: "ISO/IEC 42001 Overview", url: "https://www.iso.org/standard/81230.html" }
      ],
      checklist: [
        "I understand why ISO 42001 is certifiable whereas NIST AI RMF is voluntary",
        "I can explain how NIST functions plug into an ISO 42001 AIMS"
      ],
      explanations: [
        "NIST AI RMF is flexible guidance—nobody audits and certifies you against it. ISO/IEC 42001 is an international management system standard (like ISO 27001) that an accredited auditor can formally certify.",
        "ISO 42001 says 'have a repeatable risk & governance process with evidence'; NIST AI RMF (Govern, Map, Measure, Manage) gives you the practical playbook to run that process."
      ]
    },
    {
      day: 7,
      phase: "Specialized Skills",
      title: "AI Risk Assessment",
      skill: "Identifying, categorizing, and prioritizing AI risks",
      concepts: ["Risk Categories (Bias, Security, Reliability, Privacy)", "Likelihood vs. Severity", "Controls & Mitigations"],
      action: "Complete a full AI Risk Assessment for a hypothetical company in the Risk Assessment studio.",
      targetView: "risk-assessment",
      targetLabel: "Open AI Risk Assessment",
      externalLinks: [
        { label: "MIT AI Risk Repository", url: "https://airisk.mit.edu" }
      ],
      checklist: [
        "I have created a structured AI Risk Assessment",
        "I can score inherent vs. residual risk"
      ],
      explanations: [
        "A good assessment names the system, its EU/NIST tier, affected people, top failure modes (bias, privacy, security), safeguards, and an owner.",
        "Inherent risk = how bad/likely the risk is BEFORE any safeguards. Residual risk = how much risk remains AFTER your safeguards and tests are in place."
      ]
    },
    {
      day: 8,
      phase: "Specialized Skills",
      title: "AI Ethics & Responsible AI Principles",
      skill: "Operationalizing fairness, transparency, accountability, and human oversight",
      concepts: ["Fairness", "Explainability vs. Interpretability", "Human Oversight", "Accountability"],
      action: "Draft a Governance Charter with clear human-override and decommissioning thresholds.",
      targetView: "governance-template",
      targetLabel: "Open Governance Charter",
      externalLinks: [
        { label: "OECD AI Principles", url: "https://oecd.ai/en/ai-principles" }
      ],
      checklist: [
        "I can distinguish explainability (how it works) from interpretability (what the output means)",
        "I have defined concrete accountability & escalation rules"
      ],
      explanations: [
        "Explainability = understanding how the model reached a decision (e.g., which features mattered most). Interpretability = whether a human can understand what the output means in plain business/legal terms.",
        "Write down: who approves launch, when humans must step in (e.g., high-stakes rejections), and what metric threshold triggers pausing or shutting down the AI."
      ]
    },
    {
      day: 9,
      phase: "Specialized Skills",
      title: "AI Security & Control Efficacy Testing",
      skill: "Testing controls against AI-specific threats (OWASP Top 10 for LLMs)",
      concepts: ["Prompt Injection", "Data Poisoning", "Model Extraction", "Jailbreaking", "Efficacy Evidence"],
      action: "Map controls and define efficacy tests in the Controls, Tests & Register studio.",
      targetView: "controls-register",
      targetLabel: "Open Controls, Tests & Register",
      externalLinks: [
        { label: "OWASP Top 10 for LLMs", url: "https://genai.owasp.org/llm-top-10/" },
        { label: "NIST IR 8605 AI Security Overlays", url: "https://www.nist.gov/news-events/news/2026/12/control-overlays-si-systems-nist-invites-public-comment-new-ir-8605-series" }
      ],
      howTo: [
        "Pick 1 threat & safeguard (e.g., Prompt Injection -> Input/Output Guardrail).",
        "Write a concrete test (e.g., 'Run 20 adversarial prompt-injection tests').",
        "Set a clear pass/fail threshold (e.g., 'Must block >= 95% of attacks').",
        "Log the test result & evidence in Controls, Tests & Register (use the 'Fill: Chatbot Hallucination' button to see a complete example)."
      ],
      checklist: [
        "I can name at least 4 OWASP LLM Top 10 threats",
        "I know how to verify whether a control actually works (test method + evidence)"
      ],
      explanations: [
        "Key threats: 1) Prompt Injection (hiding malicious instructions), 2) Sensitive Information Disclosure (leaking PII/secrets), 3) Data & Model Poisoning (corrupting training data), 4) Excessive Agency (letting an AI take unapproved actions).",
        "Never stop at 'we have a policy.' Define a test method (e.g., 50-prompt red-team set), a pass bar (>= 95% blocked), and save the test log as evidence."
      ]
    },
    {
      day: 10,
      phase: "Synthesis",
      title: "Put It All Together & Publish Portfolio",
      skill: "Articulating your governance process and exporting work products",
      concepts: ["1-Page Governance Summary", "GitHub Portfolio", "Nonprofit Pro-Bono Pitch"],
      action: "Export your work products as Markdown and push them to a structured GitHub repository.",
      targetView: "github-guide",
      targetLabel: "Open GitHub Portfolio Guide",
      checklist: [
        "I have exported at least 3 portfolio work products",
        "I have a clear 30-day specialization and volunteering plan"
      ],
      explanations: [
        "Export your AI Risk Assessment, EU AI Act Checklist, and Controls/Risk Register (or Full Lifecycle 8-Artifact Pack) as Markdown so hiring managers can read them directly on GitHub.",
        "Use the Nonprofit Volunteering tab to pitch a 2-week pro-bono AI governance starter (inventory + AUP + checklist) and practice your story in Interview Prep & Mock."
      ]
    }
  ],

  nistCrosswalk: [
    { area: "Name & Scope", v1: "Artificial Intelligence Risk Management Framework (AI 100-1, Jan 2023)", v2: "Super Intelligence Risk Management Framework (SP 2400-101.ipd, Dec 2026); uses same 2020 statutory AI definition", check: "Treat 'SI' in contracts/policies as 'AI'; nothing new in scope." },
    { area: "Purpose", v1: "Voluntary, rights-preserving; trustworthy and responsible AI", v2: "Accelerate enterprise adoption, maximize value, avoid rigid compliance", check: "Anchor rights-based controls to law/contract if not in 2.0's purpose text." },
    { area: "Societal Language", v1: "Affected communities, diverse teams, environmental impact, 'People & Planet' center", v2: "Removed or reduced; diagram center is now 'Impacts'", check: "Keep community/environmental controls where EU AI Act or contracts require them." },
    { area: "Trustworthiness", v1: "7 characteristics in a hierarchy ('only as strong as its weakest')", v2: "8 equal tiles (Accuracy split out; Bias = statistical systematic error); prioritize 'to varying degrees'", check: "Document your organization's explicit trade-off thresholds." },
    { area: "MAP 4.2", v1: "Third-party risk management", v2: "Adds an explicit registry of internal risk controls", check: "Maintain a living Control Registry (see Controls & Register tab)." },
    { area: "MEASURE 3.3", v1: "Feedback processes for end users", v2: "Adds tracking and measuring of human overrides", check: "Log every human override and review override rates monthly." },
    { area: "MANAGE 1.1", v1: "Should development or deployment proceed?", v2: "Formal system authorization and reauthorization", check: "Gate launch and major model/prompt changes behind sign-off." },
    { area: "MANAGE 2.4", v1: "Decommissioning safely without increasing risks", v2: "Decommissioning triggered when a system exceeds organizational risk tolerance", check: "Name who can hit the brakes and at what metric threshold." }
  ],

  frameworkStack: [
    { layer: "1. Law (Binding Obligation)", framework: "EU AI Act", job: "Sets the non-negotiable legal floor when in scope (Prohibited, High-Risk Art. 9–15 & FRIA, Limited-Risk Art. 50, GPAI; fines up to EUR 35M / 7% for prohibited practices)." },
    { layer: "2. Values (North Star)", framework: "OECD AI Principles", job: "Defines what trustworthy AI should respect (human rights, transparency, accountability) and provides the shared AI-system definition." },
    { layer: "3. Process & Testing", framework: "NIST AI RMF + ARIA", job: "Structures risk work (Govern, Map, Measure, Manage; SI RMF 2.0 Draft SP 2400-101.ipd) and evaluates AI in context via ARIA red-teaming & CoRIx robustness." },
    { layer: "4. Systems & Evidence", framework: "ISO/IEC 22989, 42001 & 42005", job: "22989 = shared vocabulary; 42001 = certifiable AI Management System (AIMS); 42005 = impact-assessment guidance (works alongside GDPR DPIA & EU FRIA)." }
  ],

  maturityRoadmap: [
    {
      level: "Level 1: Ad-Hoc",
      nistFocus: "Informal awareness",
      characteristics: "Shadow AI usage; no AI inventory; ad-hoc prompt/model changes; no risk register.",
      nextStep: "Create an AI System Inventory and adopt a 1-page Acceptable Use Policy."
    },
    {
      level: "Level 2: Repeatable",
      nistFocus: "GOVERN + MAP",
      characteristics: "Basic AI Risk Assessment before launch; EU AI Act tiering; named system owners.",
      nextStep: "Standardize control mapping (NIST + EU AI Act) and launch a central Risk Register."
    },
    {
      level: "Level 3: Defined & Integrated",
      nistFocus: "MEASURE + MANAGE",
      characteristics: "Pre-deployment authorization gates (MANAGE 1.1); documented risk tolerance; efficacy testing & red-teaming.",
      nextStep: "Automate override logging (MEASURE 3.3), drift monitoring, and formal risk acceptance workflows."
    },
    {
      level: "Level 4: Measured & Auditable",
      nistFocus: "Continuous Improvement (ISO 42001)",
      characteristics: "Periodic control efficacy audits, live KPIs (override rate, hallucination rate, fairness drift), clear decommissioning triggers.",
      nextStep: "Pursue ISO/IEC 42001 certification or independent third-party assurance."
    }
  ],

  mitTaxonomy: {
    source: "MIT AI Risk Repository (airisk.mit.edu)",
    causalDimensions: [
      { dim: "Entity", values: "Human vs. AI vs. Other (who/what caused the risk)" },
      { dim: "Intent", values: "Intentional vs. Unintentional" },
      { dim: "Timing", values: "Pre-deployment (data/training) vs. Post-deployment (inference/use)" }
    ],
    domains: [
      {
        num: 1,
        name: "Discrimination & Toxicity",
        subdomains: "Unfair discrimination & misrepresentation; Exposure to toxic content; Unequal performance across groups",
        nistLink: "NIST Fair / MEASURE 2.11",
        exampleControl: "Disparate impact testing (4/5ths rule) + toxicity output filters"
      },
      {
        num: 2,
        name: "Privacy & Security",
        subdomains: "Compromise of privacy by obtaining/leaking/inferring sensitive info; AI system security vulnerabilities & attacks",
        nistLink: "NIST Privacy-Enhanced / Secure & Resilient",
        exampleControl: "PII redaction, zero-data-retention APIs, prompt-injection red-teaming"
      },
      {
        num: 3,
        name: "Misinformation",
        subdomains: "False or misleading information (hallucinations); Pollution of the information ecosystem & loss of consensus reality",
        nistLink: "NIST Valid & Reliable / Accurate",
        exampleControl: "RAG grounding with mandatory citations + confidence abstention"
      },
      {
        num: 4,
        name: "Malicious Actors & Misuse",
        subdomains: "Disinformation, surveillance & influence; Cyberattacks, weapon development; Fraud, scams & impersonation",
        nistLink: "NIST Secure & Resilient / GOVERN",
        exampleControl: "Abuse-detection rate limits, KYC/identity checks, refusal policies"
      },
      {
        num: 5,
        name: "Human-Computer Interaction",
        subdomains: "Overreliance & unsafe use (automation bias); Loss of human agency; Manipulation & emotional attachment",
        nistLink: "NIST Explainable & Interpretable / MEASURE 3.3",
        exampleControl: "Human-in-the-loop sign-off, override rate monitoring, clear AI disclosure"
      },
      {
        num: 6,
        name: "Socioeconomic & Environmental Harms",
        subdomains: "Power concentration; Labor/employment displacement; Economic inequality; Environmental & energy impact",
        nistLink: "NIST MAP 1 / MEASURE 2.12 (Resource-efficiency)",
        exampleControl: "Worker transition/impact review, model right-sizing & compute tracking"
      },
      {
        num: 7,
        name: "AI System Safety, Failures & Limitations",
        subdomains: "AI pursuing own goals / misalignment; Lack of capability or robustness; Lack of transparency/interpretability; Dangerous capabilities",
        nistLink: "NIST Safe / MANAGE 1.1 & 2.4",
        exampleControl: "Sandboxed agent permissions (least privilege), kill-switch & decommissioning thresholds"
      }
    ]
  },

  industries: [
    {
      id: "hr",
      name: "HR & Recruiting",
      useCases: "Resume screening, candidate ranking, automated video interview scoring",
      euTier: "High-Risk (Annex III, Category 4: Employment & workers management)",
      keyLaws: ["EU AI Act (Articles 9-15, FRIA)", "NYC Local Law 144 (Bias Audits)", "EEOC / Title VII / ADA"],
      nistFocus: "Fairness (systematic error), Interpretability for candidates, Human-in-the-loop override tracking (MEASURE 3.3)",
      mustHaveControls: [
        "Annual independent disparate impact / bias audit across protected groups",
        "Candidate notice & right to human review before adverse decision",
        "Strict prohibition on proxy features (zip code, graduation year)"
      ]
    },
    {
      id: "healthcare",
      name: "Healthcare & Clinical Support",
      useCases: "Triage prioritization, diagnostic imaging support, clinical note summarization",
      euTier: "High-Risk (Annex I / Medical Devices MDR or Annex III essential services)",
      keyLaws: ["EU AI Act", "FDA SaMD (Software as a Medical Device)", "HIPAA / GDPR Health Data"],
      nistFocus: "Safe (clinical harm), Valid & Reliable, Privacy-Enhanced (no PHI in public LLM training)",
      mustHaveControls: [
        "Clinical validation across diverse patient demographics (avoiding Optum-style cost-proxy bias)",
        "Zero-retention BAA / private VPC hosting for patient data",
        "Clinician-in-the-loop sign-off with logged override reasons"
      ]
    },
    {
      id: "finance",
      name: "Financial Services & Credit",
      useCases: "Credit underwriting, fraud detection, AML alerting, customer advisory chatbots",
      euTier: "High-Risk for creditworthiness/scoring (Annex III, Category 5b); Limited Risk for chatbots",
      keyLaws: ["EU AI Act", "ECOA / Regulation B (Adverse Action Notices)", "FCRA", "SR 11-7 (Model Risk Management)"],
      nistFocus: "Explainable & Interpretable (adverse action reasons), Secure & Resilient, Accountable",
      mustHaveControls: [
        "SHAP/feature-attribution explanations mapped to concrete Adverse Action reason codes",
        "Model Risk Management (SR 11-7) independent validation & challenger models",
        "Hallucination guardrails & RAG citation checks on customer-facing bots"
      ]
    },
    {
      id: "saas",
      name: "B2B SaaS & Customer Support GenAI",
      useCases: "Support chatbots, knowledge-base copilots, automated email drafting",
      euTier: "Limited Risk (Article 50 Transparency obligations) unless embedded in a High-Risk domain",
      keyLaws: ["EU AI Act Art. 50 (AI disclosure)", "GDPR / CCPA", "Consumer Protection / Contract Law (Air Canada precedent)"],
      nistFocus: "Secure & Resilient (OWASP LLM Top 10), Groundedness / Hallucination control, Third-party vendor governance",
      mustHaveControls: [
        "Clear disclosure that user is interacting with an AI system",
        "RAG grounding + policy-bound response filtering (no unauthorized refunds/promises)",
        "Prompt injection & PII redaction middleware"
      ]
    }
  ],

  defaultRiskAssessment: {
    company: "TalentFlow HR (Hypothetical Series B SaaS)",
    systemName: "TalentFlow Ranker v2.1",
    purpose: "Screens incoming job applications and ranks candidates 0-100 against job descriptions for enterprise recruiters.",
    aiType: "Embedding similarity + fine-tuned classifier + LLM rationale generator",
    euTier: "High-Risk (EU AI Act Annex III — Employment)",
    stakeholders: "Job applicants, enterprise HR recruiters, hiring managers, legal/compliance",
    dataInputs: "Resumes (PDF/text), job descriptions, historical hiring outcomes (excluded from direct scoring after review)",
    risks: [
      "Historical gender/age proxy bias in training data causing disparate impact",
      "LLM rationale hallucinating candidate qualifications not present in resume",
      "Recruiter automation bias (rubber-stamping top AI scores without review)",
      "PII leakage across tenant workspaces or into third-party LLM logs"
    ],
    likelihood: "4 - Likely",
    severity: "4 - High (Legal, regulatory & career harm)",
    mitigations: "Strip protected attributes & proxies; enforce RAG citation of exact resume lines; require human review for all rejections; zero-data-retention API.",
    residualRisk: "Medium (Requires quarterly bias audit + monthly override-rate review)"
  },

  defaultCharter: {
    orgName: "Northstar FinTech (Hypothetical)",
    owner: "Chief Risk Officer & AI Governance Committee",
    scope: "All internally built, fine-tuned, and third-party vendor AI/ML systems used in product, operations, or customer support.",
    riskTolerance: "Zero tolerance for unmitigated High-Risk regulatory violations or ungrounded financial advice. Max 3% critical hallucination rate in sandbox before launch; max 15% human override rate in production.",
    authGate: "MANAGE 1.1: No AI system may enter production without (1) AI System Card, (2) Risk Assessment, (3) Security/Bias Efficacy Test Pass, and (4) CRO + Engineering Lead sign-off. Reauthorization required on major model or prompt changes.",
    overridePolicy: "MEASURE 3.3: All human overrides of AI recommendations must be logged with reason codes. Override rates >15% over 14 days trigger mandatory model review.",
    decommission: "MANAGE 2.4: Any system exceeding risk tolerance for >7 days without an approved remediation plan is paused or decommissioned by the AI Governance Chair."
  },

  defaultFailures: [
    {
      id: "amazon-hiring",
      title: "Amazon AI Recruiting Tool (2018)",
      mode: "Bias (Historical Proxy Discrimination)",
      whatHappened: "An internal resume-scoring model trained on 10 years of mostly male tech resumes penalized resumes containing 'women's' (e.g., 'women's chess club') and downgraded graduates of two all-women's colleges.",
      rootCause: "Training data reflected historical gender imbalance; removing explicit gender labels failed because correlated proxies remained.",
      controlsMissed: "MAP 5 (Impact assessment), MEASURE 2.11 (Fairness/disparate impact testing), GOVERN 3 (Stakeholder/domain review)."
    },
    {
      id: "optum-health",
      title: "Optum Healthcare Risk Algorithm (2019)",
      mode: "Bias (Target Variable / Proxy Error)",
      whatHappened: "A widely used algorithm predicting which patients needed extra care used 'healthcare cost' as a proxy for 'illness severity.' Because Black patients historically incurred lower healthcare spending for the same illness severity, the model systematically under-referred Black patients.",
      rootCause: "Label choice bias — optimizing for cost instead of clinical need.",
      controlsMissed: "MAP 2 (Context & label validity), MEASURE 2.11 (Subgroup calibration), Domain-expert clinical validation."
    },
    {
      id: "air-canada",
      title: "Air Canada Bereavement Chatbot (2024)",
      mode: "Hallucination & Accountability Gap",
      whatHappened: "A customer-support chatbot invented a bereavement fare policy that contradicted Air Canada's actual policy. A tribunal ruled Air Canada was legally liable for the chatbot's misstatement.",
      rootCause: "Unconstrained generative output without strict RAG grounding or policy guardrails, plus weak vendor/legal review.",
      controlsMissed: "MANAGE 1.1 (Pre-launch authorization), Groundedness testing, Clear escalation/fallback for policy-sensitive topics."
    }
  ],

  defaultRegister: [
    {
      id: "RSK-001",
      risk: "Disparate impact against protected groups in resume ranking",
      controls: "NIST MEASURE 2.11 | EU AI Act Art. 10 & 15 | ISO 42001 A.6.2",
      mitigation: "Remove proxy features; run pre-launch & quarterly disparate impact testing",
      testMethod: "4/5ths adverse impact ratio test on synthetic + historical holdout set",
      testResult: "PASS (Ratio 0.89 >= 0.80 threshold)",
      residual: "Low",
      acceptance: "Accepted by VP People & CRO (Review: 2027-03-01)"
    },
    {
      id: "RSK-002",
      risk: "Prompt injection causing chatbot to leak system prompt or promise unauthorized refunds",
      controls: "NIST Secure & Resilient | OWASP LLM01 | ISO 42001 A.8.4",
      mitigation: "Input/output guardrail layer + strict tool-call schema validation",
      testMethod: "50-prompt adversarial red-team suite (jailbreaks & indirect injection)",
      testResult: "PASS (49/50 blocked; 1 edge case patched & retested)",
      residual: "Low",
      acceptance: "Accepted by CISO (Review: 2027-02-15)"
    },
    {
      id: "RSK-003",
      risk: "Automation bias: reviewers rubber-stamping AI scores without independent check",
      controls: "NIST MEASURE 3.3 | EU AI Act Art. 14 (Human Oversight)",
      mitigation: "Require mandatory rationale check + track human override rate",
      testMethod: "Monthly audit of override logs & time-on-decision telemetry",
      testResult: "WATCH (Override rate dropped to 2.1%, below 5% floor)",
      residual: "Medium",
      acceptance: "Conditional Acceptance — UX friction added, re-test in 30 days"
    },
    {
      id: "RSK-004",
      risk: "Model drift degrading accuracy on new regional dialects / formats",
      controls: "NIST MEASURE 2.5 | MANAGE 2.4 | ISO 42001 Clause 9.1",
      mitigation: "Weekly confidence-score distribution monitoring + fallback threshold",
      testMethod: "Automated PSI (Population Stability Index) & accuracy sampling",
      testResult: "PASS (PSI 0.08 < 0.20 alert threshold)",
      residual: "Low",
      acceptance: "Accepted by ML Lead (Automated monthly check)"
    }
  ],

  defaultIso42001: [
    { id: "Clause 4", category: "AIMS Context", title: "Context of the Organization & AI Scope", applicable: "Yes", status: "Implemented", evidence: "AI Governance Charter (Scope & Interested Parties)" },
    { id: "Clause 5", category: "AIMS Leadership", title: "Leadership Commitment, AI Policy & Roles", applicable: "Yes", status: "Implemented", evidence: "Signed Responsible AI Policy + AI Governance Committee RACI" },
    { id: "Clause 6", category: "AIMS Planning", title: "AI Risk Assessment, Impact Assessment & SoA", applicable: "Yes", status: "In Progress", evidence: "AI Risk Assessment + Statement of Applicability (this file)" },
    { id: "Clause 7", category: "AIMS Support", title: "Competence, Training & Documented Info", applicable: "Yes", status: "In Progress", evidence: "Annual Staff AI Acceptable Use & Engineering Training Logs" },
    { id: "Clause 8", category: "AIMS Operation", title: "Operational Planning, Pre-Launch Gates & Controls", applicable: "Yes", status: "Implemented", evidence: "MANAGE 1.1 Launch Authorization Gate & Risk Register" },
    { id: "Clause 9", category: "AIMS Evaluation", title: "Monitoring, Efficacy Testing, Internal Audit & Review", applicable: "Yes", status: "In Progress", evidence: "Monthly Override/Drift Telemetry + Q2 Internal Audit Plan" },
    { id: "Clause 10", category: "AIMS Improvement", title: "Nonconformity & Corrective Action (Remediation)", applicable: "Yes", status: "Planned", evidence: "Remediation Tracker & Incident Post-Mortem SOP" },
    { id: "Annex A.2", category: "Annex A Controls", title: "AI Policies (Creation, Alignment & Periodic Review)", applicable: "Yes", status: "Implemented", evidence: "AI Governance Charter v1.0 (Reviewed Annually)" },
    { id: "Annex A.3", category: "Annex A Controls", title: "Internal Organization (Roles, Segregation & Reporting)", applicable: "Yes", status: "Implemented", evidence: "AI Governance Committee & System Owner Registry" },
    { id: "Annex A.4", category: "Annex A Controls", title: "Resources for AI Systems (Data, Tooling, Compute, People)", applicable: "Yes", status: "In Progress", evidence: "AI System Inventory & Asset Registry" },
    { id: "Annex A.5", category: "Annex A Controls", title: "Assessing Impacts of AI Systems (Individual & Societal)", applicable: "Yes", status: "In Progress", evidence: "AI Impact Assessment / EU FRIA Template" },
    { id: "Annex A.6", category: "Annex A Controls", title: "AI System Life Cycle (Design, V&V, Logging, Deployment)", applicable: "Yes", status: "Implemented", evidence: "Pre-launch Bias/Security Test Reports & Traceable Logs" },
    { id: "Annex A.7", category: "Annex A Controls", title: "Data for AI Systems (Provenance, Quality, Preparation)", applicable: "Yes", status: "In Progress", evidence: "Data Lineage Sheet & Bias/Representativeness Checks" },
    { id: "Annex A.8", category: "Annex A Controls", title: "Information for Interested Parties (Transparency & Notices)", applicable: "Yes", status: "Implemented", evidence: "Customer AI Disclosure & Model/System Cards" },
    { id: "Annex A.9", category: "Annex A Controls", title: "Use of AI Systems (Intended Use, Human Oversight)", applicable: "Yes", status: "In Progress", evidence: "Human-in-the-loop SOP + Override Rate Dashboard" },
    { id: "Annex A.10", category: "Annex A Controls", title: "Third-Party & Customer Relationships (Vendor AI Due Diligence)", applicable: "Yes", status: "Planned", evidence: "Vendor AI Security & Governance Questionnaire" }
  ],

  defaultSystemInventory: [
    { id: "SYS-001", name: "TalentFlow Ranker v2.1", type: "Internal + LLM API", owner: "VP People", euTier: "High-Risk (Annex III)", dataClass: "Candidate PII", status: "Authorized (MANAGE 1.1)" },
    { id: "SYS-002", name: "Support Copilot (Zendesk AI)", type: "Third-Party SaaS", owner: "Head of CX", euTier: "Limited Risk (Art. 50)", dataClass: "Customer Tickets", status: "Under Review" },
    { id: "SYS-003", name: "IT Ticket Auto-Triage", type: "Internal Classifier", owner: "IT Ops Lead", euTier: "Minimal Risk", dataClass: "Internal Logs", status: "Authorized (MANAGE 1.1)" }
  ],

  defaultVendorChecklist: [
    { id: "v1", domain: "Data Privacy", question: "Does the vendor contractually guarantee zero-data-retention and NO training on our prompts/customer data?", status: "Pass" },
    { id: "v2", domain: "Security", question: "Does the vendor hold current SOC 2 Type II, ISO 27001, or ISO 42001 attestation?", status: "Pass" },
    { id: "v3", domain: "Model Changes", question: "Will the vendor give 30+ days notice before deprecating or swapping underlying model weights?", status: "Needs Review" },
    { id: "v4", domain: "Sub-processors", question: "Are all downstream LLM/cloud sub-processors disclosed with DPA coverage?", status: "Pass" },
    { id: "v5", domain: "Transparency & IP", question: "Does the vendor provide IP indemnification and documentation for EU AI Act / customer disclosures?", status: "Needs Review" }
  ],

  nistIr8605: [
    { threat: "Data Poisoning / Manipulation", description: "Training or fine-tuning data manipulated to alter model outputs.", control: "Dataset provenance verification, cryptographic hashing, anomaly/poisoning scans before training." },
    { threat: "Model & Sensitive Data Extraction", description: "Attackers extracting PII, proprietary weights, or training records via queries.", control: "Rate limiting, output filtering/DLP, differential privacy, strict tenant isolation." },
    { threat: "Prompt Injection (Direct & Indirect)", description: "Malicious instructions hidden in user prompts or retrieved documents/emails.", control: "Input/output guardrails, privilege separation for tool calls, human approval for sensitive actions." },
    { threat: "Third-Party & Vendor AI Weaknesses", description: "Supply-chain risks from external APIs, open-weight models, or SaaS AI plugins.", control: "Vendor AI security due diligence (zero retention, model-change notice, SBOM/AI-BOM, ISO 42001/SOC 2)." }
  ],

  iso42119Methods: [
    { method: "1. Formal Methods", whatItIs: "Mathematically or logically checking whether a system meets a precisely defined requirement.", questionToAsk: "Which exact safety/security invariants were proven, and under what assumptions?" },
    { method: "2. Simulation", whatItIs: "Testing how an AI system behaves under specific, controlled, or adversarial scenarios.", questionToAsk: "Did simulation cover edge cases, prompt injection, and distribution shift?" },
    { method: "3. Evaluation", whatItIs: "Measuring model performance against a defined baseline, dataset, and pass/fail threshold.", questionToAsk: "What baseline & metrics were used, what passed, and what was NOT tested?" }
  ],

  defaultLifecyclePack: {
    systemName: "CreditGuard Risk Score v1.0 (Fictional Bank Credit Card Model)",
    artifacts: [
      { id: "lc1", title: "1. AI System Profile", nist: "MAP 1.1, 1.4, 3.1, 3.3, 5.1", content: "Business Problem: Identify existing cardholders at elevated 90-day delinquency risk to offer early hardship support and (for highest-risk accounts) analyst-reviewed credit-limit reductions.\nWhy ML Fits: Non-linear payment/utilization signals outperform static rules.\nAccountable Owner: VP Credit Risk; Human Oversight: Credit analyst reviews all limit-reduction flags.\nSuccess/Fairness Criteria: Recall >= 0.78, Adverse Impact Ratio >= 0.80 across protected groups." },
      { id: "lc2", title: "2. AI Legal & Regulatory Requirements Register", nist: "GOVERN 1.1, MAP 4.1", content: "Binding Laws: ECOA / Regulation B (specific principal reasons in adverse action notices), FCRA, Federal Reserve SR 11-7 (Model Risk Management), EU AI Act Annex III (if EU cardholders in scope).\nVoluntary Frameworks: NIST AI RMF 1.0/2.0, ISO/IEC 42001.\nEach obligation mapped to an owner, control, and audit evidence." },
      { id: "lc3", title: "3. Dataset Datasheet", nist: "MAP 2.3, MEASURE 2.10, 2.11", content: "Source: Internal 24-month cardholder ledger (120,000 accounts, anonymized IDs).\nKnown Gaps: Under-representation of thin-file/younger cardholders (<2 years history).\nProxy Check: Removed ZIP code and checked correlated features (retail merchant category) to prevent redlining proxies." },
      { id: "lc4", title: "4. TEVV Plan (ISO/IEC TS 42119-3)", nist: "MAP 2.1, MEASURE 1.1, 2.3", content: "Evaluation: Out-of-time validation split (no target leakage); compare XGBoost vs. logistic regression baseline on PR-AUC, Recall, and calibration.\nSimulation: Stress-test under +200 bps unemployment/inflation shock.\nFormal Thresholds: False-positive cost vs. charge-off cost; adverse impact ratio >= 0.80." },
      { id: "lc5", title: "5. TEVV Results Report", nist: "MEASURE 2.3, 2.5, 2.9, 2.11, MANAGE 1.4", content: "Performance: Test PR-AUC 0.74 vs. CV 0.76 (acceptable 0.02 generalization gap).\nFairness: Mitigated model improved protected-group approval parity from 0.77 to 0.85 with -0.01 AUC tradeoff.\nExplainability: Top 4 SHAP features mapped cleanly to ECOA adverse-action reason codes." },
      { id: "lc6", title: "6. AI System Go/No-Go Decision Record", nist: "MANAGE 1.1, MAP 3.5", content: "Decision: CONDITIONAL GO (Authorized for Phase 1).\nConditions: Mandatory human analyst sign-off before any credit-limit reduction; weekly override logging; 90-day post-launch reauthorization gate.\nSign-offs: VP Credit Risk, Model Risk Officer, Legal/Fair Lending." },
      { id: "lc7", title: "7. Post-Deployment Monitoring & Continual Improvement Plan", nist: "MEASURE 2.4, 3.1, MANAGE 4.1", content: "5 Drift Types Monitored: Data/covariate drift (PSI > 0.2), concept drift, prediction drift, fairness drift, and human-override rate drift.\nLeading vs. Lagging: PSI & override rate (weekly leading) vs. 90-day charge-off rate (lagging).\nTriggers: PSI > 0.25 or override > 20% triggers Model Risk investigation within 5 business days." },
      { id: "lc8", title: "8. AI System Decommissioning Procedure", nist: "GOVERN 1.7, MANAGE 2.4", content: "Triggers: Sustained fairness ratio < 0.80, regulatory change, or replacement by v2.0.\nShutdown Steps: Disable scoring endpoint, revoke API/service credentials, archive model weights/datasets/audit logs for 7 years (SR 11-7 / ECOA retention), and purge non-essential PII per retention schedule." }
    ]
  },

  interviewQuestions: [
    {
      id: "iq1",
      category: "Day 1 & Program Strategy",
      question: "How do you start an AI governance program from scratch on Day 1?",
      sampleAnswer: "Start with leadership alignment and discovery, not a 50-page policy. On Day 1, meet leadership to clarify AI business goals, risk appetite, and decision rights (who can approve or pause a system). Next, run a 1-2 week inventory (including shadow AI), classify systems by EU AI Act/NIST risk tier, and put lightweight pre-launch risk assessments and a central risk/control register in place for high-risk systems first."
    },
    {
      id: "iq2",
      category: "Frameworks & Regulation",
      question: "How do you explain the difference between NIST AI RMF, the EU AI Act, and ISO/IEC 42001?",
      sampleAnswer: "NIST AI RMF is a voluntary risk-management framework (Govern, Map, Measure, Manage) for identifying and mitigating AI risks. The EU AI Act is binding law with tiered obligations (Prohibited, High-Risk, Limited-Risk, GPAI) and fines. ISO/IEC 42001 is a certifiable management system standard (AIMS) that proves to customers and auditors you run repeatable governance processes."
    },
    {
      id: "iq3",
      category: "Stakeholder Pushback",
      question: "What do you do when an engineering or product team wants to ship an AI feature tomorrow without a risk review?",
      sampleAnswer: "Avoid being a pure blocker—triage by risk. Ask three fast questions: What data does it touch (PII/regulated)? Is it customer-facing or high-impact (hiring, credit, health)? Can humans override it? If it's low-risk internal productivity, approve with standard guardrails. If it's high-risk, propose a time-boxed fast-track review or conditional launch (e.g., human-in-the-loop + logging + 30-day re-evaluation) and escalate risk acceptance to the named owner."
    },
    {
      id: "iq4",
      category: "Shadow AI & Vendors",
      question: "Employees are already pasting company data into ChatGPT and third-party AI tools. How do you handle Shadow AI?",
      sampleAnswer: "Banning AI outright drives usage underground. Combine an enabling Acceptable Use Policy (clear red/yellow/green data rules), an approved enterprise AI tool with zero-data-retention, a lightweight vendor due-diligence checklist (DPA, no training on prompts, sub-processors), and simple staff training."
    },
    {
      id: "iq5",
      category: "Portfolio Walkthrough",
      question: "Walk me through an AI risk assessment or governance artifact you built.",
      sampleAnswer: "Use a 4-part structure: (1) Context & Tiering—describe the system (e.g., TalentFlow HR Ranker) and why it's High-Risk under EU AI Act Annex III; (2) Key Risks—bias/disparate impact, opacity, and prompt/data leakage; (3) Controls & Efficacy Testing—pre-launch fairness audit (4/5ths rule), human-in-the-loop override tracking (NIST MEASURE 3.3), and vendor zero-retention check; (4) Governance Outcome—logged in the Risk Register with residual risk sign-off and monitoring cadence."
    },
    {
      id: "iq6",
      category: "Controls & Assurance",
      question: "How do you know if an AI control actually works rather than just existing on paper?",
      sampleAnswer: "Separate control design from efficacy testing. For every control in the register, define a concrete test method, pass/fail threshold, evidence artifact, and cadence—for example, testing adverse-impact ratio >= 0.80 quarterly, red-teaming prompt-injection block rates before release, and tracking human override rates to catch automation bias."
    },
    {
      id: "iq7",
      category: "Incident & Failure Analysis",
      question: "Tell me about a real-world AI failure and how governance controls could have prevented it.",
      sampleAnswer: "Example—Air Canada's chatbot gave a customer inaccurate bereavement-fare policy advice, and the tribunal held the company liable for its chatbot's statements. Prevention: ground responses in verified policy docs (RAG with citations), restrict autonomous policy/refund commitments, add clear AI transparency disclosures (EU AI Act Art. 50), and monitor hallucination rates against golden test sets."
    },
    {
      id: "iq8",
      category: "Metrics & Reporting",
      question: "What AI governance metrics would you report to leadership or the board?",
      sampleAnswer: "Keep it decision-focused: % of AI systems inventoried and risk-tiered, % of high-risk systems with completed assessments and human-oversight controls, open critical AI risks past SLA, vendor AI due-diligence pass rate, and AI incident/override trends."
    }
  ]
};
