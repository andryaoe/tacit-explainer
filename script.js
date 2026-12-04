const componentData = {
  bitcoin: {
    label: "LAYER 01 / BITCOIN",
    title: "The asset layer.",
    description: "Tacit uses Bitcoin transactions as the foundation for issuing and transferring confidential assets. Bitcoin nodes validate Bitcoin itself, while Tacit indexers interpret the metaprotocol.",
    symbol: "₿",
    caption: "BITCOIN LAYER 1",
    bottom: "TAPROOT · UTXO · COMMITMENTS",
    features: [
      "Taproot script-path envelopes",
      "Pedersen commitments",
      "Bulletproofs+ range proofs and kernel signatures",
      "Independent indexer-validated state"
    ]
  },
  ethereum: {
    label: "LAYER 02 / ETHEREUM",
    title: "The confidential pool.",
    description: "An immutable Ethereum contract holds confidential notes in a Merkle tree. Every state change is verified using an SP1 proof against a pinned verifying key.",
    symbol: "◆",
    caption: "ETHEREUM MAINNET",
    bottom: "NOTES · MERKLE · SP1",
    features: [
      "Confidential note tree and nullifiers",
      "SP1-verified settlement",
      "Private transfers, swaps and liquidity",
      "Collateralized debt and farming"
    ]
  },
  reflection: {
    label: "CROSS-CHAIN / REFLECTION",
    title: "Prove, don't trust.",
    description: "SP1 programs prove Bitcoin and Ethereum state to each other. Bitcoin headers and blocks are verified in one direction; finalized Ethereum pool storage is proven in the other.",
    symbol: "↔",
    caption: "ZERO-KNOWLEDGE REFLECTION",
    bottom: "BITCOIN ↔ ETHEREUM",
    features: [
      "Bitcoin headers with full proof-of-work",
      "Bitcoin envelope state folded into roots",
      "Ethereum finality and pool storage proof",
      "No multisig or federation signing bridge messages"
    ]
  },
  tacit: {
    label: "SEPARATE PAYMENT ROLLUP",
    title: "The Tacit Chain.",
    description: "A separate validity rollup for private TAC payments, settled on Ethereum. Individual Halo2 spend proofs are checked in batches by an SP1 block program.",
    symbol: "◎",
    caption: "TACIT BLOCKS",
    bottom: "HALO2 · SP1 · ETHEREUM",
    features: [
      "Local Halo2 payment spend proofs",
      "SP1 block proof aggregation",
      "TacitBlocks verification on Ethereum",
      "Value can enter the pool through wrap operations"
    ]
  }
};

const privacyData = {
  hidden: {
    label: "PROTECTED INFORMATION",
    title: "What stays confidential?",
    icon: "◉",
    items: [
      "Confidential transfer amounts",
      "Private note spend linkages for owned notes",
      "Stealth recipient identity",
      "Trade sizes in supported blind batches"
    ]
  },
  public: {
    label: "PUBLIC INFORMATION",
    title: "What remains visible?",
    icon: "↗",
    items: [
      "Bitcoin addresses and transaction graph",
      "Bitcoin asset IDs",
      "Pool deposit and withdrawal boundaries",
      "Public AMM reserves and burn amounts"
    ]
  }
};

// Main application navigation
function openTab(name) {
  const navItems = document.querySelectorAll("[data-tab]");
  const titles = {
    overview: "Overview",
    architecture: "Architecture",
    privacy: "Privacy model",
    assets: "Assets & DeFi",
    sources: "Documentation"
  };

  navItems.forEach(button => {
    button.classList.toggle("active", button.dataset.tab === name);
  });

  document.getElementById("crumb").textContent =
    titles[name] || "Overview";

  const target = document.getElementById(name);
  if (target) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

// Sidebar and mobile navigation
document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => {
    openTab(button.dataset.tab);
  });
});

// Navigation buttons inside cards
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    openTab(button.dataset.go);
  });
});

// Architecture component tabs
function showComponent(name) {
  const data = componentData[name];
  if (!data) return;

  document.querySelectorAll(".component-tab").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.component === name
    );
  });

  const view = document.getElementById("component-view");
  view.style.opacity = "0";

  setTimeout(() => {
    document.getElementById("component-label").textContent = data.label;
    document.getElementById("component-title").textContent = data.title;
    document.getElementById("component-description").textContent = data.description;

    document.querySelector(".visual-symbol").textContent = data.symbol;
    document.querySelector(".visual-caption").textContent = data.caption;
    document.querySelector(".visual-bottom").textContent = data.bottom;

    document.getElementById("component-features").innerHTML =
      data.features.map((feature, index) => `
        <div>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <strong>${feature}</strong>
        </div>
      `).join("");

    view.style.opacity = "1";
  }, 140);
}

