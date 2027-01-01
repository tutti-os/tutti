import { app } from "electron";
import type { TuttidClient } from "@tutti-os/client-tuttid-ts";
import { resolveAgentGUIProviderCatalogIdentity } from "@tutti-os/agent-gui/provider-catalog";
import type {
  ExportDeveloperLogsInput,
  ExportDeveloperLogsResult
} from "../shared/contracts/ipc.ts";
import { createTranslator, type DesktopLocale } from "../shared/i18n/index.ts";
import {
  createDeveloperLogsService,
  type DeveloperLogsAppCenterSnapshot
} from "./developerLogs.ts";
import type { DeveloperLogsAgentSessionRecord } from "./developerLogsAgentSessions.ts";
import { loadDeveloperLogsAgentSessionAttachments } from "./developerLogsAgentSessions.ts";
import {
  pickDeveloperLogsConversations,
  type DeveloperLogsConversationChoice
} from "./developerLogsConversationPicker.ts";
import { getSystemDesktopLocale } from "./desktopLocale.ts";
import type { DesktopHostPreferencesState } from "./desktopHostPreferences.ts";
import { resolveDesktopDefaultsFromEnv } from "./defaults.ts";
import { normalizeDeveloperLogsExportInput } from "./developerLogsExportOptions.ts";
import { flushDesktopLogger, getDesktopLogger } from "./logging.ts";
import { resolveDesktopDaemonEndpoint } from "./transport/paths.ts";
import { exportDeveloperLogsToDefaultDownloadsPathAndNotify } from "./developerLogsExportDialog.ts";

export function createDesktopDeveloperLogsService(
  preferences: DesktopHostPreferencesState,
  tuttidClient?: Pick<
    TuttidClient,
    | "listWorkspaceAgentSessionMessages"
    | "listWorkspaceAgentSessions"
    | "readWorkspaceAgentSessionAttachment"
    | "listWorkspaceAppFactoryJobs"
    | "listWorkspaceApps"
    | "listWorkspaces"
  >
): ReturnType<typeof createDeveloperLogsService> {
  return createDeveloperLogsService({
    agentSessionsProvider: tuttidClient
      ? (agentSessionIds) =>
          listDeveloperLogsAgentSessions(tuttidClient, agentSessionIds)
      : undefined,
    appCenterSnapshotProvider: tuttidClient
      ? () => buildDeveloperLogsAppCenterSnapshot(tuttidClient)
      : undefined,
    defaults: resolveDesktopDefaultsFromEnv(),
    desktopVersion: app.getVersion(),
    flushLogs: flushDesktopLogger,
    getDownloadsPath: () => app.getPath("downloads"),
    persistedLocale: preferences.getLocale(),
    preferredSystemLanguages:
      typeof app.getPreferredSystemLanguages === "function"
        ? app.getPreferredSystemLanguages()
        : null,
    systemLocale: getSystemDesktopLocale(),
    transportSnapshot: resolveDesktopDaemonEndpoint()
  });
}

export async function exportDesktopDeveloperLogsAndNotify(
  preferences: DesktopHostPreferencesState,
  tuttidClient?: Pick<
    TuttidClient,
    | "listWorkspaceAgentSessionMessages"
    | "listWorkspaceAgentSessions"
    | "readWorkspaceAgentSessionAttachment"
    | "listWorkspaceAppFactoryJobs"
    | "listWorkspaceApps"
    | "listWorkspaces"
  >,
  exportInput: ExportDeveloperLogsInput = {
    includeAgentSessions: false,
    problemType: "basic-diagnostics",
    scope: "recent-3-days"
  }
): Promise<ExportDeveloperLogsResult> {
  const defaults = resolveDesktopDefaultsFromEnv();
  const normalizedInput = normalizeDeveloperLogsExportInput(exportInput);
  if (
    normalizedInput.problemType === "conversation-issue" &&
    normalizedInput.includeAgentSessions &&
    (normalizedInput.agentSessionIds ?? []).length === 0
  ) {
    const choices = tuttidClient
      ? await listDeveloperLogsExportableConversationChoices(tuttidClient)
      : [];
    if (choices.length === 0) {
      await showEmptyConversationPickerNotice(preferences.getLocale());
      return {
        canceled: true,
        fileCount: 0,
        filePath: null
      };
    }
    const selected = await pickDeveloperLogsConversations({
      choices,
      locale: preferences.getLocale(),
      parentWindow: await resolveConversationPickerParentWindow()
    });
    if (selected === null || selected.length === 0) {
      return {
        canceled: true,
        fileCount: 0,
        filePath: null
      };
    }
    normalizedInput.agentSessionIds = selected;
  }

  getDesktopLogger().info("developer logs export requested", {
    logsDir: defaults.state.logsDir,
    includeAgentSessions: normalizedInput.includeAgentSessions,
    problemType: normalizedInput.problemType,
    scope: normalizedInput.scope
  });
  await flushDesktopLogger();

  return exportDeveloperLogsToDefaultDownloadsPathAndNotify({
    exportInput: normalizedInput,
    locale: preferences.getLocale(),
    service: createDesktopDeveloperLogsService(preferences, tuttidClient)
  });
}

async function resolveConversationPickerParentWindow() {
  try {
    const { BrowserWindow } = await import("electron");
    return (
      BrowserWindow.getFocusedWindow() ??
      BrowserWindow.getAllWindows().find((window) => !window.isDestroyed()) ??
      null
    );
  } catch {
    return null;
  }
}

