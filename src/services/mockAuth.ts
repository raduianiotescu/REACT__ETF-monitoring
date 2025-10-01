export type User = {
  id: string;
  username: string;
  token: string;
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const MockAuth = {
  async login(username: string, _password: string): Promise<User> {
    await delay(800);
    return {
      id: String(Date.now()),
      username,
      token: 'mock-token-' + Math.random().toString(36).slice(2),
    };
  },

  async register(username: string, _password: string): Promise<User> {
    await delay(1000);
    return {
      id: String(Date.now()),
      username,
      token: 'mock-token-' + Math.random().toString(36).slice(2),
    };
  },
};