document.querySelectorAll("[data-component]").forEach(button => {
  button.addEventListener("click", () => {
    showComponent(button.dataset.component);
  });
});

// Privacy tabs
function showPrivacy(name) {
  const data = privacyData[name];
  if (!data) return;

  document.querySelectorAll(".privacy-tab").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.privacy === name
    );
  });

  document.getElementById("privacy-label").textContent = data.label;
  document.getElementById("privacy-title").textContent = data.title;
  document.querySelector(".privacy-icon").textContent = data.icon;

  document.getElementById("privacy-items").innerHTML =
    data.items.map(item => `
      <div><span>✓</span>${item}</div>
    `).join("");
}

document.querySelectorAll("[data-privacy]").forEach(button => {
  button.addEventListener("click", () => {
    showPrivacy(button.dataset.privacy);
  });
});

// Initial state
showComponent("bitcoin");
showPrivacy("hidden");
openTab("overview");
// =====================================
// PROOF FLOW SIMULATOR — PROTOTYPE 3
// =====================================

const proofModes = {
  "btc-eth": {
    source: "Bitcoin",
    sourceIcon: "₿",
    sourceDesc: "Bitcoin chain state",
    middle: "SP1 Prover",
    middleDesc: "Proof generation",
    destination: "Ethereum",
    destinationIcon: "◆",
    destinationDesc: "Confidential pool",
    linkOne: "CHAIN DATA",
    linkTwo: "ZK PROOF",
    steps: [
      {
        title: "1. Bitcoin state",
        text: "The process begins with Bitcoin chain data, including block headers and Tacit metaprotocol envelope state.",
        status: "Reading source state"
      },
      {
        title: "2. SP1 proof generation",
        text: "An SP1 program verifies Bitcoin headers and processes the relevant envelope state to produce a verifiable result.",
        status: "Generating proof"
      },
      {
        title: "3. Ethereum verification",
        text: "The Ethereum confidential pool can verify the submitted proof before accepting the corresponding state transition.",
        status: "Verifying proof"
      },
      {
        title: "4. Reflection complete",
        text: "The conceptual flow is complete. The proof provides cryptographic verification rather than relying on a multisig bridge signer.",
        status: "Simulation completed"
      }
    ]
  },

  "eth-btc": {
    source: "Ethereum",
    sourceIcon: "◆",
    sourceDesc: "Finalized pool state",
    middle: "SP1 Prover",
    middleDesc: "Storage proof",
    destination: "Bitcoin",
    destinationIcon: "₿",
    destinationDesc: "Reflected state",
    linkOne: "POOL STATE",
    linkTwo: "ZK PROOF",
    steps: [
      {
        title: "1. Ethereum pool state",
        text: "The process begins with finalized Ethereum state, including the relevant confidential pool contract storage.",
        status: "Reading Ethereum state"
      },
      {
        title: "2. SP1 state proof",
        text: "An SP1 guest proves the relevant Ethereum state against the required finalized chain data.",
        status: "Generating state proof"
      },
      {
        title: "3. Bitcoin-side reflection",
        text: "The proven state can be consumed by the Bitcoin-side reflection mechanism and its independent indexers.",
        status: "Reflecting verified state"
      },
      {
        title: "4. Reflection complete",
        text: "The conceptual reverse direction is complete. This is a proof-based reflection process, not a conventional multisig bridge.",
        status: "Simulation completed"
      }
    ]
  },

  tacit: {
    source: "Tacit Chain",
    sourceIcon: "◎",
    sourceDesc: "Private TAC payment",
    middle: "SP1 Block Prover",
    middleDesc: "Proof aggregation",
    destination: "Ethereum",
    destinationIcon: "◆",
    destinationDesc: "TacitBlocks contract",
    linkOne: "HALO2 PROOFS",
    linkTwo: "BLOCK PROOF",
    steps: [
      {
        title: "1. Private payment",
        text: "A user creates a private TAC payment using the Tacit Chain payment system.",
        status: "Preparing payment"
      },
      {
        title: "2. Halo2 spend proofs",
        text: "Individual payment spend proofs are checked as part of the block proving process.",
        status: "Checking spend proofs"
      },
      {
        title: "3. SP1 block proof",
        text: "The SP1 block program produces a proof for the block. TacitBlocks on Ethereum verifies the resulting block proof.",
        status: "Verifying block proof"
      },
      {
        title: "4. Block verification complete",
        text: "The conceptual rollup flow is complete. Tacit Chain is a separate payment rollup, not the same thing as Ethereum's confidential pool.",
        status: "Simulation completed"
      }
    ]
  }
};

