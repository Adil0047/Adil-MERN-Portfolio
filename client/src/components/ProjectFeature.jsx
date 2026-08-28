import { ArrowUpRight, BadgeCheck, CircuitBoard, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectFeature({ project, index }) {
  const media = (project.media || []).filter((item) => item?.src);

  return (
    <motion.article
      className={`project-feature${project.featured ? " is-featured" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75 }}
    >
      <div className="project-feature__visual">
        <div className="project-feature__number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </div>
        {media.length > 1 ? (
          <div className="project-feature__gallery" aria-label={`Media from ${project.title}`}>
            {media.slice(0, 4).map((item, mediaIndex) => (
              <figure className="project-feature__media" key={`${item.src}-${mediaIndex}`}>
                <img
                  src={item.src}
                  alt={item.alt || `Project media for ${project.title}`}
                  loading="lazy"
                  decoding="async"
                />
                {item.label && <figcaption>{item.label}</figcaption>}
              </figure>
            ))}
          </div>
        ) : project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || `Preview of ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="project-feature__empty-media">
            <CircuitBoard size={80} strokeWidth={0.8} aria-hidden="true" />
            <strong>{project.title}</strong>
            <span>Verified project media is not available</span>
          </div>
        )}
      </div>
      <div className="project-feature__content">
        <div className="project-meta">
          <span>{project.eyebrow}</span>
          {project.sourceLabel && (
            <span className="project-source"><BadgeCheck size={13} /> {project.sourceLabel}</span>
          )}
        </div>
        {(project.period || project.organization || project.location) && (
          <div className="project-context" aria-label={`Project details for ${project.title}`}>
            {[project.period, project.organization, project.location].filter(Boolean).map((detail) => (
              <span key={detail}>{detail}</span>
            ))}
          </div>
        )}
        <h3>{project.title}</h3>
        <p className="project-lead">{project.description}</p>
        {project.contribution && <p>{project.contribution}</p>}
        <div className="technology-list" aria-label={`Technologies used for ${project.title}`}>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        {(project.github || project.liveDemo) && (
          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> Source <ArrowUpRight size={14} />
              </a>
            )}
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noreferrer">
                Live demo <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
        {!project.github && !project.liveDemo && (
          <p className="project-link-note"><a href="https://www.linkedin.com/in/adil-naeem-0a0439409/">For more information visit <b>LinkedIN.</b></a></p>
        )}
      </div>
    </motion.article>
  );
}
