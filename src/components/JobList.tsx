import { Job } from "@/data/cv_data";

export default function JobList({ items }: { items: Job[] }) {
  return items.map((job) => (
    <article className="job" key={job.title}>
      <p className="time">{job.time}</p>
      <div>
        <h3 className="job-title">{job.url ? <a href={job.url}>{job.title}</a> : job.title}</h3>
        {job.role && <p className="job-role">{job.role}</p>}
        {job.description && <p className="job-description">{job.description}</p>}
        {job.technologies && <p className="job-technologies">{job.technologies.join(", ")}</p>}
        {job.projects && (
          <div className="projects">
            {job.projects.map((project) => (
              <div key={project.name}>
                <p className="project-name">{project.name}</p>
                <p className="project-description">{project.description}</p>
              </div>
            ))}
          </div>
        )}
        {job.link && (
          <p>
            <a className="link" href={job.link.url}>
              {job.link.text}
            </a>
          </p>
        )}
      </div>
    </article>
  ));
}
