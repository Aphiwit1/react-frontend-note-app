// src/components/TodoList.tsx

import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  title: string;
  content: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onUpdate: (id: number, title: string, content: string) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onUpdate, onDelete }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
