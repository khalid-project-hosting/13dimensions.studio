"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolioProjects } from "@/data/portfolio-projects";
import { softwarePortfolioProjects } from "@/data/software-portfolio-projects";
import { websiteContent } from "@/data/website-content";

type PortfolioMedia = {
  type: "image" | "video";
  src: string;
  title: string;
  wireframe?: boolean;
  wireframeSrc?: string;
  wireframeTitle?: string;
};
type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  cover: string;
  media: readonly PortfolioMedia[];
  liveUrl?: string;
};
const visualProjects = portfolioProjects as readonly PortfolioProject[];
const softwareProjects = softwarePortfolioProjects as readonly PortfolioProject[];

function assetTitle(project: PortfolioProject, media: PortfolioMedia, index: number) {
  if (/^(render|wip|image|visual)\s*\d+/i.test(media.title)) return `${project.title} - Visual ${String(index + 1).padStart(2, "0")}`;
  return media.title;
}

function ProjectMedia({ media, label, sizes, poster }: { media: PortfolioMedia; label: string; sizes: string; poster: string }) {
  if (media.type === "video") {
    return <video key={media.src} className="portfolio-video" controls playsInline preload="metadata" poster={poster} aria-label={label}>
      <source src={media.src} type="video/mp4" />
      Your browser does not support embedded video.
    </video>;
  }

  return <Image className="portfolio-image" src={media.src} alt={label} fill sizes={sizes} />;
}

function WireframeArtwork({ media, title, visible, onToggle, atelier }: {
  media: PortfolioMedia;
  title: string;
  visible: boolean;
  onToggle: () => void;
  atelier: boolean;
}) {
  return <div className={`wireframe-artwork${visible ? " is-wireframe-visible" : ""}${atelier ? " is-atelier" : ""}`}>
    <Image className="wireframe-base" src={media.src} alt={`${title}, rendered view`} fill sizes="(max-width: 760px) 82vw, 70vw" />
    {media.wireframeSrc && <Image className="wireframe-overlay" src={media.wireframeSrc} alt={`${title}, wireframe view`} fill sizes="(max-width: 760px) 82vw, 70vw" />}
    <span className="wireframe-scan" aria-hidden="true" />
    <button className="wireframe-toggle" type="button" onClick={onToggle} aria-pressed={visible} aria-label={visible ? "Show rendered view" : "Show wireframe view"}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3.5 7.2 8.5 5 8.5-5M12 12.2V22M7.7 4.4l8.6 5M16.3 4.4l-8.6 5"/></svg>
      <span>{visible ? "Rendered" : "Wireframe"}</span>
    </button>
  </div>;
}

function ProjectCard({ project, index, onOpen, eagerCover = false }: { project: PortfolioProject; index: string; onOpen: (project: PortfolioProject) => void; eagerCover?: boolean }) {
  return <article className="project-card">
    <button className="project-art project-art-image project-cover-open" type="button" onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}>
      <Image src={project.cover} alt={`${project.title} project cover`} fill loading={eagerCover ? "eager" : "lazy"} fetchPriority={eagerCover ? "low" : "auto"} sizes="(max-width: 640px) 90vw, (max-width: 900px) 44vw, 30vw" />
      <span className="art-index">{index}</span>
      <span className="project-cover-cta" aria-hidden="true">VIEW PROJECT &gt;</span>
    </button>
    <div className="project-meta">
      <button className="project-launch" type="button" onClick={() => onOpen(project)}>
        <span><span className="project-category">{project.category}</span><span className="project-title">{project.title}</span></span>
        <span className="project-open" aria-hidden="true">&gt;</span>
      </button>
    </div>
  </article>;
}

