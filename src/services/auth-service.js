import { createLocalStore } from "@/lib/local-store";

// Local demo auth: accounts live in this browser only (no backend yet).
// Passwords are salted and hashed so they are never stored in plain text.
const SESSION_DAYS = 7;

const usersStore = createLocalStore("mend-users", (raw) => (raw ? JSON.parse(raw) : []));

export const sessionStore = createLocalStore("mend-auth-user", (raw) => {
  if (!raw) return { status: "anonymous", user: null };
  const session = JSON.parse(raw);
  if (!session?.id) return { status: "anonymous", user: null };
  if (session.expiresAt && session.expiresAt < Date.now()) {
    return { status: "expired", user: null };
  }
  return { status: "authenticated", user: session };
});

const bytesToHex = (buffer) =>
  Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return bytesToHex(await crypto.subtle.digest("SHA-256", data));
}

const normalizeEmail = (email) => email.trim().toLowerCase();

function toSession(account) {
  const profile = { ...account };
  delete profile.passwordHash;
  delete profile.salt;
  return { ...profile, expiresAt: Date.now() + SESSION_DAYS * 86_400_000 };
}

export const authService = {
  async signUp({ name, email, password }) {
    const users = usersStore.readRaw() ?? [];
    const key = normalizeEmail(email);
    if (users.some((u) => u.email === key)) {
      throw Object.assign(new Error("EMAIL_TAKEN"), { code: "EMAIL_TAKEN" });
    }
    const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(12)));
    const account = {
      id: `user-${crypto.randomUUID()}`,
      name: name.trim(),
      email: key,
      salt,
      passwordHash: await hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    };
    usersStore.write([...users, account]);
    sessionStore.write(toSession(account));
  },

  async signIn({ email, password }) {
    const users = usersStore.readRaw() ?? [];
    const account = users.find((u) => u.email === normalizeEmail(email));
    const hash = account ? await hashPassword(password, account.salt) : null;
    if (!account || hash !== account.passwordHash) {
      throw Object.assign(new Error("INVALID_CREDENTIALS"), { code: "INVALID_CREDENTIALS" });
    }
    sessionStore.write(toSession(account));
  },

  signOut() {
    sessionStore.write(null);
  },

  updateProfile(changes) {
    const session = sessionStore.readRaw();
    if (!session) throw Object.assign(new Error("NO_SESSION"), { code: "NO_SESSION" });
    const next = { ...session, ...changes, id: session.id, email: session.email, expiresAt: session.expiresAt };
    const users = usersStore.readRaw() ?? [];
    usersStore.write(
      users.map((u) => (u.id === session.id ? { ...u, ...changes, id: u.id, email: u.email } : u)),
    );
    sessionStore.write(next);
    return next;
  },
};
