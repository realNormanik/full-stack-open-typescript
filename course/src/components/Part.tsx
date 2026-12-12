import type { CoursePart } from '../types';

interface PartProps {
  part: CoursePart;
}

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};

const PartHead = (props: { name: string; exerciseCount: number }) => (
  <div className="part-head">
    <h2>{props.name}</h2>
    <span className="badge">{props.exerciseCount} exercises</span>
  </div>
);

const Part = (props: PartProps) => {
  const part = props.part;

  switch (part.kind) {
    case "basic":
      return (
        <article className="part">
          <PartHead name={part.name} exerciseCount={part.exerciseCount} />
          <p className="part-text">{part.description}</p>
        </article>
      );
    case "group":
      return (
        <article className="part">
          <PartHead name={part.name} exerciseCount={part.exerciseCount} />
          <p className="part-meta">
            <span className="part-label">project exercises</span>
            {part.groupProjectCount}
          </p>
        </article>
      );
    case "background":
      return (
        <article className="part">
          <PartHead name={part.name} exerciseCount={part.exerciseCount} />
          <p className="part-text">{part.description}</p>
          <p className="part-meta">
            <span className="part-label">submit to</span>
            <a
              className="part-link"
              href={part.backgroundMaterial}
              target="_blank"
              rel="noreferrer"
            >
              {part.backgroundMaterial}
            </a>
          </p>
        </article>
      );
    case "special":
      return (
        <article className="part">
          <PartHead name={part.name} exerciseCount={part.exerciseCount} />
          <p className="part-text">{part.description}</p>
          <div className="part-meta">
            <span className="part-label">required skills</span>
            <ul className="tag-list">
              {part.requirements.map(requirement => (
                <li key={requirement} className="tag">{requirement}</li>
              ))}
            </ul>
          </div>
        </article>
      );
    default:
      return assertNever(part);
  }
};

export default Part;
