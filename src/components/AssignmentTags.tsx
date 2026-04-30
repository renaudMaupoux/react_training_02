import { useAssignmentsContext } from "../context/AssignmentsContext";


export default function AssignmentTags() {
  const { allTags, setTodosByTag } = useAssignmentsContext();

  return (

    <>
  <div>
    <button onClick={() => setTodosByTag("all")}>all</button>
    {allTags.map((tag) => <button key={tag} onClick={() => setTodosByTag(tag)}>{tag}</button>)}
   </div>

    </>
    
  )
}