let proofRunId = 0;
let proofRunning = false;
let selectedProofMode = "btc-eth";

const proofSource = document.getElementById("proof-source-name");
const proofSourceIcon = document.getElementById("proof-source-icon");
const proofSourceDesc = document.getElementById("proof-source-desc");
const proofMiddle = document.getElementById("proof-middle-name");
const proofMiddleDesc = document.getElementById("proof-middle-desc");
const proofDestination = document.getElementById("proof-destination-name");
const proofDestinationIcon = document.getElementById("proof-destination-icon");
const proofDestinationDesc = document.getElementById("proof-destination-desc");

const proofLinkOne = document.getElementById("proof-link-one");
const proofLinkTwo = document.getElementById("proof-link-two");
const proofStatus = document.getElementById("proof-status");
const proofStepCount = document.getElementById("proof-step-count");
const proofProgressBar = document.getElementById("proof-progress-bar");

const proofExplanationTitle = document.getElementById("proof-explanation-title");
const proofExplanationText = document.getElementById("proof-explanation-text");
const proofExplanationIcon = document.getElementById("proof-explanation-icon");

const proofRunButton = document.getElementById("run-proof");
const proofResetButton = document.getElementById("reset-proof");

function updateProofNodes(activeNode, completedNodes = []) {
  document.querySelectorAll("[data-proof-node]").forEach(node => {
    const name = node.dataset.proofNode;

    node.classList.toggle("active", name === activeNode);
    node.classList.toggle("done", completedNodes.includes(name));
  });
}

function updateProofConnectors(activeCount) {
  document.querySelectorAll(".proof-connector").forEach((connector, index) => {
    connector.classList.toggle("active", index < activeCount);
  });
}

function setProofStep(step, index) {
  proofStatus.textContent = step.status;
  proofStepCount.textContent = `${index + 1} / 4`;

  proofExplanationTitle.textContent = step.title;
  proofExplanationText.textContent = step.text;
  proofExplanationIcon.textContent = index === 3 ? "✓" : "◈";

  proofProgressBar.style.width = `${(index + 1) * 25}%`;
}

function resetProof() {
  proofRunId++;
  proofRunning = false;

  proofRunButton.disabled = false;
  proofRunButton.innerHTML = 'Run simulation <span>→</span>';

  updateProofNodes(null);
  updateProofConnectors(0);

  proofProgressBar.style.width = "0%";
  proofStatus.textContent = "Ready to simulate";
  proofStepCount.textContent = "0 / 4";

  proofExplanationTitle.textContent = "Ready for verification";
  proofExplanationText.textContent =
    "Choose a flow above, then run the simulation to explore the conceptual verification process.";

  proofExplanationIcon.textContent = "◎";
}

function selectProofMode(mode) {
  const data = proofModes[mode];
  if (!data) return;

  selectedProofMode = mode;
  resetProof();

  document.querySelectorAll("[data-proof-mode]").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.proofMode === mode
    );
  });

  proofSource.textContent = data.source;
  proofSourceIcon.textContent = data.sourceIcon;
  proofSourceDesc.textContent = data.sourceDesc;

  proofMiddle.textContent = data.middle;
  proofMiddleDesc.textContent = data.middleDesc;

  proofDestination.textContent = data.destination;
  proofDestinationIcon.textContent = data.destinationIcon;
  proofDestinationDesc.textContent = data.destinationDesc;

  proofLinkOne.textContent = data.linkOne;
  proofLinkTwo.textContent = data.linkTwo;
}

