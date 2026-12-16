type SoftwarePortfolioMedia = {
  type: "image" | "video";
  src: string;
  title: string;
};

type SoftwarePortfolioProject = {
  title: string;
  category: "Software Development";
  description: string;
  cover: string;
  media: readonly SoftwarePortfolioMedia[];
  liveUrl?: string;
  playStorePackage?: string;
};

function formatAssetTitle(filename: string) {
  const stem = filename.replace(/\.[^.]+$/, "");
  const screenshot = stem.match(/^screenshot-(\d+)(?:-(.*))?$/i);

  if (screenshot) {
    const number = screenshot[1].padStart(2, "0");
    const details = (screenshot[2] ?? "")
      .replace(/(?:^|-)v\d+(?=-|$)/gi, "-")
      .replace(/(?:^|-)branded(?=-|$)/gi, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    if (!details) return `Screen ${number}`;
    return `${details.split(/[-_]/).map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ")} Screen`;
  }

  const label = stem
    .replace(/^v\d+-/i, "")
    .replace(/^\d+[-_]/, "")
    .replace(/-v\d+(?=-|$)/gi, "")
    .replace(/-(?:branded|base)$/i, "")
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");

  return label || "Project Screen";
}

function projectImages(slug: string, filenames: readonly string[]): SoftwarePortfolioMedia[] {
  return filenames.map((filename) => ({
    type: "image" as const,
    src: `/portfolio-projects/software/${slug}/${encodeURIComponent(filename)}`,
    title: formatAssetTitle(filename),
  }));
}

function promotionalVideo(slug: string): SoftwarePortfolioMedia {
  return {
    type: "video",
    src: `/portfolio-projects/software/${slug}/promotional-video.mp4`,
    title: "Promotional Video",
  };
}

function softwareProject({
  title,
  slug,
  cover,
  description,
  images,
  hasPromotionalVideo = false,
  liveUrl,
  playStorePackage,
}: {
  title: string;
  slug: string;
  cover: string;
  description: string;
  images: readonly string[];
  hasPromotionalVideo?: boolean;
  liveUrl?: string;
  playStorePackage?: string;
}): SoftwarePortfolioProject {
  return {
    title,
    category: "Software Development",
    description,
    cover: `/portfolio-covers/software/${cover}`,
    liveUrl,
    playStorePackage,
    media: [
      ...(hasPromotionalVideo ? [promotionalVideo(slug)] : []),
      ...projectImages(slug, images),
    ],
  };
}

export const softwarePortfolioProjects = [
  softwareProject({
    title: "Lunaris",
    slug: "lunaris",
    cover: "01-lunaris.png",
    description: "Eight interface screens present Lunaris as an astronomy-focused product experience.",
    playStorePackage: "com.xiiidimensions.lunaris",
    hasPromotionalVideo: true,
    images: [
      "screenshot-01.png",
      "screenshot-02.png",
      "screenshot-03.png",
      "screenshot-04.png",
      "screenshot-05.png",
      "screenshot-06.png",
      "screenshot-07.png",
      "screenshot-08.png",
    ],
  }),
  softwareProject({
    title: "Pro Document Scanner",
    slug: "pro-document-scanner",
    cover: "02-pro-document-scanner.png",
    description: "A document capture and PDF workflow with page management, OCR, merging, compression, and additional tools.",
    playStorePackage: "com.xiiidimensions.prodocumentscanner",
    hasPromotionalVideo: true,
    images: [
      "v3-01-scan-and-manage.jpg",
      "v3-02-capture-pages.jpg",
      "v3-03-create-and-reorder.jpg",
      "v3-04-ocr-workspace-base.jpg",
      "v3-05-merge-pdf-base.jpg",
      "v3-06-compress-pdf-base.jpg",
      "v3-07-more-tools-base.jpg",
      "v3-08-base-and-pro.jpg",
    ],
  }),
  softwareProject({
    title: "Slither Saga",
    slug: "slither-saga",
    cover: "03-slither-saga.png",
    description: "Six game screens cover the Slither Saga experience, from its hero screen and quests to controls and completion.",
    playStorePackage: "com.xiiidimensions.slither_saga",
    hasPromotionalVideo: true,
    images: [
      "screenshot-01-hero-v4-branded.png",
      "screenshot-02-endless-v4-branded.png",
      "screenshot-03-quest-v4-branded.png",
      "screenshot-04-bonus-v4-branded.png",
      "screenshot-05-controls-v4-branded.png",
      "screenshot-06-finish-v4-branded.png",
    ],
  }),
  softwareProject({
    title: "Tic Tac Toe",
    slug: "tic-tac-toe",
    cover: "04-tic-tac-toe.png",
    description: "A six-screen Tic Tac Toe game flow with player setup, CPU play, scoring, replay, and finish screens.",
    playStorePackage: "com.xiiidimensions.tictactoe",
    hasPromotionalVideo: true,
    images: [
      "screenshot-01-hero-v4-branded.png",
      "screenshot-02-players-v4-branded.png",
      "screenshot-03-cpu-v4-branded.png",
      "screenshot-04-score-v4-branded.png",
      "screenshot-05-replay-v4-branded.png",
      "screenshot-06-finish-v4-branded.png",
    ],
  }),
  softwareProject({
    title: "Momentum",
    slug: "momentum",
    cover: "05-momentum.png",
    description: "Five product screens show Momentum's dashboard, task creation, details, search, and dark mode.",
    playStorePackage: "com.xiiidimensions.momentum",
    hasPromotionalVideo: true,
    images: [
      "momentum-create-v4.png",
      "momentum-darkmode-v4.png",
      "momentum-dashboard-v4.png",
      "momentum-details-v4.png",
      "momentum-search-v4.png",
    ],
  }),
  softwareProject({
    title: "Ledgerly",
    slug: "ledgerly",
    cover: "06-ledgerly.png",
    description: "Six finance dashboard screens show Ledgerly's analytics, transaction entry, search, reporting, and controls.",
    playStorePackage: "com.xiiidimensions.ledgerly",
    hasPromotionalVideo: true,
    images: [
      "ledgerly-analytics-v4.png",
      "ledgerly-control-v4.png",
      "ledgerly-dashboard-v4.png",
      "ledgerly-entry-v4.png",
      "ledgerly-report-v4.png",
      "ledgerly-search-v4.png",
    ],
  }),
  softwareProject({
    title: "All-In-One Video Downloader",
    slug: "all-in-one-video-downloader",
    cover: "07-all-in-one-video-downloader.png",
    description: "Six interface screens present the All-In-One Video Downloader product and its download workflow.",
    playStorePackage: "com.xiiidimensions.aiovd",
    images: [
      "screenshot-01-v1-branded.png",
      "screenshot-02-v1-branded.png",
      "screenshot-03-v1-branded.png",
      "screenshot-04-v1-branded.png",
      "screenshot-05-v1-branded.png",
      "screenshot-06-v1-branded.png",
    ],
  }),
  softwareProject({
    title: "Verdantix",
    slug: "verdantix",
    cover: "08-verdantix.png",
    description: "Seven monitoring screens cover valve status, temperature and pressure trends, pH, threshold settings, and critical actions.",
    playStorePackage: "com.xiiidimensions.verdantix",
    images: [
      "01-dashboard-overview-v2.png",
      "02-valve-status-v2.png",
      "03-temperature-trends-v2.png",
      "04-pressure-analysis-v2.png",
      "05-ph-monitoring-v2.png",
      "06-configure-thresholds-v2.png",
      "07-confirm-critical-actions-v2.png",
    ],
  }),
  softwareProject({
    title: "CyberShield",
    slug: "cybershield",
    cover: "11-cybershield-final-v2.png",
    description: "Seven cybersecurity interface screens cover the command center, attack simulation, active defenses, explain mode, and cryptography tools.",
    liveUrl: "https://cybershield-8ssd.onrender.com/",
    images: [
      "01-command-center-v2.png",
      "02-attack-simulation-v2.png",
      "03-active-defenses-v2.png",
      "04-explain-mode-v2.png",
      "05-cryptography-playground-v2.png",
      "06-attacker-defender-terminals-v2.png",
      "07-simulation-evidence-v2.png",
    ],
  }),
  softwareProject({
    title: "SYNAPSE",
    slug: "synapse",
    cover: "12-synapse-final-v2.png",
    description: "Seven screens explore SYNAPSE's adaptive workspace, focus tools, creative synthesis, deep work, and presentation mode.",
    liveUrl: "https://synapse-7kd5.onrender.com/",
    hasPromotionalVideo: true,
    images: [
      "01-adaptive-dashboard-v2.png",
      "02-neural-focus-v2.png",
      "03-calm-cognitive-layer-v2.png",
      "04-creative-synthesis-v2.png",
      "05-deep-work-v2.png",
      "06-presentation-mode-v2.png",
      "07-adaptive-interface-v2.png",
    ],
  }),
  softwareProject({
    title: "CryptoVault",
    slug: "cryptovault",
    cover: "13-cryptovault.png",
    description: "Seven cryptography screens cover AES and hybrid encryption, SHA-256 digests, signature verification, visualization, and algorithm exploration.",
    liveUrl: "https://cryptovault-uf3x.onrender.com/",
    hasPromotionalVideo: true,
    images: [
      "01-cryptography-dashboard-v2.png",
      "02-aes-message-encryption-v2.png",
      "03-hybrid-file-encryption-v2.png",
      "04-sha256-digests-v2.png",
      "05-signature-verification-v2.png",
      "06-crypto-visualizer-v2.png",
      "07-algorithm-explorer-v2.png",
    ],
  }),
  softwareProject({
    title: "NarrativeIQ",
    slug: "narrativeiq",
    cover: "14-narrativeiq-final-v2.png",
    description: "Seven intelligence screens cover topic briefs, narrative comparison, entity influence, event monitoring, knowledge graphs, replay, and reports.",
    liveUrl: "https://narrativeiq-u8t7.onrender.com/",
    hasPromotionalVideo: true,
    images: [
      "01-topic-iq-brief-v2.png",
      "02-narrative-comparison-v2.png",
      "03-entity-influence-v2.png",
      "04-event-monitor-v2.png",
      "05-knowledge-graph-v2.png",
      "06-narrative-replay-v2.png",
      "07-intelligence-reports-v2.png",
    ],
  }),
] as const;
