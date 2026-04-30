import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Assignment } from "../types";

type AssignmentFilter = "all" | "done" | "todo";

interface AssignmentsContextValue {
  allTodos: Assignment[];
  currentTag: string;
  allTags: string[];
  getTodosByFilter: (filter: AssignmentFilter) => Assignment[];
  changeTodo: (id: number) => void;
  setTodosByTag: (tag: string) => void;
  addTodo: (title: string, tag: string) => void;
}

const AssignmentsContext = createContext<AssignmentsContextValue | undefined>(
  undefined,
);

export function AssignmentsProvider({ children }: { children: React.ReactNode }) {
  const [allTodos, setAllTodos] = useState<Assignment[]>([]);
  const [currentTag, setCurrentTag] = useState<string>("all");

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await fetch("http://localhost:3001/assignments");
        const data = await response.json();
        setAllTodos(data);
      } catch (error) {
        console.log("Une erreur", error);
      }
    };

    fetchAssignments();
  }, []);

  const allTags = useMemo(
    () => Array.from(new Set(allTodos.flatMap((todo) => todo.tags))),
    [allTodos],
  );

  const todosByTag = useMemo(() => {
    if (currentTag === "all") {
      return allTodos;
    }

    return allTodos.filter((todo) => todo.tags.includes(currentTag));
  }, [allTodos, currentTag]);

  const getTodosByFilter = (filter: AssignmentFilter) => {
    if (filter === "all") {
      return todosByTag;
    }

    if (filter === "done") {
      return todosByTag.filter((todo) => todo.completed);
    }

    return todosByTag.filter((todo) => !todo.completed);
  };

  const changeTodo = (id: number) => {
    setAllTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const addTodo = (title: string, tag: string) => {
    setAllTodos((prevTodos) => [
      ...prevTodos,
      {
        id: Math.random(),
        title,
        completed: false,
        tags: tag ? [tag] : [],
      },
    ]);
  };

  const value: AssignmentsContextValue = {
    allTodos,
    currentTag,
    allTags,
    getTodosByFilter,
    changeTodo,
    setTodosByTag: setCurrentTag,
    addTodo,
  };

  return (
    <AssignmentsContext.Provider value={value}>
      {children}
    </AssignmentsContext.Provider>
  );
}

export function useAssignmentsContext() {
  const context = useContext(AssignmentsContext);

  if (!context) {
    throw new Error(
      "useAssignmentsContext must be used inside AssignmentsProvider",
    );
  }

  return context;
}