async function showEmptyConversationPickerNotice(
  locale: DesktopLocale
): Promise<void> {
  try {
    const { dialog } = await import("electron");
    const translator = createTranslator(locale ?? "en");
    await dialog.showMessageBox({
      message: translator.t("desktop.logsExport.conversationPicker.empty"),
      title: translator.t("desktop.logsExport.conversationPicker.title"),
      type: "info"
    });
  } catch {
    // A missing dialog runtime must not fail the export request.
  }
}

export async function listDeveloperLogsExportableConversationChoices(
  tuttidClient: Pick<
    TuttidClient,
    "listWorkspaceAgentSessions" | "listWorkspaces"
  >
): Promise<DeveloperLogsConversationChoice[]> {
  const workspaces = await tuttidClient.listWorkspaces();
  const sessionPages = await Promise.all(
    workspaces.workspaces.map((workspace) =>
      tuttidClient.listWorkspaceAgentSessions(workspace.id).catch(() => ({
        hasMore: false,
        sessions: [],
        workspaceId: workspace.id
      }))
    )
  );
  const choices = sessionPages.flatMap((page) =>
    page.sessions.flatMap((session) => {
      if (
        resolveAgentGUIProviderCatalogIdentity(session.provider)?.desktop
          .developerLogs !== true
      ) {
        return [];
      }
      const providerSessionID = session.providerSessionId?.trim() ?? "";
      if (!providerSessionID) {
        return [];
      }
      return [
        {
          agentSessionID: session.id,
          provider: session.provider,
          updatedAtUnixMS: session.updatedAtUnixMs,
          workspaceID: page.workspaceId
        }
      ];
    })
  );
  return choices
    .sort(
      (left, right) =>
        right.updatedAtUnixMS - left.updatedAtUnixMS ||
        left.agentSessionID.localeCompare(right.agentSessionID)
    )
    .slice(0, 50);
}

async function listDeveloperLogsAgentSessions(
  tuttidClient: Pick<
    TuttidClient,
    | "listWorkspaceAgentSessionMessages"
    | "listWorkspaceAgentSessions"
    | "readWorkspaceAgentSessionAttachment"
    | "listWorkspaceAppFactoryJobs"
    | "listWorkspaceApps"
    | "listWorkspaces"
  >,
  agentSessionIDs: readonly string[]
): Promise<DeveloperLogsAgentSessionRecord[]> {
  const selectedAgentSessionIDs = new Set(
    agentSessionIDs.map((id) => id.trim()).filter((id) => id.length > 0)
  );
  if (selectedAgentSessionIDs.size === 0) {
    return [];
  }
  const workspaces = await tuttidClient.listWorkspaces();
  const sessionPages = await Promise.all(
    workspaces.workspaces.map((workspace) =>
      tuttidClient.listWorkspaceAgentSessions(workspace.id).catch(() => ({
        hasMore: false,
        sessions: [],
        workspaceId: workspace.id
      }))
    )
  );

  const sessions = sessionPages.flatMap((page) =>
    page.sessions.flatMap((session) => {
      if (!selectedAgentSessionIDs.has(session.id)) {
        return [];
      }
      if (
        resolveAgentGUIProviderCatalogIdentity(session.provider)?.desktop
          .developerLogs !== true
      ) {
        return [];
      }
      const providerSessionID = session.providerSessionId?.trim() ?? "";
      if (!providerSessionID) {
        return [];
      }
      return [
        {
          agentSessionID: session.id,
          provider:
            session.provider as DeveloperLogsAgentSessionRecord["provider"],
          providerSessionID,
          session,
          updatedAtUnixMS: session.updatedAtUnixMs,
          workspaceID: page.workspaceId
        }
      ];
    })
  );

  const records = await Promise.all(
    sessions.map(
      async (session): Promise<DeveloperLogsAgentSessionRecord | null> => {
        const messages = await tuttidClient
          .listWorkspaceAgentSessionMessages(
            session.workspaceID,
            session.agentSessionID,
            { limit: 500, order: "asc" }
          )
          .catch(() => null);
        if (!messages) {
          return null;
        }
        const attachments = await loadDeveloperLogsAgentSessionAttachments(
          messages.messages,
          (attachmentID) =>
            tuttidClient.readWorkspaceAgentSessionAttachment(
              session.workspaceID,
              session.agentSessionID,
              attachmentID
            )
        );
        return {
          ...session,
          ...attachments,
          hasMoreMessages: messages.hasMore,
          latestMessageVersion: messages.latestVersion,
          messages: messages.messages
        } satisfies DeveloperLogsAgentSessionRecord;
      }
    )
  );
  return records.filter(
    (record): record is DeveloperLogsAgentSessionRecord => record !== null
  );
}

async function buildDeveloperLogsAppCenterSnapshot(
  tuttidClient: Pick<
    TuttidClient,
    "listWorkspaceAppFactoryJobs" | "listWorkspaceApps" | "listWorkspaces"
  >
): Promise<DeveloperLogsAppCenterSnapshot> {
  const workspaces = await tuttidClient.listWorkspaces();
  const workspaceSnapshots: DeveloperLogsAppCenterSnapshot["workspaces"] =
    await Promise.all(
      workspaces.workspaces.map(async (workspace) => {
        const [apps, factoryJobs] = await Promise.all([
          tuttidClient.listWorkspaceApps(workspace.id).catch((error) => ({
            error: error instanceof Error ? error.message : String(error),
            workspaceId: workspace.id
          })),
          tuttidClient
            .listWorkspaceAppFactoryJobs(workspace.id)
            .catch((error) => ({
              error: error instanceof Error ? error.message : String(error),
              workspaceId: workspace.id
            }))
        ]);
        return {
          appFactoryJobsResponse: factoryJobs,
          appsResponse: apps,
          workspaceId: workspace.id
        };
      })
    );

  return {
    workspaces: workspaceSnapshots
  };
}
