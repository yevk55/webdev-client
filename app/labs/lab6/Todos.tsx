"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function Todos() {
  const [todos, setTodos] = useState<any[]>([]);
  const [todo, setTodo] = useState<any>(null);
  const [title, setTitle] = useState("Learn Mongoose");
  const [message, setMessage] = useState("");
  const findAllTodos = async () => {
    const all = await client.findAllTodos();
    setTodos(all);
    setMessage(`Retrieved ${all.length} todos`);
  };
  const findCompletedTodos = async () => {
    const completed = await client.findCompletedTodos();
    setTodos(completed);
    setMessage(`Completed: ${completed.length}`);
  };
  useEffect(() => {
    void findAllTodos();
  }, []);
  const findTodoById = async (todoId: string) => {
    setTodo(await client.findTodoById(todoId));
  };
  const createTodo = async () => {
    await client.createTodo({ title, completed: false });
    await findAllTodos();
  };
  const updateTodo = async (updated: any) => {
    await client.updateTodo(updated);
    await findAllTodos();
  };
  const deleteTodo = async (todoId: string) => {
    await client.deleteTodo(todoId);
    await findAllTodos();
  };
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" id="wd-lab6-fetch-todos" onClick={findAllTodos} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
          Find all
        </button>
        <button type="button" id="wd-lab6-fetch-completed" onClick={findCompletedTodos} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
          Find completed
        </button>
        <button type="button" id="wd-lab6-create-todo" onClick={createTodo} className="rounded bg-green-600 px-3 py-1.5 text-sm text-white">
          Create
        </button>
      </div>
      <input id="wd-lab6-todo-title" value={title} onChange={(e) => setTitle(e.target.value)} className="mb-2 rounded border border-neutral-300 px-2 py-1" />
      <p id="wd-lab6-todo-message" className="text-sm text-neutral-600">{message}</p>
      <ul className="m-0 list-none p-0">
        {todos.map((t) => (
          <li key={t._id} className="mb-1 flex flex-wrap items-center gap-2 rounded border border-neutral-200 px-2 py-1">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={t.completed} onChange={() => updateTodo({ ...t, completed: !t.completed })} />
              <span className={t.completed ? "line-through" : ""}>{t.title}</span>
            </label>
            <button type="button" onClick={() => findTodoById(t._id)} className="rounded bg-neutral-200 px-2 py-0.5 text-xs">
              By id
            </button>
            <button type="button" onClick={() => deleteTodo(t._id)} className="rounded bg-red-600 px-2 py-0.5 text-xs text-white">
              Delete
            </button>
          </li>
        ))}
      </ul>
      {todo && <pre className="mt-2 overflow-x-auto text-xs">{JSON.stringify(todo)}</pre>}
      <hr />
    </div>
  );
}
