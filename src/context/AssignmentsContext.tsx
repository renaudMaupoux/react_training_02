import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Assignment } from "../types";

const API_URL = "http://localhost:3001";

type AssignmentFilter = "all" | "done" | "todo";

interface AssignmentsContextValue {
  allTodos: Assignment[];
  currentTag: string;
  allTags: string[];
  getTodosByFilter: (filter: AssignmentFilter) => Assignment[];
  changeTodo: (id: number) => Promise<void>;
  setTodosByTag: (tag: string) => void;
  addTodo: (title: string, tag: string) => Promise<void>;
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
        const response = await fetch(`${API_URL}/assignments`);
        if (!response.ok) {
          throw new Error("Failed to load assignments");
        }
        const data = await response.json();
        console.log("assignments loaded", data);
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

  const changeTodo = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/assignments/${id}/toggle`, {
        method: "PATCH",
      });

      if (!response.ok) {
        throw new Error("Failed to toggle assignment");
      }

      const updatedTodo: Assignment = await response.json();

      setAllTodos((prevTodos) =>
        prevTodos.map((todo) => (todo.id === id ? updatedTodo : todo)),
      );
    } catch (error) {
      console.log("Une erreur", error);
    }
  };

  const addTodo = async (title: string, tag: string) => {
    try {
      const response = await fetch(`${API_URL}/assignments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          tags: tag ? [tag] : [],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create assignment");
      }

      const createdTodo: Assignment = await response.json();
      setAllTodos((prevTodos) => [...prevTodos, createdTodo]);
    } catch (error) {
      console.log("Une erreur", error);
    }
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
