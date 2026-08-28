'use client';

import {
  ArrowDownRight,
  ArrowUpRight,
  CircuitBoard,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Server,
  TerminalSquare,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import ContactForm from './components/ContactForm';
import DeferredBackground from './components/DeferredBackground';
import Navbar from './components/Navbar';
import ProjectFeature from './components/ProjectFeature';
import SectionHeading from './components/SectionHeading';
import Typewriter from './components/Typewriter';
import {
  education,
  experience,
  highlights,
  languages,
  profile,
  skillGroups,
} from './data/portfolio';
import useProjects from './hooks/useProjects';

const groupIcons = [Code2, Server, CircuitBoard, TerminalSquare];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function PortfolioHome() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });
  const displayProjects = useProjects();

  return (
    <div className="portfolio-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <DeferredBackground />
      <Navbar />

      <main id="main-content">
        <section
          className="hero section-frame"
          id="home"
          aria-labelledby="hero-title"
        >
          <motion.div
            className="hero__content"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div className="hero__eyebrow" variants={reveal}>
              <span className="status-dot" />
              Based in {profile.location}
            </motion.div>
            <motion.h1 id="hero-title" variants={reveal}>
              <span className="hero__intro">Hello, I&apos;m</span>
              <span className="hero__name">Adil Naeem.</span>
            </motion.h1>
            <motion.div className="hero__role" variants={reveal}>
              <Typewriter phrases={profile.roles} />
            </motion.div>
            <motion.p className="hero__summary" variants={reveal}>
              {profile.summary}
            </motion.p>
            <motion.div className="hero__actions" variants={reveal}>
              <a className="button button--accent" href="#projects">
                Explore my work <ArrowDownRight size={18} />
              </a>
              <a
                className="button button--ghost"
                href={profile.resume}
                download
              >
                Download CV <Download size={17} />
              </a>
            </motion.div>
            <motion.div className="hero__socials" variants={reveal}>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> Email
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__portrait-wrap"
            initial={{ opacity: 0, scale: 0.93, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="hero__portrait-frame">
              <img
                src={profile.portrait}
                alt="Adil Naeem"
                width="600"
                height="600"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-code" aria-hidden="true">
              {/* <span>01</span> */}
              <p>THINK / BUILD / REFINE / REPEAT</p>
            </div>
          </motion.div>

          <div className="hero__rail" aria-hidden="true">
            <span>SCROLL TO EXPLORE</span>
            <i />
          </div>
        </section>

        <section
          className="about section-frame"
          id="about"
          aria-labelledby="about-title"
        >
          <SectionHeading
            id="about-title"
            index="01"
            eyebrow="Profile"
            title="Curious by nature. Deliberate in execution."
          />
          <div className="about__grid">
            <motion.div
              className="about__story"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={reveal}
            >
              <p>{profile.about}</p>
              <p>{profile.focus}</p>
              <div className="about__location">
                <MapPin size={18} />
                <span>{profile.location}</span>
              </div>
            </motion.div>
            <div className="metrics" aria-label="Portfolio highlights">
              {highlights.map((item, index) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                  <small>{item.detail}</small>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="skills section-frame"
          id="skills"
          aria-labelledby="skills-title"
        >
          <SectionHeading
            id="skills-title"
            index="02"
            eyebrow="Capabilities"
            title="A practical toolkit for ideas that need to work."
            copy="Skills drawn directly from hands-on study, team collaboration, and project work."
          />
          <div className="skills__grid">
            {skillGroups.map((group, index) => {
              const Icon = groupIcons[index];
              return (
                <motion.article
                  className="skill-group"
                  key={group.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="skill-group__top">
                    <Icon size={22} aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section
          className="projects section-frame"
          id="projects"
          aria-labelledby="projects-title"
        >
          <SectionHeading
            id="projects-title"
            index="03"
            eyebrow="Selected work"
            title="Real projects. Verified source. Clear scope."
            copy="Project details combine Adil's authenticated LinkedIn Projects record with public repositories verified under his GitHub account."
          />
          <div className="projects__list">
            {displayProjects.map((project, index) => (
              <ProjectFeature
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        <section
          className="experience section-frame"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            id="experience-title"
            index="04"
            eyebrow="Experience"
            title="Learning in public. Improving with a team."
          />
          <div className="timeline">
            {experience.map((item) => (
              <motion.article
                className="timeline__item"
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="timeline__marker">
                  <span />
                </div>
                <div className="timeline__date">
                  <span>{item.period}</span>
                  <small>{item.location}</small>
                </div>
                <div className="timeline__content">
                  <p>{item.company}</p>
                  <h3>{item.role}</h3>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section
          className="education section-frame"
          id="education"
          aria-labelledby="education-title"
        >
          <SectionHeading
            id="education-title"
            index="05"
            eyebrow="Education"
            title="Strong foundations, applied beyond the classroom."
          />
          <div className="education__list">
            {education.map((item, index) => (
              <motion.article
                key={item.qualification}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span className="education__year">{item.year}</span>
                <div>
                  <p>{item.institution}</p>
                  <h3>{item.qualification}</h3>
                  <span>{item.location}</span>
                </div>
                <strong>{item.detail}</strong>
              </motion.article>
            ))}
          </div>
          <div className="languages">
            <span>Languages</span>
            {languages.map((language) => (
              <p key={language}>{language}</p>
            ))}
          </div>
        </section>

        <section
          className="contact section-frame"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact__intro">
            <SectionHeading
              id="contact-title"
              index="06"
              eyebrow="Contact"
              title="Let's build the next useful thing."
            />
            <p>
              For opportunities, collaborations, or project conversations, send
              a message or reach out directly.
            </p>
            <div className="contact__direct">
              <a href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight size={16} />
              </a>
              <a href={`tel:${profile.phone.replace(/-/g, '')}`}>
                {profile.phone}
              </a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="footer section-frame">
        <div className="footer__mark">AN</div>
        <p>Designed and engineered by Adil Naeem.</p>
        <div className="footer__links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.resume} download>
            Resume
          </a>
          <a href="/admin">Admin Login</a>
        </div>
        <small>© {new Date().getFullYear()} Adil Naeem</small>
      </footer>
    </div>
  );
}
