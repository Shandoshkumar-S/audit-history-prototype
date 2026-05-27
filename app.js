const auditProject = "Assessment Three Project";

const data = {
  risk: {
    key: "R-205",
    name: "Ransomware disruption to production datacenter services",
    owner: "security.risk@dropbag.net",
    group: "Cyber Risk Register",
    status: "APPROVED",
    factors: [
      ["Treatment", "Mitigate Risk"],
      ["Threat Scenario", "Ransomware encrypts production workloads and blocks recovery operations."],
      ["Inherent Likelihood", "High"],
      ["Inherent Impact", "Critical"],
      ["Inherent Score", "9.2"],
      ["Residual Likelihood", "Medium"],
      ["Residual Impact", "High"],
      ["Residual Score", "5.8"],
      ["Risk Owner", "Director, Security Operations"],
      ["Last Risk Review", "May 21, 2026"],
    ],
    auditProjects: [
      {
        title: auditProject,
        date: "May 21, 2026",
        owner: "Maya Desai",
        before: "9.2",
        after: "5.8",
        trend: "down",
      },
    ],
    assessments: [
      {
        title: "Backup Restore Walkthrough",
        date: "May 20, 2026",
        owner: "Maya Desai",
        before: "8.6",
        after: "6.1",
        trend: "down",
      },
      {
        title: "Privileged Backup Access Review",
        date: "May 18, 2026",
        owner: "Rohan Iyer",
        before: "7.4",
        after: "5.2",
        trend: "down",
      },
    ],
  },
  control: {
    key: "CA-49",
    name: "Immutable backup and recovery procedures are defined, tested, and monitored.",
    owner: "backup.control@dropbag.net",
    group: "Data Resilience Controls",
    status: "APPROVED",
    auditProjects: [
      {
        title: auditProject,
        date: "May 21, 2026",
        owner: "Maya Desai",
        metrics: [
          { label: "Design", before: "3", after: "2", tone: "down" },
          { label: "Operating", before: "4", after: "2", tone: "down" },
        ],
      },
    ],
    assessments: [
      {
        title: "Backup Restore Evidence Review",
        date: "May 21, 2026",
        owner: "Maya Desai",
        metrics: [
          { label: "Design", before: "2", after: "2", tone: "flat" },
          { label: "Operating", before: "3", after: "2", tone: "down" },
        ],
      },
    ],
    procedures: [
      ["Validate immutable backup policy", "Backup Restore Evidence Review", "Pass", "Maya Desai", "May 21, 2026"],
      ["Review restore test evidence", "Backup Restore Evidence Review", "Pass", "Maya Desai", "May 21, 2026"],
      ["Verify break-glass backup admin access", "Privileged Backup Access Review", "Needs Follow-up", "Rohan Iyer", "May 18, 2026"],
    ],
  },
};

const historicalScores = [
  ["R-205: Ransomware disruption to production datacenter services", auditProject, "9.2", "5.8", "Maya Desai", "Cyber Resilience", "5/21/26"],
  ["R-205: Ransomware disruption to production datacenter services", "Backup Restore Walkthrough", "8.6", "6.1", "Maya Desai", "Data Resilience", "5/20/26"],
  ["R-205: Ransomware disruption to production datacenter services", "Privileged Backup Access Review", "7.4", "5.2", "Rohan Iyer", "Identity Security", "5/18/26"],
];

const historicalProcedures = [
  ["Validate immutable backup policy", "Backup Restore Evidence Review", "Maya Desai", "Completed", "5/21/26", "Pass"],
  ["Review restore test evidence", "Backup Restore Evidence Review", "Maya Desai", "Completed", "5/21/26", "Pass"],
  ["Verify break-glass backup admin access", "Privileged Backup Access Review", "Rohan Iyer", "Follow-up Open", "5/18/26", "Needs Follow-up"],
];

const historicalRatings = [
  ["CA-49: Immutable backup and recovery procedures", "Backup Restore Evidence Review", "2", "2", "3", "2", "Maya Desai", "Data Resilience"],
  ["CA-50: Privileged access monitoring for backup administrators", "Privileged Backup Access Review", "3", "2", "4", "3", "Rohan Iyer", "Identity Security"],
];

