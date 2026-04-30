import { Assignment } from "../types.ts";
import { useAssignmentsContext } from "../context/AssignmentsContext";
import '../App.css'

interface assignmentListProps {
  filter: "todo" | "done";
}


export default function AssignmentList({ filter }: assignmentListProps) {
  const { getTodosByFilter, changeTodo } = useAssignmentsContext();
  const todos: Assignment[] = getTodosByFilter(filter);

  return (

    <>
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span className={todo.completed ? 'completed' : ''}>{todo.title}</span>
          <input onChange={() => changeTodo(todo.id)} type="checkbox" checked={todo.completed} />
        </li>
      ))}
    </ul>
    
        

    </>
    
  )
}