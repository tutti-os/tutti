import type { BrowserWindow } from "electron";
import {
  createTranslator,
  type DesktopLocale,
  type Translator
} from "../shared/i18n/index.ts";

export interface DeveloperLogsConversationChoice {
  agentSessionID: string;
  provider: string;
  updatedAtUnixMS: number;
  workspaceID: string;
}

export function escapeDeveloperLogsPickerHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatDeveloperLogsConversationLabel(
  choice: DeveloperLogsConversationChoice
): string {
  const updatedAt = Number.isFinite(choice.updatedAtUnixMS)
    ? new Date(choice.updatedAtUnixMS).toISOString()
    : "unknown";
  return `${choice.provider} · ${choice.agentSessionID} · ${choice.workspaceID} · ${updatedAt}`;
}

export function buildDeveloperLogsConversationPickerHtml(input: {
  choices: readonly DeveloperLogsConversationChoice[];
  locale?: DesktopLocale;
  translator?: Translator;
}): string {
  const translator = input.translator ?? createTranslator(input.locale ?? "en");
  const title = escapeDeveloperLogsPickerHtml(
    translator.t("desktop.logsExport.conversationPicker.title")
  );
  const description = escapeDeveloperLogsPickerHtml(
    translator.t("desktop.logsExport.conversationPicker.description")
  );
  const confirmLabel = escapeDeveloperLogsPickerHtml(
    translator.t("desktop.logsExport.conversationPicker.confirm")
  );
  const cancelLabel = escapeDeveloperLogsPickerHtml(
    translator.t("desktop.logsExport.conversationPicker.cancel")
  );
  const rows = input.choices
    .map((choice) => {
      const label = escapeDeveloperLogsPickerHtml(
        formatDeveloperLogsConversationLabel(choice)
      );
      const value = escapeDeveloperLogsPickerHtml(choice.agentSessionID);
      const time = escapeDeveloperLogsPickerHtml(
        translator.t("desktop.logsExport.conversationPicker.updatedAt", {
          time: Number.isFinite(choice.updatedAtUnixMS)
            ? new Date(choice.updatedAtUnixMS).toISOString()
            : "unknown"
        })
      );
      return `<label class="row"><input type="checkbox" name="session" value="${value}" /><span><span class="label">${label}</span><span class="meta">${time}</span></span></label>`;
    })
    .join("\n");
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'" />
<title>${title}</title>
<style>
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; padding: 16px; color: #1f2328; background: #ffffff; }
h1 { font-size: 15px; margin: 0 0 8px; }
p { font-size: 12px; color: #57606a; margin: 0 0 12px; }
.list { border: 1px solid #d0d7de; border-radius: 6px; max-height: 340px; overflow-y: auto; }
.row { display: flex; gap: 8px; align-items: flex-start; padding: 8px 10px; border-bottom: 1px solid #eaeef2; font-size: 12px; cursor: pointer; }
.row:last-child { border-bottom: 0; }
.label { display: block; word-break: break-all; }
.meta { display: block; color: #57606a; font-size: 11px; margin-top: 2px; }
.actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
button { font-size: 12px; padding: 6px 12px; border-radius: 6px; border: 1px solid #d0d7de; background: #f6f8fa; cursor: pointer; }
button.primary { background: #0969da; border-color: #0969da; color: #ffffff; }
button:disabled { opacity: 0.5; cursor: default; }
</style>
</head>
<body>
<h1>${title}</h1>
<p>${description}</p>
<div class="list">
${rows}
</div>
<div class="actions">
<button id="cancel" type="button">${cancelLabel}</button>
<button id="confirm" class="primary" type="button" disabled>${confirmLabel}</button>
</div>
<script>
(() => {
  const boxes = Array.from(document.querySelectorAll('input[name="session"]'));
  const confirmButton = document.getElementById("confirm");
  const sync = () => {
    confirmButton.disabled = !boxes.some((box) => box.checked);
  };
  boxes.forEach((box) => box.addEventListener("change", sync));
  sync();
  window.__developerLogsPickerSelection = () =>
    new Promise((resolve) => {
      confirmButton.addEventListener("click", () =>
        resolve(boxes.filter((box) => box.checked).map((box) => box.value))
      );
      document.getElementById("cancel").addEventListener("click", () =>
        resolve(null)
      );
    });
})();
</script>
</body>
</html>`;
}

export function sanitizeDeveloperLogsConversationSelection(
  selected: unknown,
  choices: readonly DeveloperLogsConversationChoice[]
): string[] | null {
  if (!Array.isArray(selected)) {
    return null;
  }
  const allowed = new Set(choices.map((choice) => choice.agentSessionID));
  const result: string[] = [];
  for (const item of selected) {
    if (typeof item !== "string") {
      continue;
    }
    const id = item.trim();
    if (id.length > 0 && allowed.has(id) && !result.includes(id)) {
      result.push(id);
    }
  }
  return result;
}

const pickerSelectionScript = `window.__developerLogsPickerSelection()`;

export async function pickDeveloperLogsConversations(input: {
  choices: readonly DeveloperLogsConversationChoice[];
  locale?: DesktopLocale;
  parentWindow?: BrowserWindow | null;
}): Promise<string[] | null> {
  if (input.choices.length === 0) {
    return [];
  }
  const { BrowserWindow } = await import("electron");
  const translator = createTranslator(input.locale ?? "en");
  const pickerWindow = new BrowserWindow({
    autoHideMenuBar: true,
    height: 520,
    minHeight: 360,
    minWidth: 400,
    modal: Boolean(input.parentWindow),
    parent: input.parentWindow ?? undefined,
    show: false,
    title: translator.t("desktop.logsExport.conversationPicker.title"),
    width: 560,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  let closed = false;
  const closedPromise = new Promise<null>((resolve) => {
    pickerWindow.once("closed", () => {
      closed = true;
      resolve(null);
    });
  });
  const selectionPromise = (async (): Promise<string[] | null> => {
    try {
      pickerWindow.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
      pickerWindow.webContents.on("will-navigate", (event) => {
        event.preventDefault();
      });
      const html = buildDeveloperLogsConversationPickerHtml({
        choices: input.choices,
        translator
      });
      await pickerWindow.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(html)}`
      );
      if (closed || pickerWindow.isDestroyed()) {
        return null;
      }
      pickerWindow.show();
      const raw: unknown = await pickerWindow.webContents.executeJavaScript(
        pickerSelectionScript,
        true
      );
      return sanitizeDeveloperLogsConversationSelection(raw, input.choices);
    } catch {
      return null;
    }
  })();
  const result = await Promise.race([selectionPromise, closedPromise]);
  if (!pickerWindow.isDestroyed()) {
    pickerWindow.destroy();
  }
  return result;
}
