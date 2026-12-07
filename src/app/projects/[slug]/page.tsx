import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink, Play } from "lucide-react";
import { contact, projects } from "@/lib/projects";
import { ProjectArtwork } from "@/components/project-artwork";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-detail-page">
      <nav className="nav container"><Link className="brand" href="/"><span className="brand-mark">A</span><span>ARPIT MISHRA</span></Link><Link className="nav-cta" href="/#projects"><ArrowLeft size={15} /> All projects</Link></nav>
      <article className="project-detail container">
        <div className="project-detail-kicker"><span>{project.number} / SELECTED PROJECT</span><span>{project.type}</span></div>
        <h1>{project.name}</h1>
        <p className="project-detail-lead">{project.description}</p>
        <div className="project-detail-actions">{project.githubUrl ? <a className="button button-primary" href={project.githubUrl} target="_blank" rel="noreferrer"><Code2 size={17} /> View source <ArrowUpRight size={16} /></a> : <span className="button button-ghost detail-link-pending"><Code2 size={17} /> Repository link coming soon</span>}{project.liveUrl ? <a className="button button-ghost" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Visit live project</a> : <span className="button button-ghost detail-link-pending"><ExternalLink size={16} /> Deployed link coming soon</span>}</div>

        <section className="detail-media-section"><div className="detail-section-heading"><div className="section-kicker">01 / VISUALS</div><h2>Project gallery</h2></div><div className="screenshot-grid">{project.screenshots.length ? project.screenshots.map((src, index) => <figure className="screenshot-frame" key={src}><img src={src} alt={`${project.name} screenshot ${index + 1}`} /></figure>) : <div className="detail-cover-art"><ProjectArtwork project={project.slug} /><span>Concept preview · Replace with product screenshots when ready</span></div>}</div></section>

        <div className="project-detail-columns">
          <section className="detail-copy"><div className="section-kicker">02 / OVERVIEW</div><h2>About the project</h2><p>{project.overview}</p><div className="detail-tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></section>
          <section className="detail-tech"><div className="section-kicker">03 / BUILT WITH</div><h2>Technology stack</h2><p className="detail-tech-intro">Tools and technologies used to shape this project.</p><div className="tech-stack-list">{project.technology.map((item, index) => <div className="tech-stack-item" key={item}><span>{String(index + 1).padStart(2, "0")}</span><b>{item}</b><Code2 size={15} /></div>)}</div></section>
        </div>

        <section className="detail-features"><div className="section-kicker">04 / WHAT IT DOES</div><h2>Key features</h2><div className="feature-list">{project.features.map((feature, index) => <div className="feature-item" key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p><ArrowUpRight size={17} /></div>)}</div></section>

        <section className="detail-video"><div className="section-kicker">05 / WALKTHROUGH</div><h2>See it in action</h2>{project.videoUrl ? <div className="video-frame"><iframe src={project.videoUrl} title={`${project.name} walkthrough`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <div className="media-placeholder video-placeholder"><span className="play-mark"><Play size={22} /></span><b>Video walkthrough coming soon</b><span>Add a YouTube embed URL in the project details.</span></div>}</section>

        <section className="detail-footer"><Link href="/#projects" className="text-link"><ArrowLeft size={15} /> Back to all projects</Link><div className="detail-contact"><span>Want to know more?</span><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`} target="_blank" rel="noreferrer">Email <ArrowUpRight size={15} /></a><a href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15} /></a></div></section>
      </article>
    </main>
  );
}
