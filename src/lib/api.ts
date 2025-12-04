// src/lib/api.ts
// Simple mock API using fetch-like functions (no axios)
// Later, replace these functions with real fetch() calls to your backend.

type User = { id: number; name: string; email: string; password: string };

let users: User[] = [
  { id: 1, name: "Demo User", email: "demo@local", password: "demo" },
];

let nextId = 2;

function delay<T>(value: T, ms = 400): Promise<T> {
  return new Promise((res) => setTimeout(() => res(value), ms));
}

function createToken(user: User) {
  return btoa(`${user.id}:${user.email}:${Date.now()}`);
}

export const mockApi = {
  async register({ name, email, password }: any) {
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return delay({ status: 409, body: { message: "Email already registered" } });

    const user = { id: nextId++, name, email, password };
    users.push(user);

    return delay({ status: 201, body: { id: user.id, name: user.name, email: user.email } });
  },

  async login({ email, password }: any) {
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) return delay({ status: 401, body: { message: "Invalid credentials" } });

    const token = createToken(user);
    return delay({
      status: 200,
      body: { token, user: { id: user.id, name: user.name, email: user.email } },
    });
  },

  async me(token: string | null) {
    if (!token) return delay({ status: 401, body: { message: "No token" } });

    try {
      const [id] = atob(token).split(":");
      const user = users.find((u) => u.id === Number(id));

      if (!user) return delay({ status: 401, body: { message: "Invalid token" } });

      return delay({
        status: 200,
        body: { id: user.id, name: user.name, email: user.email },
      });
    } catch {
      return delay({ status: 401, body: { message: "Bad token" } });
    }
  },
};
