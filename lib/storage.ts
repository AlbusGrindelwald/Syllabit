import { UserProfile, Post, DEFAULT_USER, DEFAULT_BRAND_KIT } from "./types";

const KEYS = {
  USER: "syllabit_user",
  POSTS: "syllabit_posts",
  SESSION_SLIDES: "syllabit_session_slides",
  SESSION_FORMAT: "syllabit_session_format",
  SESSION_NOTE: "syllabit_session_note",
};

export function getUser(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_USER;
  try {
    const raw = localStorage.getItem(KEYS.USER);
    return raw ? { ...DEFAULT_USER, ...JSON.parse(raw) } : DEFAULT_USER;
  } catch {
    return DEFAULT_USER;
  }
}

export function saveUser(user: Partial<UserProfile>): void {
  if (typeof window === "undefined") return;
  const current = getUser();
  localStorage.setItem(KEYS.USER, JSON.stringify({ ...current, ...user }));
}

export function getPosts(): Post[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.POSTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePost(post: Post): void {
  if (typeof window === "undefined") return;
  const posts = getPosts();
  const existing = posts.findIndex((p) => p.id === post.id);
  if (existing >= 0) {
    posts[existing] = post;
  } else {
    posts.unshift(post);
  }
  localStorage.setItem(KEYS.POSTS, JSON.stringify(posts.slice(0, 20)));
}

export function getSessionSlides() {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(KEYS.SESSION_SLIDES);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSessionSlides(slides: unknown): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEYS.SESSION_SLIDES, JSON.stringify(slides));
}

export function getSessionFormat(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(KEYS.SESSION_FORMAT);
}

export function setSessionFormat(format: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEYS.SESSION_FORMAT, format);
}

export function getSessionNote(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(KEYS.SESSION_NOTE);
}

export function setSessionNote(note: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEYS.SESSION_NOTE, note);
}

export function incrementConversions(): number {
  const user = getUser();
  const updated = user.conversionsUsed + 1;
  saveUser({ conversionsUsed: updated });
  return updated;
}

export function resetConversions(): void {
  saveUser({ conversionsUsed: 0 });
}

export function isOverLimit(): boolean {
  const user = getUser();
  return user.plan === "free" && user.conversionsUsed >= user.conversionsLimit;
}