function waitForProof(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runProofSimulation() {
  if (proofRunning) return;

  const data = proofModes[selectedProofMode];
  const currentRun = ++proofRunId;

  proofRunning = true;
  proofRunButton.disabled = true;
  proofRunButton.textContent = "Simulating...";

  updateProofNodes("source");
  setProofStep(data.steps[0], 0);

  const stages = [
    { node: "source", connectors: 0 },
    { node: "prover", connectors: 1 },
    { node: "destination", connectors: 2 },
    { node: null, connectors: 2 }
  ];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const delay = reducedMotion ? 150 : 1100;

  for (let i = 0; i < stages.length; i++) {
    if (currentRun !== proofRunId) return;

    const stage = stages[i];

    updateProofNodes(
      stage.node,
      i === 3 ? ["source", "prover", "destination"] : []
    );

    updateProofConnectors(stage.connectors);
    setProofStep(data.steps[i], i);

    await waitForProof(delay);
  }

  if (currentRun !== proofRunId) return;

  proofRunning = false;
  proofRunButton.disabled = false;
  proofRunButton.innerHTML = 'Run again <span>↻</span>';
}

document.querySelectorAll("[data-proof-mode]").forEach(button => {
  button.addEventListener("click", () => {
    selectProofMode(button.dataset.proofMode);
  });
});

proofRunButton.addEventListener("click", runProofSimulation);
proofResetButton.addEventListener("click", resetProof);

selectProofMode("btc-eth");
/* =====================================
   KNOWLEDGE EXPLORER — PROTOTYPE 4
===================================== */

const knowledgeData = {
  pedersen: {
    category: "PRIVACY CONCEPT",
    icon: "◈",
    title: "Pedersen Commitments",
    description: "A cryptographic commitment scheme that allows a value to be committed to without revealing the value itself.",
    purpose: "It helps represent confidential values while preserving cryptographic verification. Commitments can also support arithmetic operations.",
    connection: "Confidential pool · Privacy layer"
  },

  range: {
    category: "ZERO-KNOWLEDGE PROOFS",
    icon: "⌗",
    title: "Range Proofs",
    description: "A proof that a committed value lies within a specified range, without revealing the actual value.",
    purpose: "Range proofs help prevent invalid values while keeping transaction amounts confidential.",
    connection: "Confidential transactions · Amount validation"
  },

  taproot: {
    category: "BITCOIN MECHANISM",
    icon: "₿",
    title: "Taproot Envelopes",
    description: "Tacit uses Bitcoin Taproot script-path data structures to carry metaprotocol information.",
    purpose: "This provides a way to represent protocol data in Bitcoin transactions. The Bitcoin transaction itself remains publicly observable.",
    connection: "Bitcoin · Metaprotocol"
  },

  sp1: {
    category: "ZERO-KNOWLEDGE PROOFS",
    icon: "◉",
    title: "SP1",
    description: "SP1 is a zero-knowledge virtual machine that can generate cryptographic proofs of program execution.",
    purpose: "Tacit uses SP1 programs in its proof and verification architecture, including state reflection and Tacit Chain block proving.",
    connection: "Proof generation · Verification"
  },

  merkle: {
    category: "PRIVACY STRUCTURE",
    icon: "⌘",
    title: "Merkle Notes",
    description: "Private notes can be represented as leaves in a Merkle tree, with a root summarizing the tree's contents.",
    purpose: "A Merkle inclusion proof can demonstrate that a note belongs to a recognized note set without revealing every other note.",
    connection: "Ethereum confidential pool · Note commitments"
  },

  reflection: {
    category: "ETHEREUM ARCHITECTURE",
    icon: "⇄",
    title: "Reflection",
    description: "Reflection is the proof-based process used to establish and verify relevant state between the Bitcoin and Ethereum sides of Tacit's architecture.",
    purpose: "It is designed to rely on cryptographic verification rather than a conventional federation signing bridge messages.",
    connection: "Bitcoin ↔ Ethereum · SP1 proofs"
  },

  halo2: {
    category: "TACIT CHAIN",
    icon: "◎",
    title: "Halo2",
    description: "Halo2 is a proving system used in the Tacit Chain payment architecture.",
    purpose: "Individual spend proofs are checked as part of the block proving process before the resulting block proof is verified on Ethereum.",
    connection: "Tacit Chain · Private TAC payments"
  },

  tacitblocks: {
    category: "TACIT CHAIN",
    icon: "◆",
    title: "TacitBlocks",
    description: "TacitBlocks is the Ethereum-side contract component responsible for verifying Tacit Chain block proofs.",
    purpose: "It helps Ethereum verify the validity of submitted Tacit Chain blocks through their cryptographic proofs.",
    connection: "Ethereum · Tacit Chain settlement"
  },

  cbtc: {
    category: "BITCOIN ASSET",
    icon: "₿",
    title: "cBTC",
    description: "cBTC is a Tacit asset designed to provide BTC exposure within the protocol's asset system.",
    purpose: "Its backing and redemption design should be understood through the current protocol implementation. Do not assume every Bitcoin covenant mechanism is already active.",
    connection: "Bitcoin exposure · Tacit assets"
  },

  cusd: {
    category: "ETHEREUM ASSET",
    icon: "$",
    title: "cUSD",
    description: "cUSD is a collateralized debt asset within Tacit's asset and DeFi system.",
    purpose: "It is generated through a collateralized debt mechanism. It should not be treated as a guaranteed stablecoin or risk-free asset.",
    connection: "Collateralized debt · DeFi"
  }
};

const knowledgeGrid = document.getElementById("knowledge-grid");
const knowledgeSearch = document.getElementById("knowledge-search");
const knowledgeCount = document.getElementById("knowledge-count");

const detailCategory = document.getElementById("detail-category");
const detailIcon = document.getElementById("detail-icon");
const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const detailPurpose = document.getElementById("detail-purpose");
const detailConnection = document.getElementById("detail-connection");

let activeKnowledgeCategory = "all";
let activeKnowledgeConcept = "pedersen";

function showKnowledge(concept) {
  const item = knowledgeData[concept];
  if (!item) return;

  activeKnowledgeConcept = concept;

  detailCategory.textContent = item.category;
  detailIcon.textContent = item.icon;
  detailTitle.textContent = item.title;
  detailDescription.textContent = item.description;
  detailPurpose.textContent = item.purpose;
  detailConnection.textContent = item.connection;

  document.querySelectorAll(".knowledge-card").forEach(card => {
    card.classList.toggle(
      "selected",
      card.dataset.concept === concept
    );
  });
}

function filterKnowledge() {
  const query = knowledgeSearch.value.toLowerCase().trim();
  const cards = [...document.querySelectorAll(".knowledge-card")];

  let visible = 0;

  cards.forEach(card => {
    const concept = card.dataset.concept;
    const item = knowledgeData[concept];

   const categoryGroups = {
  privacy: ["pedersen", "merkle"],
  proofs: ["range", "sp1"],
  bitcoin: ["taproot", "cbtc"],
  ethereum: ["reflection", "cusd"],
  chain: ["halo2", "tacitblocks"]
};

const matchesCategory =
  activeKnowledgeCategory === "all" ||
  categoryGroups[activeKnowledgeCategory]?.includes(concept);
    const searchable = [
      item.title,
      item.category,
      item.description,
      item.purpose,
      item.connection
    ].join(" ").toLowerCase();

    const matchesSearch = searchable.includes(query);
    const shouldShow = matchesCategory && matchesSearch;

    card.hidden = !shouldShow;

    if (shouldShow) visible++;
  });

  knowledgeCount.textContent = visible;

  const oldEmpty = knowledgeGrid.querySelector(".knowledge-empty");
  if (oldEmpty) oldEmpty.remove();

  if (visible === 0) {
    const empty = document.createElement("div");
    empty.className = "knowledge-empty";
    empty.textContent = "No matching concepts found. Try another search.";
    knowledgeGrid.appendChild(empty);
  } else {
    const selectedCard = cards.find(card =>
      card.dataset.concept === activeKnowledgeConcept && !card.hidden
    );

    if (!selectedCard) {
      const firstVisible = cards.find(card => !card.hidden);
      if (firstVisible) showKnowledge(firstVisible.dataset.concept);
    }
  }
}

document.querySelectorAll(".knowledge-card").forEach(card => {
  card.addEventListener("click", () => {
    showKnowledge(card.dataset.concept);
  });
});

document.querySelectorAll(".knowledge-filter").forEach(button => {
  button.addEventListener("click", () => {
    activeKnowledgeCategory = button.dataset.category;

    document.querySelectorAll(".knowledge-filter").forEach(filter => {
      filter.classList.toggle("active", filter === button);
    });

    filterKnowledge();
  });
});

knowledgeSearch.addEventListener("input", filterKnowledge);

showKnowledge("pedersen");
filterKnowledge();
/* =====================================
   TRANSACTION JOURNEY — PROTOTYPE 5
===================================== */

const journeyData = [
  {
    icon: "◉",
    visual: "PAYMENT REQUEST",
    title: "Create a private payment",
    description:
      "A user initiates a private TAC payment. The transaction enters the Tacit Chain payment workflow.",
    fact:
      "The payment is prepared for private execution.",
    component: "Tacit Chain · Payment client"
  },
  {
    icon: "◈",
    visual: "PRIVATE NOTE",
    title: "Create note commitments",
    description:
      "The payment is represented using private note data and cryptographic commitments. The note set is organized using a Merkle tree.",
    fact:
      "Commitments represent private values without directly publishing those values.",
    component: "Note commitments · Merkle tree"
  },
  {
    icon: "⌗",
    visual: "HALO2 SPEND PROOF",
    title: "Prove the payment",
    description:
      "The payment includes a spend proof that allows the system to check the required validity conditions without exposing the full private witness.",
    fact:
      "Halo2 spend proofs are checked as part of the block proving process.",
    component: "Halo2 · Spend verification"
  },
  {
    icon: "◉",
    visual: "SP1 BLOCK PROOF",
    title: "Aggregate and prove the block",
    description:
      "The SP1 block program processes the block execution and produces a proof that can be checked by the Ethereum-side contract.",
    fact:
      "The block proof represents the validity of the processed block.",
    component: "SP1 · Block proving"
  },
  {
    icon: "◆",
    visual: "ETHEREUM VERIFICATION",
    title: "Verify on Ethereum",
    description:
      "The TacitBlocks contract on Ethereum verifies the resulting Tacit Chain block proof.",
    fact:
      "Ethereum checks the submitted block proof; this simulation does not submit a live transaction.",
    component: "Ethereum · TacitBlocks"
  }
];

let journeyIndex = 0;
let journeyTimer = null;

const journeySteps = [...document.querySelectorAll("[data-journey-step]")];
const journeyCore = document.getElementById("journey-core");
const journeyCoreIcon = document.getElementById("journey-core-icon");
const journeyVisualLabel = document.getElementById("journey-visual-label");

const journeyTitle = document.getElementById("journey-title");
const journeyDescription = document.getElementById("journey-description");
const journeyFact = document.getElementById("journey-fact");
const journeyComponent = document.getElementById("journey-component");

const journeyStageLabel = document.getElementById("journey-stage-label");
const journeyStatus = document.getElementById("journey-status");
const journeyProgressCount = document.getElementById("journey-progress-count");
const journeyProgressFill = document.getElementById("journey-progress-fill");
const journeyTrackProgress = document.getElementById("journey-track-progress");

const journeyPrev = document.getElementById("journey-prev");
const journeyNext = document.getElementById("journey-next");
const journeyPlay = document.getElementById("journey-play");
const journeyReset = document.getElementById("journey-reset");

function stopJourneyAutoPlay() {
  if (journeyTimer !== null) {
    clearInterval(journeyTimer);
    journeyTimer = null;
  }

  journeyPlay.innerHTML = 'Auto play <span>▶</span>';
}

function showJourneyStep(index) {
  journeyIndex = Math.max(0, Math.min(index, journeyData.length - 1));

  const item = journeyData[journeyIndex];
  const progress = ((journeyIndex + 1) / journeyData.length) * 100;
  const trackProgress = (journeyIndex / (journeyData.length - 1)) * 100;

  journeyCore.classList.add("changing");

  window.setTimeout(() => {
    journeyCoreIcon.textContent = item.icon;
    journeyVisualLabel.textContent = item.visual;
    journeyCore.classList.remove("changing");
  }, 120);

  journeyTitle.textContent = item.title;
  journeyDescription.textContent = item.description;
  journeyFact.textContent = item.fact;
  journeyComponent.textContent = item.component;

  journeyStageLabel.textContent =
    `STAGE ${String(journeyIndex + 1).padStart(2, "0")} / 05`;

  journeyStatus.textContent =
    journeyIndex === 4 ? "VERIFIED MODEL" : "IN PROGRESS";

  journeyProgressCount.textContent = `${journeyIndex + 1} / 5`;
  journeyProgressFill.style.width = `${progress}%`;
  journeyTrackProgress.style.width = `${trackProgress}%`;

  journeySteps.forEach((step, i) => {
    step.classList.toggle("active", i === journeyIndex);
    step.classList.toggle("done", i < journeyIndex);
    step.setAttribute("aria-current", i === journeyIndex ? "step" : "false");
  });

  journeyPrev.disabled = journeyIndex === 0;
  journeyNext.disabled = journeyIndex === journeyData.length - 1;
}

function nextJourneyStep() {
  if (journeyIndex < journeyData.length - 1) {
    showJourneyStep(journeyIndex + 1);
  } else {
    stopJourneyAutoPlay();
  }
}

function previousJourneyStep() {
  stopJourneyAutoPlay();
  showJourneyStep(journeyIndex - 1);
}

function startJourneyAutoPlay() {
  if (journeyTimer !== null) {
    stopJourneyAutoPlay();
    return;
  }

  if (journeyIndex === journeyData.length - 1) {
    showJourneyStep(0);
  }

  journeyPlay.innerHTML = 'Pause <span>Ⅱ</span>';

  journeyTimer = window.setInterval(() => {
    if (journeyIndex >= journeyData.length - 1) {
      stopJourneyAutoPlay();
      return;
    }

    nextJourneyStep();
  }, 2800);
}

journeySteps.forEach(step => {
  step.addEventListener("click", () => {
    stopJourneyAutoPlay();
    showJourneyStep(Number(step.dataset.journeyStep));
  });
});

journeyPrev.addEventListener("click", previousJourneyStep);

journeyNext.addEventListener("click", () => {
  stopJourneyAutoPlay();
  nextJourneyStep();
});

journeyPlay.addEventListener("click", startJourneyAutoPlay);

journeyReset.addEventListener("click", () => {
  stopJourneyAutoPlay();
  showJourneyStep(0);
});

showJourneyStep(0);
/* =====================================
   INTERACTIVE NETWORK — PROTOTYPE 6
===================================== */

const networkData = {
  bitcoin: {
    category: "BITCOIN NETWORK",
    icon: "₿",
    title: "Bitcoin",
    description:
      "Bitcoin provides the base-chain environment for Tacit's metaprotocol data. Taproot script-path structures are used to carry relevant protocol information.",
    role: "Metaprotocol data source",
    connections: "SP1 Reflection",
    edges: ["edge-btc-sp1"]
  },

  reflection: {
    category: "PROOF INFRASTRUCTURE",
    icon: "◈",
    title: "SP1 Reflection",
    description:
      "SP1 programs participate in Tacit's proof-based reflection architecture, helping establish verifiable state relationships between Bitcoin and Ethereum.",
    role: "Cross-environment state proving",
    connections: "Bitcoin · Ethereum",
    edges: ["edge-btc-sp1", "edge-sp1-eth"]
  },

  ethereum: {
    category: "ETHEREUM NETWORK",
    icon: "◆",
    title: "Ethereum",
    description:
      "Ethereum hosts Tacit's confidential pool contracts and the verification components used by the protocol's Ethereum-side architecture.",
    role: "Smart contract execution and verification",
    connections: "SP1 Reflection · Confidential Pool · TacitBlocks",
    edges: ["edge-sp1-eth", "edge-eth-pool", "edge-contract-eth"]
  },

  pool: {
    category: "PRIVACY LAYER",
    icon: "◉",
    title: "Confidential Pool",
    description:
      "The Ethereum confidential pool uses private notes and cryptographic proofs to support confidential transactions. Transaction boundaries and some protocol activity remain publicly observable.",
    role: "Confidential asset and note system",
    connections: "Ethereum",
    edges: ["edge-eth-pool"]
  },

  tacit: {
    category: "TACIT CHAIN",
    icon: "◎",
    title: "Tacit Chain",
    description:
      "Tacit Chain is a separate validity rollup designed for private TAC payments. Its payment execution and block proving flow are distinct from the Ethereum confidential pool.",
    role: "Private TAC payment execution",
    connections: "Halo2",
    edges: ["edge-tacit-halo"]
  },

  halo2: {
    category: "TACIT CHAIN PROVING",
    icon: "⌗",
    title: "Halo2",
    description:
      "Halo2 spend proofs are used in the Tacit Chain payment architecture. Individual spend proofs are checked as part of the block proving process.",
    role: "Private payment spend proofs",
    connections: "Tacit Chain · SP1 Block Prover",
    edges: ["edge-tacit-halo", "edge-halo-sp1"]
  },

  sp1block: {
    category: "TACIT CHAIN PROVING",
    icon: "◈",
    title: "SP1 Block Prover",
    description:
      "The SP1 block program processes the Tacit Chain block and produces a proof that can be verified by the Ethereum-side TacitBlocks contract.",
    role: "Block proof generation",
    connections: "Halo2 · TacitBlocks",
    edges: ["edge-halo-sp1", "edge-sp1-contract"]
  },

  tacitblocks: {
    category: "ETHEREUM VERIFICATION",
    icon: "◆",
    title: "TacitBlocks",
    description:
      "TacitBlocks is the Ethereum-side contract component that verifies the resulting Tacit Chain block proofs.",
    role: "Rollup block proof verification",
    connections: "SP1 Block Prover · Ethereum",
    edges: ["edge-sp1-contract", "edge-contract-eth"]
  }
};

const networkButtons = [
  ...document.querySelectorAll("[data-network-node]")
];

const networkDetailCategory =
  document.getElementById("network-detail-category");

const networkDetailIcon =
  document.getElementById("network-detail-icon");

const networkDetailTitle =
  document.getElementById("network-detail-title");

const networkDetailDescription =
  document.getElementById("network-detail-description");

const networkDetailRole =
  document.getElementById("network-detail-role");

const networkDetailConnections =
  document.getElementById("network-detail-connections");

function selectNetworkNode(id) {
  const item = networkData[id];
  if (!item) return;

  networkDetailCategory.textContent = item.category;
  networkDetailIcon.textContent = item.icon;
  networkDetailTitle.textContent = item.title;
  networkDetailDescription.textContent = item.description;
  networkDetailRole.textContent = item.role;
  networkDetailConnections.textContent = item.connections;

  networkButtons.forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.networkNode === id
    );
  });

  document.querySelectorAll(".network-edge").forEach(edge => {
    edge.classList.toggle(
      "highlight",
      item.edges.includes(edge.id)
    );
  });
}

networkButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectNetworkNode(button.dataset.networkNode);
  });
});

selectNetworkNode("bitcoin");
/* =========================================
   PROTOTYPE 7 — PROTOCOL INTELLIGENCE JS
========================================= */

(function initProtocolIntelligence() {

  const stackData = {
    bitcoin: {
      title: "Bitcoin Layer",
      description:
        "Bitcoin provides the foundation for TAC issuance and Taproot-based protocol interactions. Taproot envelopes and cryptographic commitments support the protocol's Bitcoin-side design."
    },

    ethereum: {
      title: "Ethereum Layer",
      description:
        "Ethereum hosts the confidential pool and verification contracts. SP1 reflection proofs are designed to demonstrate consistency between Bitcoin and Ethereum state."
    },

    tacit: {
      title: "Tacit Chain",
      description:
        "Tacit Chain is a validity zk-rollup for private TAC transfers. Halo2 handles spend proofs, while SP1 block proofs and TacitBlocks support Ethereum settlement verification."
    }
  };

  const stackButtons = document.querySelectorAll(
    ".intel-stack-item[data-stack]"
  );

  const titleElement = document.getElementById(
    "intel-stack-title"
  );

  const descriptionElement = document.getElementById(
    "intel-stack-description"
  );

  const detailPanel = document.getElementById(
    "intel-stack-detail"
  );

  function selectStack(stackId) {

    const data = stackData[stackId];

    if (!data || !titleElement || !descriptionElement) {
      return;
    }

    stackButtons.forEach(button => {
      const isSelected =
        button.dataset.stack === stackId;

      button.classList.toggle(
        "selected",
        isSelected
      );

      button.setAttribute(
        "aria-pressed",
        isSelected ? "true" : "false"
      );
    });

    titleElement.textContent = data.title;

    descriptionElement.textContent =
      data.description;

    if (detailPanel) {
      detailPanel.style.animation = "none";

      void detailPanel.offsetWidth;

      detailPanel.style.animation =
        "intel-detail-in 0.3s ease";
    }
  }

  stackButtons.forEach(button => {

    button.addEventListener("click", () => {

      selectStack(button.dataset.stack);

    });

  });

  // Initial selection
  selectStack("bitcoin");

})();


// Automatic sidebar tracking while scrolling
const sectionTitles = {
  overview: "Overview",
  architecture: "Architecture",
  privacy: "Privacy model",
  assets: "Assets & DeFi",
  sources: "Documentation"
};

const sectionObserver = new IntersectionObserver(entries => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) =>
      a.boundingClientRect.top - b.boundingClientRect.top
    );

  if (!visible.length) return;

  const current = visible[0].target.id;

  document.querySelectorAll("[data-tab]").forEach(button => {
    button.classList.toggle("active", button.dataset.tab === current);
  });

  const crumb = document.getElementById("crumb");
  if (crumb) {
    crumb.textContent = sectionTitles[current] || "Overview";
  }
}, {
  rootMargin: "-20% 0px -65% 0px",
  threshold: 0
});

Object.keys(sectionTitles).forEach(id => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});
