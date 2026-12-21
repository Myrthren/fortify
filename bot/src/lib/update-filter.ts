/** The parts of a GitHub push commit that decide whether members should hear about it. */
export type PushedCommit = { id: string; message?: string; added?: string[]; removed?: string[]; modified?: string[] };

const VAULT = "knowledge/";
const VAULT_BACKUP = /^\s*vault backup\b/i;

/**
 * Obsidian commits the knowledge vault by itself, several times a day. Those notes are
 * internal, so neither its backups nor any commit that only touches the vault is an update.
 */
export function isVaultCommit(commit: PushedCommit): boolean {
  if (VAULT_BACKUP.test(commit.message ?? "")) return true;
  const files = [...(commit.added ?? []), ...(commit.removed ?? []), ...(commit.modified ?? [])];
  return files.length > 0 && files.every((file) => file.startsWith(VAULT));
}

export const announced = <T extends PushedCommit>(commits: T[]): T[] => commits.filter((commit) => !isVaultCommit(commit));
