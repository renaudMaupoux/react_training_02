
import AssignmentList from "./AssignmentList"
import AssignmentCreate from "./AssignmentCreate"
import AssignmentTags from "./AssignmentTags"
import '../App.css';

export default function Assignments() {
  return (
    <>
      <AssignmentCreate />
      <AssignmentTags />
      <AssignmentList filter="todo" />
      <AssignmentList filter="done" />
    </>
  );
}
