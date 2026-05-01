// import { Assignment } from "../types.ts";

// interface assignmentCreateProps {
//   allTags: string[],
//   updateTodos: (todos: Assignment[]) => void
// }

// export default function AssignmentCreate({allTags, updateTodos }: assignmentCreateProps) {

//   const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log('submit form', e.target[0].value, e.target[1].value);
//     updateTodos((todos) => [
//       ...todos,
//       {
//         id: Math.random(),
//         title: (e.target as any)[0].value,
//         completed: false,
//         tags: (e.target as any)[1].value ? [(e.target as any)[1].value] : []
//       }
//     ]);
//   };

//   return (
//     <>
//       <form onSubmit={submitForm}>
//         <input type="text" placeholder="Ajouter une tâche" />
//         <select name="" id="">
//           {allTags.map((tag) => (
//             <option key={tag} value={tag}>{tag}</option>
//           ))}
//         </select>
//         <button type="submit">Ajouter</button>
//       </form>
//     </>
//   );
// }

// REACT friendly

import { useState } from "react";
import { useAssignmentsContext } from "../context/AssignmentsContext";

export default function AssignmentCreate() {
  const { allTags, addTodo } = useAssignmentsContext();
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    console.log("submit form", title, tag);

    await addTodo(title, tag);

    setTitle("");
    setTag("");
  };

  return (
    <form onSubmit={submitForm}>
      <input
        type="text"
        placeholder="Ajouter une tâche"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={tag} onChange={(e) => setTag(e.target.value)}>
        <option value="">Sans tag</option>
        {allTags.map((currentTag) => (
          <option key={currentTag} value={currentTag}>
            {currentTag}
          </option>
        ))}
      </select>

      <button type="submit">Ajouter</button>
    </form>
  );
}



// FORM DATA friendly

// import { Assignment } from "../types";

// interface AssignmentCreateProps {
//   allTags: string[];
//   updateTodos: React.Dispatch<React.SetStateAction<Assignment[]>>;
// }

// export default function AssignmentCreate({
//   allTags,
//   updateTodos,
// }: AssignmentCreateProps) {
//   const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const data = new FormData(form);

//     const title = data.get("title") as string;
//     const tag = data.get("tag") as string;

//     console.log("submit form", title, tag);

//     updateTodos((todos) => [
//       ...todos,
//       {
//         id: Math.random(),
//         title,
//         completed: false,
//         tags: tag ? [tag] : [],
//       },
//     ]);

//     form.reset();
//   };

//   return (
//     <form onSubmit={submitForm}>
//       <input name="title" type="text" placeholder="Ajouter une tâche" />
//       <select name="tag">
//         <option value="">Sans tag</option>
//         {allTags.map((tag) => (
//           <option key={tag} value={tag}>
//             {tag}
//           </option>
//         ))}
//       </select>
//       <button type="submit">Ajouter</button>
//     </form>
//   );
// }