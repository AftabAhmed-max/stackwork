/* ============================================
   SERVICE SECTION — one full service
   Content comes from src/content/site.ts
   ============================================ */
import Image from 'next/image'
import Link from 'next/link'
import type { Project, Service } from '@/content/site'

function ProjectCard({ project }: { project: Project }) {
  return (
    <a className="project" href={project.url} target="_blank" rel="noreferrer">
      <div className="project-shot">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 760px) 84vw, 31vw"
          style={{ objectPosition: project.position ?? 'top' }}
        />
      </div>
      <div className="project-text">
        <h3>{project.name}</h3>
        <p className="soft">{project.kind}. {project.summary}</p>
      </div>
    </a>
  )
}

export default function ServiceSection({ service, tone }: { service: Service; tone: 'white' | 'paper' }) {
  return (
    <section id={service.slug} className={`service band band-${tone}`} aria-labelledby={`${service.slug}-title`}>
      <div className="wrap">
        <div className="service-head">
          <div>
            <h2 id={`${service.slug}-title`}>{service.title}</h2>
            <p className="lede soft">{service.summary}</p>
          </div>
          <Link href={`/contact?service=${service.slug}`} className="btn btn-navy">
            Get a quote for this
          </Link>
        </div>

        <div className="gallery">
          {service.projects.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>

        <div className="service-detail">
          <div>
            <h3>What’s included</h3>
            <ul className="ticks">
              {service.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>Who it’s for</h3>
            <p className="soft">{service.idealFor}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
