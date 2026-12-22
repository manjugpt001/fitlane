import type { Lead, Member } from "../types";

const LEADS_KEY = "fitlane.leads";
const MEMBERS_KEY = "fitlane.members";

const read = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const getLeads = () => read<Lead[]>(LEADS_KEY, []);
export const getMembers = () => read<Member[]>(MEMBERS_KEY, []);

export const saveLeads = (leads: Lead[]) => {
  window.localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
};

export const saveMembers = (members: Member[]) => {
  window.localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
};