const tmaViews = {
  riskScores: {
    selected: "risk-r205",
    strip: "R-205: Ransomware disruption to production datacenter services",
    stripIcon: "X",
    activeSide: "Historical Scores",
    accordions: ["References", "Dimensions"],
    activeAccordion: "Historical Scores",
  },
  controlProcedures: {
    selected: "control-ca49",
    strip: "CA-49: Immutable backup and recovery procedures are defined, tested, and monitored.",
    stripIcon: "OK",
    activeSide: "Historical Procedures",
    accordions: ["Self-Assessments", "References", "Dimensions"],
    activeAccordion: "Historical Procedures",
  },
  controlRatings: {
    selected: "control-ca49",
    strip: "CA-49: Immutable backup and recovery procedures are defined, tested, and monitored.",
    stripIcon: "OK",
    activeSide: "Historical Ratings",
    accordions: ["Dimensions", "Historical Procedures"],
    activeAccordion: "Historical Ratings",
  },
};

let state = {
  view: "tmrc-risk",
  tmrcObject: "risk",
  tmrcTab: "Overview",
  tmaView: "riskScores",
  drawerOpen: false,
  compareContext: "risk",
};

const app = document.querySelector("#app");

function setState(next) {
  state = { ...state, ...next };
  render();
}

function iconLabel(icon, label) {
  return `<span class="nav-glyph" aria-hidden="true">${icon}</span><span>${label}</span>`;
}

function chrome(active) {
  return `
    <div class="chrome-tabs">
      <button class="chrome-tab ${active === "tmrc" ? "active" : ""}" data-action="go-tmrc-risk">
        <span class="chrome-dot"></span><span>StandardFusion - ${state.tmrcObject === "control" ? "Controls" : "Risk Assessments"}</span>
      </button>
      <button class="chrome-tab ${active === "tma" ? "active" : ""}" data-action="go-tma-risk">
        <span class="chrome-dot audit"></span><span>${auditProject}</span>
      </button>
    </div>
  `;
}

function tmrcShell() {
  const object = data[state.tmrcObject];
  const isControl = state.tmrcObject === "control";
  return `
    <div class="system-stage">
      ${chrome("tmrc")}
      <div class="tmrc-shell">
        <header class="tmrc-topbar">
          <div class="tmrc-brand"><span class="sf-mark"><span></span><span></span><span></span><span></span></span></div>
          <nav class="tmrc-mainnav" aria-label="TMRC main navigation">
            <button class="active">${iconLabel("O", "Organization")}</button>
            <button>${iconLabel("R", "Risk")}</button>
            <button>${iconLabel("C", "Compliance")}</button>
            <button>${iconLabel("D", "Reports")}</button>
            <button>${iconLabel("T", "Tasks")}</button>
          </nav>
          <div class="tmrc-actions">
            <span class="search"><span>${object.key}</span><b>Search</b></span>
            <span>Settings</span><span>?</span><span>User</span><span>Alerts</span>
          </div>
        </header>
        <div class="tmrc-subbar">
          <nav class="tmrc-subnav" aria-label="TMRC section navigation">
            <button>${isControl ? "Organization Dashboard" : "Risk Dashboard"}</button>
            <button class="active">${isControl ? "Controls" : "Risk Analyses"}</button>
            <button>${isControl ? "Policies" : "All Risks"}</button>
            <button>${isControl ? "Exclusions" : "Assets"}</button>
            <button>${isControl ? "" : "Vendors"}</button>
            <button>${isControl ? "" : "Questionnaires"}</button>
            <button>${isControl ? "" : "Threats"}</button>
          </nav>
        </div>
        ${tmrcObjectHeader(object, isControl)}
        ${tmrcTabs(isControl)}
        ${state.tmrcTab === "Audit Information" ? tmrcAuditInformation(object, isControl) : tmrcOverview(object, isControl)}
      </div>
    </div>
    ${compareDrawer()}
  `;
}