export function PortfolioSection() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [wireframeVisible, setWireframeVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeMedia = activeProject?.media[activeMediaIndex];

  useEffect(() => {
    if (activeProject && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [activeProject]);

  function openProject(project: PortfolioProject) {
    setActiveMediaIndex(0);
    setWireframeVisible(false);
    setActiveProject(project);
  }

  function closeProject() {
    dialogRef.current?.close();
  }

  function moveMedia(direction: -1 | 1) {
    if (!activeProject || activeProject.media.length < 2) return;
    setWireframeVisible(false);
    setActiveMediaIndex((index) => (index + direction + activeProject.media.length) % activeProject.media.length);
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); moveMedia(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); moveMedia(1); }
  }

  return <section className="portfolio-section section-pad section-anchor" id="portfolio">
    <div className="page-shell">
      <div className="section-topline">
        <SectionHeading eyebrow="Portfolio" title={websiteContent.portfolio.heading} description={websiteContent.portfolio.introduction} />
        <span className="section-index">04 / 06</span>
      </div>
      <div className="portfolio-group section-anchor" id="portfolio-visual">
        <div className="portfolio-group-heading">
          <div><span className="group-kicker">3D &amp; Visualization</span><h3>{websiteContent.portfolio.visual.title}</h3></div>
          <p>{websiteContent.portfolio.visual.introduction}</p>
        </div>
        <div className="project-grid project-grid-visual">
          {visualProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={String(index + 1).padStart(2, "0")} onOpen={openProject} eagerCover={index < 3} />)}
        </div>
      </div>
      <div className="portfolio-group portfolio-group-digital section-anchor" id="portfolio-digital">
        <div className="portfolio-group-heading">
          <div><span className="group-kicker">Software Development</span><h3>{websiteContent.portfolio.digital.title}</h3></div>
          <p>{websiteContent.portfolio.digital.introduction}</p>
        </div>
        <div className="project-grid project-grid-digital">
          {softwareProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={String(index + 1).padStart(2, "0")} onOpen={openProject} eagerCover={index < 2} />)}
        </div>
      </div>
      <div className="portfolio-endnote"><span className="endnote-line" /><span>{websiteContent.portfolio.note}</span><a className="button button-outline" href="#contact">{websiteContent.portfolio.action} <span aria-hidden="true">&gt;</span></a></div>
    </div>

    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onKeyDown={handleDialogKeyDown} onClose={() => { setActiveProject(null); setActiveMediaIndex(0); setWireframeVisible(false); }} onClick={(event) => { if (event.target === dialogRef.current) closeProject(); }}>
      {activeProject && <div className="project-dialog-shell">
        <header className="project-dialog-header">
          <div><p className="project-category">{activeProject.category}</p><h2 id="project-dialog-title">{activeProject.title}</h2></div>
          <button className="project-dialog-close" type="button" onClick={closeProject} aria-label="Close project dialog" autoFocus>X</button>
        </header>
        <div className="project-dialog-viewer">
          <button className="project-dialog-arrow" type="button" onClick={() => moveMedia(-1)} disabled={activeProject.media.length < 2} aria-label="View previous asset">{"<"}</button>
          <div className={`project-dialog-frame${activeMedia?.type === "video" ? " is-video" : ""}`}>
            {activeMedia?.wireframeSrc
              ? <WireframeArtwork media={activeMedia} title={activeMedia.title} visible={wireframeVisible} atelier={activeProject.title === "The Lamborghini Atelier"} onToggle={() => setWireframeVisible((visible) => !visible)} />
              : activeMedia ? <ProjectMedia media={activeMedia} label={`${activeProject.title}: ${assetTitle(activeProject, activeMedia, activeMediaIndex)}`} poster={activeProject.cover} sizes="(max-width: 760px) 82vw, 70vw" /> : <Image className="project-dialog-cover" src={activeProject.cover} alt={`${activeProject.title} project cover`} fill sizes="(max-width: 760px) 82vw, 70vw" />}
            {activeMedia && <span className="project-dialog-count" aria-live="polite">{String(activeMediaIndex + 1).padStart(2, "0")} / {String(activeProject.media.length).padStart(2, "0")}</span>}
          </div>
          <button className="project-dialog-arrow" type="button" onClick={() => moveMedia(1)} disabled={activeProject.media.length < 2} aria-label="View next asset">{">"}</button>
        </div>
        <div className="project-dialog-description">
          <div><span className="group-kicker">Project overview</span><p>{activeProject.description}</p></div>
          <div className="project-dialog-asset"><span className="group-kicker">{activeMedia?.type === "video" ? "NOW VIEWING - VIDEO" : activeMedia ? "NOW VIEWING - IMAGE" : "PROJECT COVER"}</span><h3>{activeMedia ? assetTitle(activeProject, activeMedia, activeMediaIndex) : activeProject.title}</h3><span className="project-dialog-hint">{activeProject.media.length > 1 ? "Use the arrows or Left/Right keys to browse this project." : activeMedia ? "Selected project asset." : "Project assets will be added here."}</span>{activeProject.liveUrl && <a className="project-live-link" href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer">View live project <span aria-hidden="true">↗</span></a>}</div>
        </div>
      </div>}
    </dialog>
  </section>;
}
