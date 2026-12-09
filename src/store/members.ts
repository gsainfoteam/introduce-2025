import { ObjectLocale } from "src/types/locale";

import data from "./data.json";

export enum Role {
  Frontend,
  Backend,
  App,
  Designer,
  Manager,
  DevOps,
  Education,
}

export type MemberStatus = "ACTIVE" | "GRADUATED" | "INACTIVE";

export interface IntendedProjects {
  projectId: number;
  role: Role[];
}

export interface Member {
  id: number;
  name: ObjectLocale;
  githubID: string;
  roles: Role[];
  introduction: ObjectLocale;
  profileImage: string;
  intendedProjects: IntendedProjects[];
  year: number;
  status: MemberStatus;
}

// data.json은 Notion 동기화로 덮어써지므로, 정리는 로드 시점에 한다.
const normalizeLocale = (v: ObjectLocale): ObjectLocale => ({
  en: v.en.trim(),
  ko: v.ko.trim(),
});

// "a / b"처럼 여러 ID가 적힌 경우 첫 번째만 사용한다.
const normalizeGithubID = (id: string) => id.split("/")[0].trim();

export const members: Member[] = data.map((v) => ({
  ...v,
  name: normalizeLocale(v.name),
  introduction: normalizeLocale(v.introduction),
  githubID: normalizeGithubID(v.githubID),
  status: ((v as { status?: MemberStatus }).status ?? "ACTIVE") as MemberStatus,
  profileImage: v.profileImage ? `/profiles/${v.profileImage}` : "/favicon.svg",
  roles: v.roles
    .map((r) => Role[r as keyof typeof Role])
    .filter((v) => v !== undefined),
  intendedProjects: v.intendedProjects.map((id) => ({
    projectId: id,
    role: [],
  })),
}));