function tmrcObjectHeader(object, isControl) {
  return `
    <section class="tmrc-object">
      <div>
        <div class="object-title">
          <span class="object-key">${object.key}</span>
          <span class="object-name">${object.name}</span>
        </div>
        <div class="object-meta">
          <span>Group: <a href="#">${object.group}</a></span>
          <span>Owner: ${object.owner}</span>
          <span>Folder: <a href="#">${isControl ? "Cyber Resilience / Backup" : "Enterprise Risk / Cyber"}</a></span>
          <span>Tag: <a href="#">${isControl ? "Recovery Evidence" : "Ransomware"}</a></span>
        </div>
      </div>
      <div class="tmrc-status">
        <small>Set Classification...</small>
        <span class="status-approved">${object.status}</span>
        <button class="orange-action">Change to In Review</button>
        <button class="white-action">Add Comment</button>
        <button class="white-action" aria-label="More actions">...</button>
      </div>
    </section>
  `;
}

function tmrcTabs(isControl) {
  const tabs = isControl
    ? ["Overview", "Exclusions", "Notes", "Connections", "Questionnaires", "Tasks", "History", "Audit Information"]
    : ["Overview", "Notes", "Connections", "Questionnaires", "Tasks", "History", "Audit Information"];
  return `
    <nav class="tab-row" aria-label="TMRC object tabs">
      ${tabs.map((tab) => `<button class="${state.tmrcTab === tab ? "active" : ""}" data-action="tmrc-tab" data-tab="${tab}">${tab}</button>`).join("")}
    </nav>
  `;
}

function tmrcAuditInformation(object, isControl) {
  if (isControl) {
    return `
      <main class="tmrc-content audit-only">
        <section class="tmrc-mainpane">
          <div class="section-heading">Audit Projects <span class="count-pill">1</span></div>
          <div class="audit-card-row">${controlAuditCard(object.auditProjects[0], true)}</div>
          <div class="section-heading">Assessments <span class="count-pill">1</span></div>
          <div class="audit-card-row">${controlAuditCard(object.assessments[0], false)}</div>
          <div class="section-heading">Historical Procedures <span class="count-pill">3</span></div>
          ${tmrcProcedureList()}
        </section>
      </main>
    `;
  }
  return `
    <main class="tmrc-content audit-only">
      <section class="tmrc-mainpane">
        <div class="section-heading">Audit Projects <span class="count-pill">1</span></div>
        <div class="audit-card-row">${riskAuditCard(object.auditProjects[0], true)}</div>
        <div class="section-heading">Assessments <span class="count-pill">${object.assessments.length}</span></div>
        <div class="audit-card-row">${object.assessments.map((item) => riskAuditCard(item, false)).join("")}</div>
      </section>
    </main>
  `;
}

function riskAuditCard(item, isProject) {
  return `
    <article class="audit-card">
      <div class="card-titlebar">
        <button class="link-button" data-action="${isProject ? "tmrc-project-to-tma" : "open-compare"}" data-context="risk">${item.title}</button>
        <span class="badge ${isProject ? "project" : ""}">${isProject ? "Project" : "Assessment"}</span>
      </div>
      <div class="rating-blocks">
        <div class="score-box">
          <label>Inherent</label>
          <strong>${item.before}</strong>
        </div>
        <span class="arrow">-></span>
        <div class="score-box residual">
          <label>Residual</label>
          <strong>${item.after} v</strong>
        </div>
      </div>
      <footer class="card-foot"><span>${item.owner}</span><span>${item.date}</span></footer>
    </article>
  `;
}

