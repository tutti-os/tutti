import assert from "node:assert/strict";
import { mkdir, readFile, stat, utimes, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { inflateRawSync } from "node:zlib";
import { createDeveloperLogsService } from "./developerLogs.ts";
import {
  loadDeveloperLogsAgentSessionAttachments,
  type DeveloperLogsAgentSessionRecord
} from "./developerLogsAgentSessions.ts";
import { sanitizeDeveloperLogsTransportSnapshot } from "./developerLogsRuntimeContext.ts";
import { workspaceAppScopeSegment } from "./host/workspaceAppFolderPaths.ts";

test("developer logs runtime context allowlists transport diagnostics", () => {
  const snapshot = sanitizeDeveloperLogsTransportSnapshot({
    accessToken: "must-not-export",
    boundAddr: "127.0.0.1:4545",
    listenerInfoPath: "/tmp/tuttid.listener.json",
    pidPath: "/tmp/tuttid.pid",
    requestedAddr: "127.0.0.1:0",
    unknownField: "must-not-export-either"
  });

  assert.deepEqual(snapshot, {
    boundAddr: "127.0.0.1:4545",
    listenerInfoPath: "/tmp/tuttid.listener.json",
    pidPath: "/tmp/tuttid.pid",
    requestedAddr: "127.0.0.1:0"
  });
  assert.equal(JSON.stringify(snapshot).includes("must-not-export"), false);
});

test("developer logs service summarizes managed desktop and daemon logs", async () => {
  const root = join(tmpdir(), `tutti-developer-logs-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  await mkdir(logsDir, { recursive: true });

  await writeFile(join(logsDir, "tuttid.log"), "daemon-1234");
  await writeFile(join(logsDir, "tutti-desktop.log"), "desktop-12");
  await writeFile(join(logsDir, "tuttid.2026-05-23.log"), "rotated");
  await writeFile(join(logsDir, "other.log"), "ignored");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    preferredSystemLanguages: ["en-US"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const state = await service.getLogsState();

  assert.equal(state.desktopVersion, "1.2.3");
  assert.equal(state.totalFiles, 3);
  assert.equal(
    state.totalSizeBytes,
    "daemon-1234".length + "desktop-12".length + "rotated".length
  );
  assert.deepEqual(
    state.files.map((file) => [file.kind, file.exists, file.sizeBytes]),
    [
      ["daemon", true, "daemon-1234".length],
      ["desktop", true, "desktop-12".length]
    ]
  );
});

test("developer logs service truncates active logs, removes rotated logs, and clears app and factory logs", async () => {
  const root = join(tmpdir(), `tutti-developer-clear-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  await mkdir(logsDir, { recursive: true });

  const daemonPath = join(logsDir, "tuttid.log");
  const desktopPath = join(logsDir, "tutti-desktop.log");
  const rotatedPath = join(logsDir, "tutti-desktop.2026-05-23.log");
  const appID = "app.alpha";
  const workspaceID = "workspace-1";
  const appLogPath = join(
    root,
    "apps",
    "installations",
    appID,
    workspaceAppScopeSegment(workspaceID, appID),
    "logs",
    "runtime.log"
  );
  const factoryLogPath = join(
    root,
    "apps",
    "factory",
    "jobs",
    "job-1",
    "logs",
    "factory.log"
  );
  await mkdir(dirname(appLogPath), { recursive: true });
  await mkdir(dirname(factoryLogPath), { recursive: true });
  await writeFile(daemonPath, "daemon-live");
  await writeFile(desktopPath, "desktop-live");
  await writeFile(rotatedPath, "rotated-history");
  await writeFile(appLogPath, "app-runtime");
  await writeFile(factoryLogPath, "factory-runtime");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: desktopPath,
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: daemonPath,
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    preferredSystemLanguages: ["en-US"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const result = await service.clearLogs();
  const after = await service.getLogsState();

  assert.equal(result.clearedFiles, 5);
  assert.equal(after.totalFiles, 2);
  assert.equal(after.totalSizeBytes, 0);
  assert.deepEqual(
    after.files.map((file) => file.sizeBytes),
    [0, 0]
  );
});

test("developer logs service exports managed logs into a zip archive", async () => {
  const root = join(tmpdir(), `tutti-developer-export-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });

  await writeFile(join(logsDir, "tuttid.log"), "daemon-export");
  await writeFile(join(logsDir, "tutti-desktop.log"), "desktop-export");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000),
    preferredSystemLanguages: ["en-US", "zh-CN"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const result = await service.exportLogs();

  assert.equal(result.canceled, false);
  assert.equal(result.fileCount, 2);
  assert.ok(result.filePath);
  const zipBytes = await readFile(result.filePath);
  assert.ok(zipBytes.byteLength > 0);
  assert.equal(result.filePath.endsWith(".zip"), true);
  const zipText = zipBytes.toString("utf8");
  assert.equal(zipText.includes("runtime-context.json"), true);
  assert.equal(zipText.includes("export-summary.json"), true);
  assert.equal(zipText.includes("manifest.json"), false);
});

test("developer logs service exports only log content from the last ten minutes without reading sessions", async () => {
  const root = join(tmpdir(), `tutti-developer-recent-export-${Date.now()}`);
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const runtimeLogPath = join(
    root,
    "apps",
    "installations",
    "app.alpha",
    workspaceAppScopeSegment("workspace-1", "app.alpha"),
    "logs",
    "runtime.log"
  );
  const oldRotatedLogPath = join(logsDir, "tuttid.2026-07-20.log");
  await mkdir(dirname(runtimeLogPath), { recursive: true });
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });

  await writeFile(
    join(logsDir, "tuttid.log"),
    [
      "time=2026-07-20T11:49:59.999Z level=info msg=old",
      "time=2026-07-20T11:50:00.000Z level=info msg=boundary",
      "time=2026-07-20T11:58:00.000Z level=error msg=recent",
      "time=2026-07-20T12:00:00.001Z level=info msg=future"
    ].join("\n") + "\n"
  );
  await writeFile(
    runtimeLogPath,
    "recent app output referencing 2020-01-01T00:00:00Z snapshot\n"
  );
  await writeFile(oldRotatedLogPath, "old unstructured daemon output\n");
  await utimes(
    runtimeLogPath,
    new Date("2026-07-20T11:58:00.000Z"),
    new Date("2026-07-20T11:58:00.000Z")
  );
  await utimes(
    oldRotatedLogPath,
    new Date("2026-07-20T11:40:00.000Z"),
    new Date("2026-07-20T11:40:00.000Z")
  );

  let agentSessionsRequested = false;
  const service = createDeveloperLogsService({
    agentSessionsProvider: async () => {
      agentSessionsRequested = true;
      return [];
    },
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date("2026-07-20T12:00:00.000Z")
  });

  const result = await service.exportLogs({
    includeAgentSessions: false,
    scope: "recent-10-minutes"
  });

  assert.equal(agentSessionsRequested, false);
  assert.equal(result.fileCount, 2);
  assert.ok(result.filePath);
  assert.match(result.filePath, /tutti-logs-last-10-minutes-/);
  const entries = readZipEntries(await readFile(result.filePath));
  const daemonLog = entries.get("logs/tuttid.log")?.toString("utf8");
  assert.equal(
    daemonLog,
    [
      "time=2026-07-20T11:50:00.000Z level=info msg=boundary",
      "time=2026-07-20T11:58:00.000Z level=error msg=recent"
    ].join("\n") + "\n"
  );
  assert.equal(
    entries
      .get(
        `app-logs/app.alpha/${workspaceAppScopeSegment("workspace-1", "app.alpha")}/runtime.log`
      )
      ?.toString("utf8"),
    "recent app output referencing 2020-01-01T00:00:00Z snapshot\n"
  );
  assert.equal(entries.has("logs/tuttid.2026-07-20.log"), false);
  assert.equal(
    entries.has(
      "agent-sessions/codex/workspace-1/old-agent-session/session.json"
    ),
    false
  );
  const exportSummary = JSON.parse(
    entries.get("export-summary.json")?.toString("utf8") ?? "{}"
  ) as Record<string, unknown>;
  assert.equal(exportSummary.scope, "recent-10-minutes");
  assert.equal(exportSummary.includeAgentSessions, false);
  assert.equal(exportSummary.windowStart, "2026-07-20T11:50:00.000Z");
});

test("developer logs service exports three days of logs with matching session records", async () => {
  const root = join(tmpdir(), `tutti-developer-three-day-export-${Date.now()}`);
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await writeFile(
    join(logsDir, "tuttid.log"),
    [
      "time=2026-07-17T11:59:59.999Z level=info msg=old",
      "time=2026-07-17T12:00:00.000Z level=info msg=boundary",
      "time=2026-07-20T11:59:00.000Z level=info msg=recent"
    ].join("\n") + "\n"
  );

  const createSession = (
    agentSessionID: string,
    updatedAt: string
  ): DeveloperLogsAgentSessionRecord => ({
    agentSessionID,
    hasMoreMessages: false,
    latestMessageVersion: 1,
    messages: [],
    provider: "codex",
    providerSessionID: `provider-${agentSessionID}`,
    session: {
      id: agentSessionID,
      provider: "codex",
      providerSessionId: `provider-${agentSessionID}`,
      createdAt: updatedAt,
      updatedAt
    },
    updatedAtUnixMS: Date.parse(updatedAt),
    workspaceID: "workspace-1"
  });
  const service = createDeveloperLogsService({
    agentSessionsProvider: async () => [
      createSession("recent-session", "2026-07-19T12:00:00.000Z"),
      createSession("old-session", "2026-07-17T11:59:59.999Z")
    ],
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date("2026-07-20T12:00:00.000Z")
  });

  const result = await service.exportLogs({
    agentSessionIds: ["recent-session"],
    includeAgentSessions: true,
    problemType: "conversation-issue",
    scope: "recent-3-days"
  });

  assert.equal(result.fileCount, 4);
  assert.ok(result.filePath);
  assert.match(result.filePath, /tutti-logs-last-3-days-with-sessions-/);
  const entries = readZipEntries(await readFile(result.filePath));
  assert.equal(
    entries.get("logs/tuttid.log")?.toString("utf8"),
    [
      "time=2026-07-17T12:00:00.000Z level=info msg=boundary",
      "time=2026-07-20T11:59:00.000Z level=info msg=recent"
    ].join("\n") + "\n"
  );
  assert.equal(
    entries.has("agent-sessions/codex/workspace-1/recent-session/session.json"),
    true
  );
  assert.equal(
    entries.has("agent-sessions/codex/workspace-1/old-session/session.json"),
    false
  );
  const exportSummary = JSON.parse(
    entries.get("export-summary.json")?.toString("utf8") ?? "{}"
  ) as Record<string, unknown>;
  assert.equal(exportSummary.scope, "recent-3-days");
  assert.equal(exportSummary.includeAgentSessions, true);
  assert.equal(exportSummary.problemType, "conversation-issue");
  assert.equal(exportSummary.redaction, "secrets-v1");
  assert.equal(exportSummary.windowStart, "2026-07-17T12:00:00.000Z");
});

test("developer logs service exports provider session records from tuttid snapshots", async () => {
  const root = join(tmpdir(), `tutti-developer-agent-export-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });

  const workspaceID = "workspace-1";

  const service = createDeveloperLogsService({
    agentSessionsProvider: async () => [
      {
        agentSessionID: "agent-codex",
        hasMoreMessages: false,
        latestMessageVersion: 7,
        messages: [
          {
            agentSessionId: "agent-codex",
            id: 1,
            kind: "text",
            messageId: "codex-message",
            role: "assistant",
            version: 7
          }
        ],
        provider: "codex",
        providerSessionID: "provider-codex",
        session: {
          id: "agent-codex",
          provider: "codex",
          providerSessionId: "provider-codex",
          createdAt: "2026-06-10T00:00:00Z",
          updatedAt: "2026-06-10T00:00:20Z"
        },
        updatedAtUnixMS: 20,
        workspaceID
      },
      {
        agentSessionID: "agent-claude",
        hasMoreMessages: false,
        latestMessageVersion: 3,
        messages: [
          {
            agentSessionId: "agent-claude",
            id: 2,
            kind: "text",
            messageId: "claude-message",
            role: "assistant",
            version: 3
          }
        ],
        provider: "claude-code",
        providerSessionID: "provider-claude",
        session: {
          id: "agent-claude",
          provider: "claude-code",
          providerSessionId: "provider-claude",
          createdAt: "2026-06-10T00:00:00Z",
          updatedAt: "2026-06-10T00:00:10Z"
        },
        updatedAtUnixMS: 10,
        workspaceID
      },
      {
        agentSessionID: "agent-tutti",
        attachments: [
          {
            attachmentID: "attachment-screen",
            dataBase64: Buffer.from("original-image-bytes").toString("base64"),
            mimeType: "image/png",
            name: "screen.png"
          }
        ],
        hasMoreMessages: false,
        latestMessageVersion: 9,
        messages: [
          {
            agentSessionId: "agent-tutti",
            id: 3,
            kind: "text",
            messageId: "tutti-message",
            payload: {
              content: [
                {
                  attachmentId: "attachment-screen",
                  mimeType: "image/png",
                  name: "screen.png",
                  type: "image"
                }
              ]
            },
            role: "user",
            version: 9
          }
        ],
        provider: "tutti-agent",
        providerSessionID: "provider-tutti",
        session: {
          id: "agent-tutti",
          provider: "tutti-agent",
          providerSessionId: "provider-tutti",
          createdAt: "2026-06-10T00:00:00Z",
          updatedAt: "2026-06-10T00:00:25Z"
        },
        updatedAtUnixMS: 25,
        workspaceID
      }
    ],
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(30)
  });

  const result = await service.exportLogs({
    agentSessionIds: ["agent-codex", "agent-claude", "agent-tutti"],
    includeAgentSessions: true,
    problemType: "conversation-issue",
    scope: "recent-3-days"
  });

  assert.equal(result.fileCount, 10);
  assert.ok(result.filePath);
  const zip = await readFile(result.filePath);
  const zipText = zip.toString("utf8");
  assert.equal(
    zipText.includes(
      "agent-sessions/codex/workspace-1/agent-codex/manifest.json"
    ),
    true
  );
  assert.equal(
    zipText.includes(
      "agent-sessions/codex/workspace-1/agent-codex/session.json"
    ),
    true
  );
  assert.equal(
    zipText.includes(
      "agent-sessions/codex/workspace-1/agent-codex/messages.jsonl"
    ),
    true
  );
  assert.equal(
    zipText.includes(
      "agent-sessions/claude-code/workspace-1/agent-claude/manifest.json"
    ),
    true
  );
  assert.equal(
    zipText.includes(
      "agent-sessions/tutti-agent/workspace-1/agent-tutti/manifest.json"
    ),
    true
  );
  const entries = readZipEntries(zip);
  assert.equal(
    entries
      .get(
        "agent-sessions/tutti-agent/workspace-1/agent-tutti/attachments/attachment-screen.png"
      )
      ?.toString("utf8"),
    "original-image-bytes"
  );
  const manifest = JSON.parse(
    entries
      .get("agent-sessions/tutti-agent/workspace-1/agent-tutti/manifest.json")
      ?.toString("utf8") ?? "{}"
  ) as {
    attachments?: unknown[];
    files?: { attachments?: string[] };
    unavailableAttachmentIds?: string[];
  };
  assert.deepEqual(manifest.attachments, [
    {
      attachmentId: "attachment-screen",
      file: "attachments/attachment-screen.png",
      mimeType: "image/png",
      name: "screen.png",
      sizeBytes: 20
    }
  ]);
  assert.deepEqual(manifest.files?.attachments, [
    "attachments/attachment-screen.png"
  ]);
  assert.deepEqual(manifest.unavailableAttachmentIds, []);
});

test("developer logs attachment loading deduplicates image references and records failures", async () => {
  const requestedAttachmentIDs: string[] = [];
  const result = await loadDeveloperLogsAgentSessionAttachments(
    [
      {
        payload: {
          content: [
            {
              attachmentId: "attachment-1",
              mimeType: "image/png",
              name: "screen.png",
              type: "image"
            },
            {
              attachmentId: "attachment-1",
              mimeType: "image/png",
              type: "image"
            },
            {
              attachmentId: "attachment-file",
              type: "file"
            },
            {
              attachmentId: "attachment-missing",
              mimeType: "image/webp",
              type: "image"
            }
          ]
        }
      }
    ],
    async (attachmentID) => {
      requestedAttachmentIDs.push(attachmentID);
      if (attachmentID === "attachment-missing") {
        throw new Error("attachment is unavailable");
      }
      return {
        attachmentId: attachmentID,
        data: Buffer.from("image").toString("base64"),
        mimeType: "image/png"
      };
    }
  );

  assert.deepEqual(requestedAttachmentIDs, [
    "attachment-1",
    "attachment-missing"
  ]);
  assert.deepEqual(result, {
    attachments: [
      {
        attachmentID: "attachment-1",
        dataBase64: "aW1hZ2U=",
        mimeType: "image/png",
        name: "screen.png"
      }
    ],
    unavailableAttachmentIDs: ["attachment-missing"]
  });
});

test("developer logs service exports only explicitly selected provider session records", async () => {
  const root = join(tmpdir(), `tutti-developer-agent-limit-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });

  const workspaceID = "workspace-1";
  const sessions: DeveloperLogsAgentSessionRecord[] = [];
  for (let index = 0; index < 11; index += 1) {
    const agentSessionID = `agent-${index}`;
    const providerSessionID = `provider-${index}`;
    sessions.push({
      agentSessionID,
      hasMoreMessages: false,
      latestMessageVersion: index,
      messages: [
        {
          agentSessionId: agentSessionID,
          id: index,
          kind: "text",
          messageId: `message-${index}`,
          role: "assistant",
          version: index
        }
      ],
      provider: "codex" as const,
      providerSessionID,
      session: {
        id: agentSessionID,
        provider: "codex",
        providerSessionId: providerSessionID,
        createdAt: "2026-06-10T00:00:00Z",
        updatedAt: `2026-06-10T00:00:${String(index).padStart(2, "0")}Z`
      },
      updatedAtUnixMS: index,
      workspaceID
    });
  }

  let requestedSessionIds: readonly string[] = [];
  const service = createDeveloperLogsService({
    agentSessionsProvider: async (agentSessionIds) => {
      requestedSessionIds = agentSessionIds;
      return sessions;
    },
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(10)
  });

  const result = await service.exportLogs({
    agentSessionIds: ["agent-1", "agent-10", "agent-missing"],
    includeAgentSessions: true,
    problemType: "conversation-issue",
    scope: "recent-3-days"
  });

  assert.deepEqual(requestedSessionIds, [
    "agent-1",
    "agent-10",
    "agent-missing"
  ]);
  assert.equal(result.fileCount, 6);
  assert.ok(result.filePath);
  const zipText = (await readFile(result.filePath)).toString("utf8");
  assert.equal(
    zipText.includes("agent-sessions/codex/workspace-1/agent-0/manifest.json"),
    false
  );
  assert.equal(
    zipText.includes("agent-sessions/codex/workspace-1/agent-1/manifest.json"),
    true
  );
  assert.equal(
    zipText.includes("agent-sessions/codex/workspace-1/agent-10/manifest.json"),
    true
  );
  assert.equal(
    zipText.includes("agent-sessions/codex/workspace-1/agent-2/manifest.json"),
    false
  );
});

test("developer logs service flushes active desktop logs before export", async () => {
  const root = join(tmpdir(), `tutti-developer-export-flush-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const desktopLogPath = join(logsDir, "tutti-desktop.log");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await writeFile(join(logsDir, "tuttid.log"), "daemon-export");
  await writeFile(desktopLogPath, "");

  let flushed = false;
  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath,
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    flushLogs: async () => {
      flushed = true;
      await writeFile(desktopLogPath, "desktop-after-flush");
    },
    getDownloadsPath: () => downloadsDir
  });

  const result = await service.exportLogs();

  assert.equal(flushed, true);
  assert.equal(result.canceled, false);
  assert.ok(result.filePath);
  assert.equal(await readFile(desktopLogPath, "utf8"), "desktop-after-flush");
});

test("developer logs service exports workspace app log files", async () => {
  const root = join(tmpdir(), `tutti-developer-app-export-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const appScope = workspaceAppScopeSegment("workspace-1", "app.alpha");
  const appLogsDir = join(
    root,
    "apps",
    "installations",
    "app.alpha",
    appScope,
    "logs"
  );
  const nestedAppLogsDir = join(appLogsDir, "nested");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await mkdir(nestedAppLogsDir, { recursive: true });

  await writeFile(join(appLogsDir, "runtime.log"), "app-runtime");
  await writeFile(join(nestedAppLogsDir, "custom.LOG"), "app-custom");
  await writeFile(join(appLogsDir, "events.jsonl"), "app-events");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000),
    preferredSystemLanguages: ["en-US", "zh-CN"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const result = await service.exportLogs();

  assert.equal(result.canceled, false);
  assert.equal(result.fileCount, 3);
  assert.ok(result.filePath);
  const zipText = (await readFile(result.filePath)).toString("utf8");
  assert.equal(
    zipText.includes(`app-logs/app.alpha/${appScope}/runtime.log`),
    true
  );
  assert.equal(
    zipText.includes(`app-logs/app.alpha/${appScope}/nested/custom.LOG`),
    true
  );
  assert.equal(
    zipText.includes(`app-logs/app.alpha/${appScope}/events.jsonl`),
    true
  );
});

test("developer logs service exports app factory job log files", async () => {
  const root = join(tmpdir(), `tutti-developer-factory-export-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const factoryLogsDir = join(root, "apps", "factory", "jobs", "job-1", "logs");
  const nestedFactoryLogsDir = join(factoryLogsDir, "nested");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await mkdir(nestedFactoryLogsDir, { recursive: true });

  await writeFile(join(factoryLogsDir, "factory.log"), "factory-runtime");
  await writeFile(join(nestedFactoryLogsDir, "prepare.LOG"), "factory-prepare");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000),
    preferredSystemLanguages: ["en-US", "zh-CN"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const result = await service.exportLogs();

  assert.equal(result.canceled, false);
  assert.equal(result.fileCount, 2);
  assert.ok(result.filePath);
  const zipText = (await readFile(result.filePath)).toString("utf8");
  assert.equal(zipText.includes("app-factory-logs/job-1/factory.log"), true);
  assert.equal(
    zipText.includes("app-factory-logs/job-1/nested/prepare.LOG"),
    true
  );
});

test("developer logs service exports app center snapshot", async () => {
  const root = join(tmpdir(), `tutti-developer-app-center-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });

  const service = createDeveloperLogsService({
    appCenterSnapshotProvider: async () => ({
      workspaces: [
        {
          appFactoryJobsResponse: {
            jobs: [
              {
                appId: "app_answer_book",
                displayName: "答案之书",
                failureReason: null,
                jobId: "job-answer",
                publishedVersion: "0.1.0",
                status: "published",
                updatedAtUnixMs: 123
              }
            ],
            workspaceId: "workspace-1"
          },
          appsResponse: {
            apps: [
              {
                appId: "app_answer_book",
                enabled: true,
                installed: true,
                source: "generated",
                version: "0.1.0"
              }
            ],
            workspaceId: "workspace-1"
          },
          workspaceId: "workspace-1"
        }
      ]
    }),
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    preferredSystemLanguages: ["en-US", "zh-CN"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const result = await service.exportLogs();

  assert.equal(result.canceled, false);
  assert.ok(result.filePath);
  const zipText = (await readFile(result.filePath)).toString("utf8");
  assert.equal(zipText.includes("app-center-snapshot.json"), true);
});

test("developer logs service keeps the default export free of agent sessions", async () => {
  const root = join(tmpdir(), `tutti-developer-safe-default-${Date.now()}`);
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await writeFile(join(logsDir, "tuttid.log"), "daemon-safe-default");

  let sessionsRequested = false;
  const service = createDeveloperLogsService({
    agentSessionsProvider: async () => {
      sessionsRequested = true;
      return [
        {
          agentSessionID: "agent-default",
          hasMoreMessages: false,
          latestMessageVersion: 1,
          messages: [
            {
              id: 1,
              kind: "text",
              messageId: "message-default",
              role: "assistant",
              version: 1
            }
          ],
          provider: "codex",
          providerSessionID: "provider-default",
          session: { id: "agent-default" },
          updatedAtUnixMS: Date.now(),
          workspaceID: "workspace-1"
        }
      ];
    },
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000)
  });

  const result = await service.exportLogs();

  assert.equal(sessionsRequested, false);
  assert.ok(result.filePath);
  const entries = readZipEntries(await readFile(result.filePath));
  assert.equal(
    [...entries.keys()].some((name) => name.startsWith("agent-sessions/")),
    false
  );
  const summary = JSON.parse(
    entries.get("export-summary.json")?.toString("utf8") ?? "{}"
  ) as Record<string, unknown>;
  assert.equal(summary.includeAgentSessions, false);
  assert.equal(summary.agentSessionFileCount, 0);
  assert.equal(summary.redaction, "secrets-v1");
});

test("developer logs service redacts credentials from logs, runtime context, and session output", async () => {
  const root = join(tmpdir(), `tutti-developer-redact-${Date.now()}`);
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  const apiKey = "sk-ant-api03-A1b2C3d4E5f6G7h8I9j0K1l2";
  const githubToken = "ghp_0123456789abcdefghijABCDEFGHIJ012345";
  const bearerToken = "bearer-token-value-1234567890";
  await writeFile(
    join(logsDir, "tuttid.log"),
    [
      `time=${new Date().toISOString()} level=info msg=start`,
      `time=${new Date().toISOString()} level=debug msg="upstream" ANTHROPIC_AUTH_TOKEN=${apiKey}`,
      `time=${new Date().toISOString()} level=debug msg="gh ${githubToken}"`,
      `time=${new Date().toISOString()} level=debug API_KEY=plain-key-123456`,
      `time=${new Date().toISOString()} level=debug msg="https://relay.example/v1?token=query-secret-123"`
    ].join("\n") + "\n"
  );
  const previousSessionId = process.env.TUTTI_SESSION_ID;
  process.env.TUTTI_SESSION_ID = `session-${apiKey}`;
  try {
    const service = createDeveloperLogsService({
      agentSessionsProvider: async () => [
        {
          agentSessionID: "agent-secret",
          hasMoreMessages: false,
          latestMessageVersion: 2,
          messages: [
            {
              id: 1,
              kind: "tool_result",
              messageId: "tool-1",
              payload: {
                apiKey: "plain-secret-value",
                content: `ANTHROPIC_API_KEY=${apiKey}`,
                output: `Authorization: Bearer ${bearerToken}`
              },
              role: "user",
              version: 2
            }
          ],
          provider: "codex",
          providerSessionID: "provider-secret",
          session: {
            apiKey: "session-secret-value",
            id: "agent-secret"
          },
          updatedAtUnixMS: Date.now(),
          workspaceID: "workspace-1"
        }
      ],
      defaults: {
        state: {
          desktopLogPath: join(logsDir, "tutti-desktop.log"),
          logsDir,
          tuttidDBPath: "",
          tuttidListenerInfoPath: "",
          tuttidLogPath: join(logsDir, "tuttid.log"),
          tuttidPIDPath: "",
          rootDir: root,
          runDir: ""
        }
      },
      desktopVersion: "1.2.3",
      getDownloadsPath: () => downloadsDir,
      now: () => new Date(Date.now() + 60_000)
    });

    const result = await service.exportLogs({
      agentSessionIds: ["agent-secret"],
      includeAgentSessions: true,
      problemType: "conversation-issue",
      scope: "recent-3-days"
    });

    assert.ok(result.filePath);
    const entries = readZipEntries(await readFile(result.filePath));
    const daemonLog = entries.get("logs/tuttid.log")?.toString("utf8") ?? "";
    assert.equal(daemonLog.includes(apiKey), false);
    assert.equal(daemonLog.includes(githubToken), false);
    assert.equal(daemonLog.includes("plain-key-123456"), false);
    assert.equal(daemonLog.includes("query-secret-123"), false);
    assert.match(daemonLog, /\[REDACTED:api-key:[0-9a-f]{8}\]/);
    assert.match(daemonLog, /\[REDACTED:token:[0-9a-f]{8}\]/);
    assert.match(daemonLog, /\[REDACTED:secret:[0-9a-f]{8}\]/);
    assert.match(daemonLog, /\[REDACTED:(?:url-param|secret):[0-9a-f]{8}\]/);

    const runtimeContext =
      entries.get("runtime-context.json")?.toString("utf8") ?? "";
    assert.equal(runtimeContext.includes(apiKey), false);
    assert.match(runtimeContext, /\[REDACTED:api-key:[0-9a-f]{8}\]/);

    const messages =
      entries
        .get("agent-sessions/codex/workspace-1/agent-secret/messages.jsonl")
        ?.toString("utf8") ?? "";
    assert.equal(messages.includes("plain-secret-value"), false);
    assert.equal(messages.includes(apiKey), false);
    assert.equal(messages.includes(bearerToken), false);
    assert.match(messages, /\[REDACTED:secret:[0-9a-f]{8}\]/);
    assert.match(messages, /\[REDACTED:bearer:[0-9a-f]{8}\]/);

    const sessionFile =
      entries
        .get("agent-sessions/codex/workspace-1/agent-secret/session.json")
        ?.toString("utf8") ?? "";
    assert.equal(sessionFile.includes("session-secret-value"), false);
    assert.match(sessionFile, /\[REDACTED:secret:[0-9a-f]{8}\]/);
  } finally {
    if (previousSessionId === undefined) {
      delete process.env.TUTTI_SESSION_ID;
    } else {
      process.env.TUTTI_SESSION_ID = previousSessionId;
    }
  }
});

test("developer logs problem types control extended workspace and factory logs", async () => {
  const root = join(tmpdir(), `tutti-developer-problem-types-${Date.now()}`);
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const appScope = workspaceAppScopeSegment("workspace-1", "app.alpha");
  const appLogsDir = join(
    root,
    "apps",
    "installations",
    "app.alpha",
    appScope,
    "logs"
  );
  const factoryLogsDir = join(root, "apps", "factory", "jobs", "job-1", "logs");
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await mkdir(appLogsDir, { recursive: true });
  await mkdir(factoryLogsDir, { recursive: true });
  await writeFile(join(logsDir, "tuttid.log"), "daemon-problem-type");
  await writeFile(join(appLogsDir, "runtime.log"), "app-runtime");
  await writeFile(join(factoryLogsDir, "factory.log"), "factory-runtime");

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "tutti-desktop.log"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "tuttid.log"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000)
  });

  const basic = await service.exportLogs({
    includeAgentSessions: false,
    problemType: "basic-diagnostics",
    scope: "recent-3-days"
  });
  assert.ok(basic.filePath);
  const basicEntries = readZipEntries(await readFile(basic.filePath));
  assert.equal(basicEntries.has("logs/tuttid.log"), true);
  assert.equal(
    [...basicEntries.keys()].some((name) => name.startsWith("app-logs/")),
    false
  );
  assert.equal(
    [...basicEntries.keys()].some((name) =>
      name.startsWith("app-factory-logs/")
    ),
    false
  );
  const basicSummary = JSON.parse(
    basicEntries.get("export-summary.json")?.toString("utf8") ?? "{}"
  ) as Record<string, unknown>;
  assert.equal(basicSummary.problemType, "basic-diagnostics");

  const environment = await service.exportLogs({
    includeAgentSessions: false,
    problemType: "environment-issue",
    scope: "recent-3-days"
  });
  assert.ok(environment.filePath);
  const environmentEntries = readZipEntries(
    await readFile(environment.filePath)
  );
  assert.equal(environmentEntries.has("logs/tuttid.log"), true);
  assert.equal(
    environmentEntries.has(`app-logs/app.alpha/${appScope}/runtime.log`),
    true
  );
  assert.equal(
    environmentEntries.has("app-factory-logs/job-1/factory.log"),
    true
  );
  const environmentSummary = JSON.parse(
    environmentEntries.get("export-summary.json")?.toString("utf8") ?? "{}"
  ) as Record<string, unknown>;
  assert.equal(environmentSummary.problemType, "environment-issue");
});

function readZipEntries(archive: Buffer): Map<string, Buffer> {
  const endOfCentralDirectorySignature = 0x06054b50;
  const centralDirectoryEntrySignature = 0x02014b50;
  const localFileHeaderSignature = 0x04034b50;
  let endOfCentralDirectoryOffset = -1;
  for (let offset = archive.length - 22; offset >= 0; offset -= 1) {
    if (archive.readUInt32LE(offset) === endOfCentralDirectorySignature) {
      endOfCentralDirectoryOffset = offset;
      break;
    }
  }
  assert.notEqual(endOfCentralDirectoryOffset, -1);

  const entries = new Map<string, Buffer>();
  const entryCount = archive.readUInt16LE(endOfCentralDirectoryOffset + 10);
  let centralOffset = archive.readUInt32LE(endOfCentralDirectoryOffset + 16);

  for (let index = 0; index < entryCount; index += 1) {
    assert.equal(
      archive.readUInt32LE(centralOffset),
      centralDirectoryEntrySignature
    );
    const compressionMethod = archive.readUInt16LE(centralOffset + 10);
    const compressedSize = archive.readUInt32LE(centralOffset + 20);
    const fileNameLength = archive.readUInt16LE(centralOffset + 28);
    const extraFieldLength = archive.readUInt16LE(centralOffset + 30);
    const commentLength = archive.readUInt16LE(centralOffset + 32);
    const localHeaderOffset = archive.readUInt32LE(centralOffset + 42);
    const fileName = archive
      .subarray(centralOffset + 46, centralOffset + 46 + fileNameLength)
      .toString("utf8");

    assert.equal(
      archive.readUInt32LE(localHeaderOffset),
      localFileHeaderSignature
    );
    const localFileNameLength = archive.readUInt16LE(localHeaderOffset + 26);
    const localExtraFieldLength = archive.readUInt16LE(localHeaderOffset + 28);
    const contentOffset =
      localHeaderOffset + 30 + localFileNameLength + localExtraFieldLength;
    const compressedContent = archive.subarray(
      contentOffset,
      contentOffset + compressedSize
    );
    const content =
      compressionMethod === 0
        ? compressedContent
        : inflateRawSync(compressedContent);
    entries.set(fileName, content);

    centralOffset += 46 + fileNameLength + extraFieldLength + commentLength;
  }

  return entries;
}

test("developer logs service treats .LOG files as managed logs", async () => {
  const root = join(tmpdir(), `tutti-developer-uppercase-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  await mkdir(logsDir, { recursive: true });

  await writeFile(join(logsDir, "TUTTID.LOG"), "daemon-upper");
  await writeFile(
    join(logsDir, "tutti-desktop.2026-05-24.LOG"),
    "desktop-rotated-upper"
  );

  const service = createDeveloperLogsService({
    defaults: {
      state: {
        desktopLogPath: join(logsDir, "TUTTI-DESKTOP.LOG"),
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: join(logsDir, "TUTTID.LOG"),
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    preferredSystemLanguages: ["en-US"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const state = await service.getLogsState();

  assert.equal(state.totalFiles, 2);
  assert.equal(
    state.totalSizeBytes,
    "daemon-upper".length + "desktop-rotated-upper".length
  );
});

test("developer logs service does not clear generated diagnostics", async () => {
  const root = join(tmpdir(), `tutti-developer-clear-generated-${Date.now()}`);
  await mkdir(root, { recursive: true });
  const logsDir = join(root, "logs");
  const downloadsDir = join(root, "downloads");
  const appID = "app.alpha";
  const workspaceID = "workspace-1";
  const appLogPath = join(
    root,
    "apps",
    "installations",
    appID,
    workspaceAppScopeSegment(workspaceID, appID),
    "logs",
    "events.jsonl"
  );
  await mkdir(logsDir, { recursive: true });
  await mkdir(downloadsDir, { recursive: true });
  await mkdir(dirname(appLogPath), { recursive: true });

  const daemonPath = join(logsDir, "tuttid.log");
  const desktopPath = join(logsDir, "tutti-desktop.log");
  await writeFile(daemonPath, "daemon-live");
  await writeFile(desktopPath, "desktop-live");
  await writeFile(appLogPath, "app-events");

  const service = createDeveloperLogsService({
    agentSessionsProvider: async () => [
      {
        agentSessionID: "agent-codex",
        hasMoreMessages: false,
        latestMessageVersion: 1,
        messages: [
          {
            agentSessionId: "agent-codex",
            id: 1,
            kind: "text",
            messageId: "codex-message",
            role: "assistant",
            version: 1
          }
        ],
        provider: "codex",
        providerSessionID: "provider-codex",
        session: {
          id: "agent-codex",
          provider: "codex",
          providerSessionId: "provider-codex",
          createdAt: "2026-06-10T00:00:00Z",
          updatedAt: "2026-06-10T00:00:20Z"
        },
        updatedAtUnixMS: Date.now(),
        workspaceID
      }
    ],
    appCenterSnapshotProvider: async () => ({
      workspaces: [
        {
          appFactoryJobsResponse: { jobs: [], workspaceId: workspaceID },
          appsResponse: { apps: [], workspaceId: workspaceID },
          workspaceId: workspaceID
        }
      ]
    }),
    defaults: {
      state: {
        desktopLogPath: desktopPath,
        logsDir,
        tuttidDBPath: "",
        tuttidListenerInfoPath: "",
        tuttidLogPath: daemonPath,
        tuttidPIDPath: "",
        rootDir: root,
        runDir: ""
      }
    },
    desktopVersion: "1.2.3",
    getDownloadsPath: () => downloadsDir,
    now: () => new Date(Date.now() + 60_000),
    preferredSystemLanguages: ["en-US"],
    systemLocale: "en",
    transportSnapshot: { kind: "unix", socketPath: "/tmp/tutti.sock" }
  });

  const clearResult = await service.clearLogs();
  const exportResult = await service.exportLogs({
    agentSessionIds: ["agent-codex"],
    includeAgentSessions: true,
    problemType: "conversation-issue",
    scope: "recent-3-days"
  });

  assert.equal(clearResult.clearedFiles, 3);
  assert.equal(await readFile(daemonPath, "utf8"), "");
  assert.equal(await readFile(desktopPath, "utf8"), "");
  await assert.rejects(() => stat(appLogPath));

  assert.equal(exportResult.fileCount, 4);
  assert.ok(exportResult.filePath !== null);
  const zipText = await readFile(exportResult.filePath, "utf8");
  assert.equal(
    zipText.includes(
      "agent-sessions/codex/workspace-1/agent-codex/manifest.json"
    ),
    true
  );
  assert.equal(zipText.includes("app-center-snapshot.json"), true);
});
