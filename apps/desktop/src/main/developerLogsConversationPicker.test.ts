import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildDeveloperLogsConversationPickerHtml,
  escapeDeveloperLogsPickerHtml,
  sanitizeDeveloperLogsConversationSelection,
  type DeveloperLogsConversationChoice
} from "./developerLogsConversationPicker.ts";
import { createTranslator } from "../shared/i18n/index.ts";

const pickerSource = readFileSync(
  resolve(
    dirname(fileURLToPath(import.meta.url)),
    "developerLogsConversationPicker.ts"
  ),
  "utf8"
);

const choices: DeveloperLogsConversationChoice[] = [
  {
    agentSessionID: "session-1",
    provider: "claude-code",
    updatedAtUnixMS: Date.parse("2026-07-20T10:00:00.000Z"),
    workspaceID: "workspace-1"
  },
  {
    agentSessionID: "session-2",
    provider: "codex",
    updatedAtUnixMS: Date.parse("2026-07-20T11:00:00.000Z"),
    workspaceID: "workspace-2"
  }
];

test("conversation picker escapes labels and keeps every row unchecked", () => {
  const html = buildDeveloperLogsConversationPickerHtml({
    choices: [
      {
        agentSessionID: 'session-"quoted"',
        provider: "<script>alert(1)</script>",
        updatedAtUnixMS: Date.parse("2026-07-20T10:00:00.000Z"),
        workspaceID: "workspace-&"
      }
    ],
    translator: createTranslator("en")
  });

  assert.equal(html.includes("<script>alert(1)</script>"), false);
  assert.equal(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), true);
  assert.equal(html.includes('value="session-&quot;quoted&quot;"'), true);
  assert.equal(html.includes(" checked"), false);
  assert.equal(
    escapeDeveloperLogsPickerHtml("a&b<c>'d"),
    "a&amp;b&lt;c&gt;&#39;d"
  );
});

test("conversation picker renders a checkbox per exportable conversation", () => {
  const html = buildDeveloperLogsConversationPickerHtml({
    choices,
    translator: createTranslator("zh-CN")
  });

  assert.equal(html.match(/<input type="checkbox" name="session"/g)?.length, 2);
  assert.equal(html.includes('value="session-1"'), true);
  assert.equal(html.includes('value="session-2"'), true);
  assert.equal(html.includes("选择要包含的对话"), true);
  assert.equal(html.includes("disabled"), true);
});

test("conversation picker selection sanitizer keeps only known unique ids", () => {
  assert.deepEqual(
    sanitizeDeveloperLogsConversationSelection(
      ["session-2", " session-1 ", "session-2", "unknown", 7],
      choices
    ),
    ["session-2", "session-1"]
  );
  assert.equal(sanitizeDeveloperLogsConversationSelection(null, choices), null);
  assert.equal(
    sanitizeDeveloperLogsConversationSelection("session-1", choices),
    null
  );
});

test("conversation picker window denies navigation and popups", () => {
  assert.match(
    pickerSource,
    /setWindowOpenHandler\(\(\) => \(\{ action: "deny" \}\)\)/
  );
  assert.match(pickerSource, /on\("will-navigate", \(event\) => \{/);
  assert.match(pickerSource, /event\.preventDefault\(\)/);
  assert.match(pickerSource, /contextIsolation: true/);
  assert.match(pickerSource, /nodeIntegration: false/);
  assert.match(pickerSource, /sandbox: true/);
});
