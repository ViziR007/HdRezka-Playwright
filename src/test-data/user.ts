import { randomUUID } from 'node:crypto';

export interface User {
  email: string;
  password: string;
}

/** example.com is reserved for examples, so the address never belongs to a real person. */
export function createUser(): User {
  return {
    email: `autotest-${randomUUID()}@example.com`,
    password: `Aa1!${randomUUID()}`,
  };
}
