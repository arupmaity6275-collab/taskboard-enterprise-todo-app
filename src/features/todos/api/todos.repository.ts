import { env } from '@/app/config/env.config';
import { httpClient } from '@/app/api/httpClient';
import { simulateNetwork, generateId } from '@/shared/lib/simulateNetwork';
import { nowIso } from '@/shared/utils/date.utils';
import { todosSeed } from '../data/todos.seed';
import type { CreateTodoPayload, Todo, UpdateTodoPayload } from '../types/todo.types';

/**
 * Repository Pattern: this is the ONLY file in the app that knows whether
 * data comes from local dummy JSON or a real REST API. Every function has
 * the exact same signature and return shape in both branches, so the
 * Service layer above it never needs to change when `env.useDummyData`
 * flips to false — only the bodies of these functions would move from the
 * in-memory array to `httpClient` calls (the dummy branch already shows the
 * Axios call it would be replaced with, commented alongside it).
 */

// In-memory store standing in for a database. Mutated directly by the dummy
// branch below to simulate persistence across calls within a session.
let dummyTodos: Todo[] = [...todosSeed];

export const todosRepository = {
  async getAll(): Promise<Todo[]> {
    if (env.useDummyData) {
      return simulateNetwork([...dummyTodos], { delayMs: 350 });
    }
    const { data } = await httpClient.get<Todo[]>('/todos');
    return data;
  },

  async getById(id: string): Promise<Todo | undefined> {
    if (env.useDummyData) {
      return simulateNetwork(
        dummyTodos.find((todo) => todo.id === id),
        { delayMs: 250 },
      );
    }
    const { data } = await httpClient.get<Todo>(`/todos/${id}`);
    return data;
  },

  async create(payload: CreateTodoPayload): Promise<Todo> {
    if (env.useDummyData) {
      const timestamp = nowIso();
      const created: Todo = {
        ...payload,
        id: generateId('todo'),
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      dummyTodos = [created, ...dummyTodos];
      return simulateNetwork(created, { delayMs: 400 });
    }
    const { data } = await httpClient.post<Todo>('/todos', payload);
    return data;
  },

  async update(id: string, payload: UpdateTodoPayload): Promise<Todo> {
    if (env.useDummyData) {
      const index = dummyTodos.findIndex((todo) => todo.id === id);
      if (index === -1) throw new Error(`Todo ${id} not found`);
      const updated: Todo = { ...dummyTodos[index], ...payload, updatedAt: nowIso() };
      dummyTodos = [...dummyTodos.slice(0, index), updated, ...dummyTodos.slice(index + 1)];
      return simulateNetwork(updated, { delayMs: 400 });
    }
    const { data } = await httpClient.patch<Todo>(`/todos/${id}`, payload);
    return data;
  },

  async remove(id: string): Promise<{ id: string }> {
    if (env.useDummyData) {
      dummyTodos = dummyTodos.filter((todo) => todo.id !== id);
      return simulateNetwork({ id }, { delayMs: 350 });
    }
    await httpClient.delete(`/todos/${id}`);
    return { id };
  },
};
