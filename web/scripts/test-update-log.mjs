import assert from "node:assert/strict";
import test from "node:test";
import { announced, isVaultCommit } from "../../bot/src/lib/update-filter.ts";

const files = (modified, message = "docs: notes") => ({ id: "a", message, modified });

test("Obsidian backups are never announced, whatever they contain", () => {
  assert.equal(isVaultCommit({ id: "a", message: "vault backup: 2026-12-19 10:07:26" }), true);
  assert.equal(isVaultCommit(files(["web/app/page.tsx"], "Vault backup: 2026-12-19")), true);
});

test("commits that only touch the vault are internal", () => {
  assert.equal(isVaultCommit(files(["knowledge/Fortify Knowledge.md"])), true);
  assert.equal(isVaultCommit({ id: "a", message: "docs: tidy", added: ["knowledge/a.md"], removed: ["knowledge/b.md"] }), true);
});

test("product changes are still announced, including ones that update the vault too", () => {
  assert.equal(isVaultCommit(files(["web/app/page.tsx", "knowledge/a.md"], "feat: x")), false);
  assert.equal(isVaultCommit({ id: "a", message: "fix: restore vault backup button" }), false);
  assert.equal(isVaultCommit({ id: "a", message: "feat: no file list" }), false);
});

test("a mixed push keeps only the product commits", () => {
  const push = [{ id: "1", message: "vault backup: x" }, files(["web/a.ts"], "fix: y"), files(["knowledge/a.md"])];
  assert.deepEqual(announced(push).map(c => c.message), ["fix: y"]);
});
