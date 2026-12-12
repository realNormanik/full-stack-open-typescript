import type { CoursePart } from '../types';
import Part from './Part';

interface ContentProps {
  courseParts: CoursePart[];
}

const Content = (props: ContentProps) => {
  return (
    <section className="parts">
      {props.courseParts.map(part => (
        <Part key={part.name} part={part} />
      ))}
    </section>
  );
};

export default Content;
