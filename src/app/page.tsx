"use client";

import { db } from "@/lib/db";
import { type AppSchema } from "@/instant.schema";
import { id, InstaQLEntity } from "@instantdb/react";
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { HomeIcon, UserIcon, SettingsIcon, LogOutIcon, GalleryVerticalEnd } from "lucide-react";
import { MagicCodeLoginForm } from "@/components/magic-code-login-form";

type Todo = InstaQLEntity<AppSchema, "todos">;

const room = db.room("todos");

function App() {
  return (
    <>
      <db.SignedIn>
        <SignedInWrapper />
      </db.SignedIn>
      <db.SignedOut>
        <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center">
              <a href="#" className="flex items-center justify-center gap-2 font-medium">
                <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                    <path d="M3.5 3.5h17v17h-17v-17z"/>
                    <path d="M15.5 8.5h4v4"/>
                    <path d="M3.5 15.5h17"/>
                    <path d="M8.5 3.5v4h-4"/>
                  </svg>
                </div>
                <span className="text-xl font-bold">Todo App</span>
              </a>
            </div>
            <MagicCodeLoginForm />
          </div>
        </div>
      </db.SignedOut>
    </>
  );
}

function SignedInWrapper() {
  const user = db.useUser();
  // Read Data
  const { isLoading, error, data } = db.useQuery({ todos: {} });
  const { peers } = db.rooms.usePresence(room);
  const numUsers = 1 + Object.keys(peers).length;
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }
  if (error) {
    return <div className="text-red-500 p-4">Error: {error.message}</div>;
  }
  const { todos } = data;

  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <HomeIcon className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <SettingsIcon className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Todo List</SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="border border-gray-300 rounded-md overflow-hidden shadow-sm bg-white">
                  <TodoFormSidebar todos={todos || []} />
                  <TodoListSidebar todos={todos || []} />
                  <ActionBarSidebar todos={todos || []} />
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => db.auth.signOut()}>
                  <LogOutIcon className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 p-4 overflow-auto">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">
                Welcome, {user?.email || user?.id.substring(0, 8)}
              </div>
              <SidebarTrigger />
            </div>
          </header>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Todo Overview</h2>
              <p className="text-gray-600 mb-4">
                You have {todos.filter((todo) => !todo.done).length} pending tasks out of {todos.length} total tasks.
              </p>
              <div className="text-sm text-gray-500">
                Online users: {numUsers}
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

function TodoFormSidebar({ todos }: { todos: Todo[] }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const input = form.elements.namedItem('input') as HTMLInputElement;
    if (input && input.value.trim()) {
      addTodo(input.value.trim());
      input.value = "";
    }
  };

  return (
    <form className="flex items-center h-10 border-b border-gray-300 bg-white" onSubmit={handleSubmit}>
      <button
        className="h-full px-2 border-r border-gray-300 flex items-center justify-center text-gray-800"
        type="button"
        onClick={() => toggleAll(todos)}
      >
        <div className="w-5 h-5">
          <ChevronDownIcon />
        </div>
      </button>
      <input
        className="w-full h-full px-2 outline-none bg-transparent text-gray-800 placeholder-gray-400"
        autoFocus
        placeholder="What needs to be done?"
        type="text"
        name="input"
      />
    </form>
  );
}

function TodoListSidebar({ todos }: { todos: Todo[] }) {
  return (
    <div className="divide-y divide-gray-300 bg-white max-h-60 overflow-y-auto">
      {todos.map((todo) => (
        <div key={todo.id} className="flex items-center h-10 bg-white">
          <div className="h-full px-2 flex items-center justify-center">
            <div className="w-5 h-5 flex items-center justify-center">
              <input
                type="checkbox"
                className="cursor-pointer text-blue-600 focus:ring-blue-500"
                checked={todo.done}
                onChange={() => toggleDone(todo)}
              />
            </div>
          </div>
          <div className="flex-1 px-2 overflow-hidden flex items-center">
            {todo.done ? (
              <span className="line-through text-gray-500 text-sm">{todo.text}</span>
            ) : (
              <span className="text-gray-900 text-sm">{todo.text}</span>
            )}
          </div>
          <button
            className="h-full px-2 flex items-center justify-center text-gray-600 hover:text-gray-800"
            onClick={() => deleteTodo(todo)}
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}

function ActionBarSidebar({ todos }: { todos: Todo[] }) {
  return (
    <div className="flex justify-between items-center h-10 px-2 text-xs border-t border-gray-300 bg-white">
      <div className="text-gray-900 font-medium">Remaining: {todos.filter((todo) => !todo.done).length}</div>
      <button
        className="text-gray-700 hover:text-gray-900 font-medium"
        onClick={() => deleteCompleted(todos)}
      >
        Delete Completed
      </button>
    </div>
  );
}

// Write Data
// ---------
function addTodo(text: string) {
  db.transact(
    db.tx.todos[id()].update({
      text,
      done: false,
      createdAt: Date.now(),
    }),
  );
}

function deleteTodo(todo: Todo) {
  db.transact(db.tx.todos[todo.id].delete());
}

function toggleDone(todo: Todo) {
  db.transact(db.tx.todos[todo.id].update({ done: !todo.done }));
}

function deleteCompleted(todos: Todo[]) {
  const completed = todos.filter((todo) => todo.done);
  const txs = completed.map((todo) => db.tx.todos[todo.id].delete());
  db.transact(txs);
}

function toggleAll(todos: Todo[]) {
  const newVal = !todos.every((todo) => todo.done);
  db.transact(
    todos.map((todo) => db.tx.todos[todo.id].update({ done: newVal })),
  );
}

// Components
// ----------
function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 20 20">
      <path
        d="M5 8 L10 13 L15 8"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
      />
    </svg>
  );
}

export default App;