import { Row } from "@/data/cv_data";

export default function RowList({ items }: { items: Row[] }) {
  return (
    <div className="rows">
      {items.map((row) => (
        <div className="row" key={row.label}>
          <p className="time">{row.label}</p>
          <p>
            {row.text}
            {row.link && (
              <a className="link" href={row.link.url}>
                {row.link.text}
              </a>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