function controlAuditCard(item, isProject) {
  return `
    <article class="audit-card small">
      <div class="card-titlebar">
        <button class="link-button" data-action="${isProject ? "tmrc-control-to-tma" : "open-compare"}" data-context="control">${item.title}</button>
        <span class="badge ${isProject ? "project" : ""}">${isProject ? "Project" : "Assessment"}</span>
      </div>
      <div class="rating-pair-control">
        ${item.metrics
          .map(
            (metric) => `
              <div>
                <strong class="metric-label">${metric.label}</strong>
                <div class="rating-blocks">
                  <div class="score-box"><label>Pre</label><strong>${metric.before}</strong></div>
                  <span class="arrow">-></span>
                  <div class="score-box ${metric.tone === "down" ? "post" : "warning"}"><label>Post</label><strong>${metric.after}</strong></div>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
      <footer class="card-foot"><span>${item.owner}</span><span>${item.date}</span></footer>
    </article>
  `;
}

function tmrcProcedureList() {
  return `
    <table class="data-table">
      <thead><tr><th>Procedure</th><th>Assessment</th><th>Test Result</th><th>Assignee</th><th>Last Modified</th></tr></thead>
      <tbody>
        ${data.control.procedures.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>
  `;
}

function tmrcOverview(object, isControl) {
  return `
    <main class="tmrc-content">
      <section class="tmrc-mainpane">
        ${
          isControl
            ? `
              <p><strong>Assessed In</strong></p>
              <p>${auditProject}</p>
              <p><strong>Control Objective</strong></p>
              <p>Confirm that production backups are immutable, restorable, and protected from privileged misuse during a ransomware event.</p>
              ${tmrcHistory("control")}
            `
            : `
              <dl class="fact-list">
                ${data.risk.factors.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}
              </dl>
              <p><strong>Notes</strong></p><p>Residual exposure remains tied to privileged backup access and restore-test frequency.</p>
              ${tmrcHistory("risk")}
            `
        }
      </section>
      <aside class="tmrc-sidepane">
        <section class="side-section">
          <h3>Connections</h3>
          <ul class="side-list">
            <li><button class="link-button" data-action="go-tmrc-control">Mitigated By: CA-49 Immutable backup and recovery procedures</button><span class="mini-status">APPROVED</span></li>
            <li><button class="link-button" data-action="go-tma-control-ratings">Mitigated By: CA-50 Privileged backup admin monitoring</button><span class="mini-status review">IN REVIEW</span></li>
          </ul>
        </section>
        <section class="side-section">
          <h3>Audit Information</h3>
          <ul class="side-list">
            <li><button class="link-button" data-action="${isControl ? "tmrc-control-to-tma" : "tmrc-project-to-tma"}">${auditProject}</button><span>${isControl ? "Op:2" : "R:5.8"}</span></li>
            <li><button class="link-button" data-action="open-compare" data-context="${isControl ? "control" : "risk"}">${isControl ? "Backup Restore Evidence Review" : "Backup Restore Walkthrough"}</button><span>${isControl ? "Pass" : "R:6.1"}</span></li>
          </ul>
        </section>
      </aside>
    </main>
  `;
}

function tmrcHistory(type) {
  const rows =
    type === "control"
      ? [
          ["May 21, 2026", "Maya Desai", "Uploaded restore-test evidence and marked two procedures as pass."],
          ["May 18, 2026", "Rohan Iyer", "Opened follow-up for break-glass backup administrator recertification."],
        ]
      : [
          ["May 21, 2026", "Maya Desai", "Updated residual score after backup restore evidence review."],
          ["May 18, 2026", "Rohan Iyer", "Linked privileged backup access review to the ransomware risk."],
        ];
  return `
    <section class="tmrc-history">
      <div class="section-heading">History</div>
      ${rows.map(([date, user, text]) => `<div class="history-row"><span>${date}</span><span class="history-dot"></span><div><strong>${user}</strong> made changes<p>${text}</p></div></div>`).join("")}
    </section>
  `;
}

function tmaShell() {
  const view = tmaViews[state.tmaView];
  return `
    <div class="system-stage">
      ${chrome("tma")}
      <div class="tma-shell">
        <header class="tma-top">
          <button class="hamburger" aria-label="Menu"></button>
          <span class="team-logo">TM</span>
          <span class="tma-title">TeamMate</span>
          <span class="project-pill">Project: ${auditProject} <span class="open-pill">Open</span></span>
          <div class="tma-top-actions"><span>Notifications</span><span>Recent Activity</span><span>Help</span><span>+ New tab</span><span>Jennifer Schattauer</span><span class="avatar">JS</span></div>
        </header>
        <nav class="tma-mainnav" aria-label="TM Audit project navigation">
          <button class="back-button" data-action="go-tmrc-risk">&lt;</button>
          <button class="active">Project</button>
          <button>Document Request</button>
          <button>Response Tracking</button>
          <button>Profile</button>
          <button>Schedule</button>
          <button>Survey</button>
          <button>Audit Report</button>
          <button>Close Project</button>
          <span class="tma-saved">Last Saved: 9:34:55 PM</span>
        </nav>
        <div class="tma-toolbar">
          <span class="toolbar-tab">Organization Hierarchy v</span>
          <span class="toolbar-tab">Project Browser v</span>
          <button>TeamStore v</button><button>Add v</button><button>Edit v</button><button>Admin v</button><button>Actions v</button>
          <span style="margin-left:auto;color:#1686bd;">Recycle Bin</span><span style="color:#1686bd;">Excel</span><span style="color:#1686bd;">Time Tracking</span><span style="color:#1686bd;">Filter</span><button class="orange-action" style="background:#1686bd;">Save</button>
        </div>
        <main class="tma-workspace">
          ${treePanel(view.selected)}
          <section class="tma-detail">
            ${detailSide(view.activeSide)}
            <div class="detail-main">
              <div class="object-strip"><span class="status-icon">${view.stripIcon}</span>${view.strip}</div>
              ${view.accordions.map((item) => accordionHead(item, false)).join("")}
              ${accordionHead(view.activeAccordion, true)}
              ${tmaActiveContent(view.activeAccordion)}
              ${view.activeAccordion === "Historical Procedures" ? accordionHead("Historical Ratings", false, "control-ratings") : ""}
              ${view.activeAccordion === "Historical Procedures" ? accordionHead("Security Access", false) + accordionHead("History", false) + accordionHead("TMRC Connections", false) : ""}
            </div>
          </section>
        </main>
      </div>
    </div>
    ${compareDrawer()}
  `;
}

function treePanel(selected) {
  const node = (id, level, iconClass, icon, title, expanded = false, action = "") => `
    <li class="tree-node ${selected === id ? "selected" : ""}" style="padding-left:${level * 22}px;">
      <span class="caret">${expanded ? "v" : ">"}</span>
      <span class="type-icon ${iconClass}">${icon}</span>
      <button class="node-title link-button" data-action="${action || (id === "risk-r205" ? "go-tma-risk" : id === "control-ca49" ? "go-tma-control-procedures" : "")}">${title}</button>
      <button class="tree-action" data-action="${id === "control-ca49" ? "go-tma-control-ratings" : id === "risk-r205" ? "go-tma-risk" : ""}">${id === "risk-r205" || id === "control-ca49" ? ">>" : "v"}</button>
    </li>
  `;
  return `
    <aside class="tree-panel">
      <div class="tree-header"><span>Title</span><span class="tree-search">Search</span></div>
      <ul class="tree-list">
        ${node("project", 0, "type-folder", "P", auditProject, true)}
        ${node("program", 0, "type-folder", "A", "Cyber Security", true)}
        ${node("domain", 1, "type-folder", "D", "Availability and Resilience", true)}
        ${node("risk-r205", 2, "type-risk", "R", "R-205: Ransomware disruption to production services", true, "go-tma-risk")}
        ${node("control-ca49", 3, "type-control", "C", "CA-49: Immutable backup and recovery procedures", false, "go-tma-control-procedures")}
        ${node("control-ca50", 3, "type-control", "C", "CA-50: Privileged backup administrator monitoring", false, "go-tma-control-ratings")}
        ${node("risk-r208", 2, "type-risk", "R", "R-208: Identity misuse during incident recovery")}
        ${node("control-ca60", 3, "type-control", "C", "CA-60: Emergency access recertification")}
      </ul>
    </aside>
  `;
}

function detailSide(active) {
  const items =
    active === "Historical Scores"
      ? ["Description", "Notes", "Properties", "Rating", "Workflow", "Assignments", "References", "Dimensions", "Historical Scores", "TMRC Connections"]
      : ["Description", "Notes", "Properties", "Rating", "Workflow", "Assignments", "Self-Assessments", "References", "Dimensions", "Historical Procedures", "Historical Ratings", "Security Access", "History", "TMRC Connections"];
  return `
    <nav class="detail-side" aria-label="TM Audit object detail navigation">
      ${items
        .map((item) => {
          const action = item === "Historical Procedures" ? "go-tma-control-procedures" : item === "Historical Ratings" ? "go-tma-control-ratings" : item === "Historical Scores" ? "go-tma-risk" : "";
          return `<button class="${active === item ? "active" : ""}" data-action="${action}">${item}</button>`;
        })
        .join("")}
    </nav>
  `;
}

function accordionHead(title, active, action) {
  return `<button class="accordion-head ${active ? "active" : ""}" data-action="${action || ""}"><span>${active ? "v" : ">"}</span>${title}</button>`;
}

function tmaActiveContent(title) {
  if (title === "Historical Scores") return historicalScoresTable();
  if (title === "Historical Procedures") return historicalProceduresTable();
  if (title === "Historical Ratings") return historicalRatingsTable();
  return "";
}

function historicalScoresTable() {
  return `
    <table class="data-table">
      <colgroup>
        <col style="width:19%" />
        <col style="width:15%" />
        <col style="width:7%" />
        <col style="width:7%" />
        <col style="width:12%" />
        <col style="width:10%" />
        <col style="width:10%" />
        <col style="width:10%" />
        <col style="width:10%" />
      </colgroup>
      <thead>
        <tr><th>Risk Title</th><th>Audit Area</th><th>Inh.</th><th>Res.</th><th>Area Assignee</th><th>Group</th><th>Date</th><th></th><th></th></tr>
      </thead>
      <tbody>
        ${historicalScores
          .map(
            (row) => `
              <tr>
                ${row.map((cell) => `<td>${cell}</td>`).join("")}
                <td class="action-cell"><button class="link-button" data-action="open-compare" data-context="risk">Compare</button></td>
                <td class="action-cell"><button class="link-button" data-action="go-tmrc-risk">Navigate</button></td>
              </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="pager">1-3 of 3 <span>|&lt;</span><span>&lt;</span><span>1</span><span>&gt;</span><span>&gt;|</span></div>
  `;
}

function historicalProceduresTable() {
  return `
    <table class="data-table">
      <colgroup>
        <col style="width:17%" />
        <col style="width:16%" />
        <col style="width:12%" />
        <col style="width:13%" />
        <col style="width:10%" />
        <col style="width:10%" />
        <col style="width:11%" />
        <col style="width:11%" />
      </colgroup>
      <thead>
        <tr><th>Procedure Title</th><th>Audit Area</th><th>Area Assignee</th><th>State</th><th>Date</th><th>Result</th><th></th><th></th></tr>
      </thead>
      <tbody>
        ${historicalProcedures
          .map(
            (row) => `
              <tr>
                ${row.map((cell) => `<td>${cell}</td>`).join("")}
                <td class="action-cell"><button class="link-button" data-action="open-compare" data-context="procedure">Compare</button></td>
                <td class="action-cell"><button class="link-button" data-action="go-tmrc-control">Navigate</button></td>
              </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="pager">1-3 of 3 <span>|&lt;</span><span>&lt;</span><span>1</span><span>&gt;</span><span>&gt;|</span></div>
  `;
}

function historicalRatingsTable() {
  return `
    <div class="ratings-scroll">
      <table class="data-table">
        <colgroup>
          <col style="width:21%" />
          <col style="width:16%" />
          <col style="width:11%" />
          <col style="width:11%" />
          <col style="width:12%" />
          <col style="width:12%" />
          <col style="width:10%" />
          <col style="width:12%" />
          <col style="width:8%" />
        </colgroup>
        <thead>
          <tr><th>Control Title</th><th>Audit Area</th><th>Pre Design</th><th>Post Design</th><th>Pre Operating</th><th>Post Operating</th><th>Assignee</th><th>Area Assignee</th><th></th></tr>
        </thead>
        <tbody>
          ${historicalRatings
            .map(
              (row) => `
                <tr>
                  ${row.map((cell) => `<td>${cell}</td>`).join("")}
                  <td class="action-cell"><button class="link-button" data-action="go-tmrc-control">Navigate</button></td>
                </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <div class="pager">1-2 of 2 <span>|&lt;</span><span>&lt;</span><span>1</span><span>&gt;</span><span>&gt;|</span></div>
  `;
}

function compareDrawer() {
  return `
    <div class="drawer-scrim ${state.drawerOpen ? "open" : ""}" data-action="close-drawer"></div>
    <aside class="compare-drawer ${state.drawerOpen ? "open" : ""}" aria-label="Historical audit comparison">
      <header class="drawer-head">
        <h2>Historical Audit Comparison</h2>
        <button class="close-drawer" data-action="close-drawer" aria-label="Close">x</button>
      </header>
      <div class="drawer-body">
        ${state.compareContext === "control" || state.compareContext === "procedure" ? compareControl() : compareRisk()}
      </div>
    </aside>
  `;
}

function compareRisk() {
  return `
    <div class="compare-grid">
      <section class="compare-box"><h3>TMRC</h3><dl><dt>Object</dt><dd>R-205</dd><dt>Project</dt><dd>${auditProject}</dd><dt>Inherent</dt><dd>9.2</dd><dt>Residual</dt><dd>5.8</dd></dl></section>
      <section class="compare-box"><h3>TM Audit</h3><dl><dt>Area</dt><dd>Backup Restore Walkthrough</dd><dt>Owner</dt><dd>Maya Desai</dd><dt>Evidence</dt><dd>Restore job logs and vault immutability policy</dd><dt>Finding</dt><dd>Residual risk reduced after successful restore test</dd></dl></section>
    </div>
    <div class="timeline"><div><strong>5/21/2026</strong> Historical score captured in TM Audit.</div><div><strong>May 21, 2026</strong> Residual risk score synchronized to TMRC Audit Information.</div></div>
  `;
}

function compareControl() {
  return `
    <div class="compare-grid">
      <section class="compare-box"><h3>TMRC</h3><dl><dt>Object</dt><dd>CA-49</dd><dt>Design</dt><dd>3 -> 2</dd><dt>Operating</dt><dd>4 -> 2</dd><dt>Procedure</dt><dd>2 pass, 1 follow-up</dd></dl></section>
      <section class="compare-box"><h3>TM Audit</h3><dl><dt>Area</dt><dd>Backup Restore Evidence Review</dd><dt>Evidence</dt><dd>Restore logs, backup vault policy, access recertification</dd><dt>Open Item</dt><dd>Break-glass account review pending</dd></dl></section>
    </div>
    <div class="timeline"><div><strong>5/21/2026</strong> Restore test and immutability procedures passed.</div><div><strong>5/18/2026</strong> Backup administrator access follow-up opened.</div></div>
  `;
}

function render() {
  app.dataset.view = state.view;
  app.innerHTML = state.view.startsWith("tmrc") ? tmrcShell() : tmaShell();
  window.requestAnimationFrame(() => window.scrollTo(0, 0));
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (!action) return;
  event.preventDefault();
  const tab = target.dataset.tab;
  const context = target.dataset.context;
  const actions = {
    "go-tmrc-risk": () => setState({ view: "tmrc-risk", tmrcObject: "risk", tmrcTab: "Overview", drawerOpen: false }),
    "go-tmrc-control": () => setState({ view: "tmrc-control", tmrcObject: "control", tmrcTab: "Overview", drawerOpen: false }),
    "go-tma-risk": () => setState({ view: "tma", tmaView: "riskScores", drawerOpen: false }),
    "go-tma-control-procedures": () => setState({ view: "tma", tmaView: "controlProcedures", drawerOpen: false }),
    "go-tma-control-ratings": () => setState({ view: "tma", tmaView: "controlRatings", drawerOpen: false }),
    "tmrc-project-to-tma": () => setState({ view: "tma", tmaView: "riskScores", drawerOpen: false }),
    "tmrc-control-to-tma": () => setState({ view: "tma", tmaView: "controlProcedures", drawerOpen: false }),
    "tmrc-tab": () => setState({ tmrcTab: tab }),
    "open-compare": () => setState({ drawerOpen: true, compareContext: context || "risk" }),
    "close-drawer": () => setState({ drawerOpen: false }),
    "control-ratings": () => setState({ view: "tma", tmaView: "controlRatings", drawerOpen: false }),
  };
  if (actions[action]) actions[action]();
});

render();
