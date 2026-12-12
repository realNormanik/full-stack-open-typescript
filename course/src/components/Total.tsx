import type { CoursePart } from '../types';

interface TotalProps {
  courseParts: CoursePart[];
}

const Total = (props: TotalProps) => {
  const totalExercises = props.courseParts.reduce(
    (sum, part) => sum + part.exerciseCount,
    0
  );

  return (
    <p className="total">
      <span className="total-label">Number of exercises</span>
      <strong className="total-value">{totalExercises}</strong>
    </p>
  );
};

export default Total;
