"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { messages as seedMessages, profiles as seedProfiles, projects as seedProjects, requests as seedRequests, type Message, type Profile, type Project, type Request } from "./mockData";

type AppStateValue = { currentProfileId: string; setCurrentProfileId: (profileId: string) => void; projects: Project[]; profiles: Profile[]; requests: Request[]; messages: Message[]; addProject: (project: Project) => void; addRequest: (request: Request) => void; updateProfile: (profile: Profile) => void; resolveRequest: (requestId: string, decision: "accepted" | "declined") => void; sendMessage: (message: Message) => void };
const AppState = createContext<AppStateValue | undefined>(undefined);
/** Single in-memory data source for the product. Replace seed arrays with API loading later without changing consumers. */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [currentProfileId, setCurrentProfileId] = useState("p1"); const [projects, setProjects] = useState(seedProjects); const [profiles, setProfiles] = useState(seedProfiles); const [requests, setRequests] = useState<Request[]>(seedRequests); const [messages, setMessages] = useState<Message[]>(seedMessages);
  const resolveRequest = (requestId: string, decision: "accepted" | "declined") => { const request = requests.find(item => item.id === requestId); if (!request) return; setRequests(items => items.map(item => item.id === requestId ? { ...item, status: decision } : item)); if (decision === "accepted") { setProjects(items => items.map(project => project.id === request.projectId && !project.memberIds.includes(request.profileId) ? { ...project, memberIds: [...project.memberIds, request.profileId], members: project.members + 1, needed: Math.max(0, project.needed - 1) } : project)); setProfiles(items => items.map(profile => profile.id === request.profileId ? { ...profile, availability: "Collaborating" } : profile)); } };
  return <AppState.Provider value={{ currentProfileId, setCurrentProfileId, projects, profiles, requests, messages, addProject: p => setProjects(x => [p, ...x]), addRequest: r => setRequests(x => [...x, r]), updateProfile: profile => setProfiles(items => items.map(item => item.id === profile.id ? profile : item)), resolveRequest, sendMessage: m => setMessages(x => [...x, m]) }}>{children}</AppState.Provider>;
}
export function useAppState() { const value = useContext(AppState); if (!value) throw new Error("useAppState must be used inside AppStateProvider"); return value; }
