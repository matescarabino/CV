import { CVData } from "@/data/cv_data";
import { getAssetPath } from "@/utils/path";
import JobList from "./JobList";
import RowList from "./RowList";
import Section from "./Section";

interface CVPageProps {
  data: CVData;
}

export default function CVPage({ data }: CVPageProps) {
  return (
    <div className="page" lang={data.lang}>
      <div className="pdf-bar">
        <a className="pdf-button" href={getAssetPath(`/${data.pdf.fileName}`)} download>
          {data.pdf.label}
        </a>
      </div>

      {/* Cada .sheet es una hoja A4 en el PDF; en la web se ven seguidas. */}
      <main className="cv">
        <div className="sheet">
          <header className="header">
            <div className="header-main">
              <div>
                <h1 className="name">{data.name}</h1>
                <p className="degree">{data.degree}</p>
                <p className="role">{data.role}</p>
              </div>
              <img className="photo" src={getAssetPath(data.image.src)} alt={data.image.alt} />
            </div>
            <div className="contact">
              {data.contact.map((item) => (
                <div key={item.label}>
                  <p className="contact-label">{item.label}</p>
                  <p className="contact-value">{item.url ? <a href={item.url}>{item.value}</a> : item.value}</p>
                </div>
              ))}
            </div>
          </header>

          <div className="content">
            <p className="profile">
              <strong>{data.profile.lead}</strong> {data.profile.text}
            </p>
            <Section title={data.experience.title}>
              <JobList items={data.experience.items} />
            </Section>
            <Section title={data.personalProjects.title}>
              <JobList items={data.personalProjects.items} />
            </Section>
            <Section title={data.skills.title}>
              <RowList items={data.skills.items} />
            </Section>
          </div>
        </div>

        <div className="sheet">
          <div className="content">
            <Section title={data.education.title}>
              <JobList items={data.education.items} />
            </Section>
            <Section title={data.earlierExperience.title}>
              <JobList items={data.earlierExperience.items} />
            </Section>
            <Section title={data.languages.title}>
              <p className="languages">{data.languages.text}</p>
            </Section>
            <Section title={data.links.title}>
              <RowList items={data.links.items} />
            </Section>
          </div>
        </div>
      </main>
    </div>
  );
}
