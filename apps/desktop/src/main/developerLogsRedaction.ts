import { createHash } from "node:crypto";
import { homedir } from "node:os";

export const developerLogsRedactionVersion = "secrets-v1";

const directSecretRules: ReadonlyArray<{ kind: string; pattern: RegExp }> = [
  {
    kind: "api-key",
    pattern: /\bsk-(?:ant-|proj-|live-|test-)?[A-Za-z0-9_-]{12,}/g
  },
  { kind: "api-key", pattern: /\bAIza[0-9A-Za-z_-]{30,}/g },
  { kind: "token", pattern: /\bgh[pousr]_[A-Za-z0-9]{16,}/g },
  { kind: "token", pattern: /\bgithub_pat_[A-Za-z0-9_]{20,}/g },
  { kind: "token", pattern: /\bxox[abprs]-[A-Za-z0-9-]{10,}/g },
  { kind: "cloud-key", pattern: /\bAKIA[0-9A-Z]{16}/g },
  {
    kind: "jwt",
    pattern: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g
  }
];

const bearerPattern = /\bBearer\s+([A-Za-z0-9._~+/=-]{12,})/gi;
const credentialAssignmentPattern =
  /\b([A-Za-z_][A-Za-z0-9_]*)(\s*[:=]\s*)("([^"\n]{1,})"|'([^'\n]{1,})'|([^\s"',;]+))/g;
const urlQuerySecretPattern =
  /([?&](?:access_token|api_key|apikey|token|secret|password|signature|sig)=)([^&\s#]+)/gi;

function fingerprint(secret: string): string {
  return createHash("sha256").update(secret).digest("hex").slice(0, 8);
}

export function redactSecretValue(kind: string, secret: string): string {
  return `[REDACTED:${kind}:${fingerprint(secret)}]`;
}

function isSensitiveKey(key: string): boolean {
  if (
    /^(?:authorization|cookie|credentials?|password|passwd|secret|token|api[_-]?key|apikey|private[_-]?key)$/i.test(
      key
    )
  ) {
    return true;
  }
  if (
    /(?:^|[_-])(?:api[_-]?key|apikey|token|secret|password|passwd|credential|authorization|cookie|private[_-]?key)$/i.test(
      key
    )
  ) {
    return true;
  }
  return /[a-z](?:Token|Secret|Password|ApiKey|Credential|Credentials)$/.test(
    key
  );
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function redactDeveloperLogsHomeDirectory(text: string): string {
  const home = homedir();
  if (!home || home.length <= 1) {
    return text;
  }
  let redacted = text.replace(
    new RegExp(`${escapeRegExp(home)}(?=[\\\\/\\r\\n]|$)`, "g"),
    "~"
  );
  const posixHome = home.replaceAll("\\", "/");
  if (posixHome !== home) {
    redacted = redacted.replace(
      new RegExp(`${escapeRegExp(posixHome)}(?=[\\\\/\\r\\n]|$)`, "g"),
      "~"
    );
  }
  return redacted;
}

export function redactDeveloperLogsText(text: string): string {
  let redacted = redactDeveloperLogsHomeDirectory(text);
  for (const rule of directSecretRules) {
    redacted = redacted.replace(rule.pattern, (match) =>
      redactSecretValue(rule.kind, match)
    );
  }
  redacted = redacted.replace(
    bearerPattern,
    (_match, token: string) => `Bearer ${redactSecretValue("bearer", token)}`
  );
  redacted = redacted.replace(
    credentialAssignmentPattern,
    (
      match,
      key: string,
      separator: string,
      valueWithQuotes: string,
      doubleQuoted: string | undefined,
      singleQuoted: string | undefined,
      bare: string | undefined
    ) => {
      if (!isSensitiveKey(key)) {
        return match;
      }
      const rawValue = doubleQuoted ?? singleQuoted ?? bare ?? "";
      if (rawValue.startsWith("[REDACTED:")) {
        return match;
      }
      const redactedValue = redactSecretValue("secret", rawValue);
      if (doubleQuoted !== undefined) {
        return `${key}${separator}"${redactedValue}"`;
      }
      if (singleQuoted !== undefined) {
        return `${key}${separator}'${redactedValue}'`;
      }
      return `${key}${separator}${redactedValue}`;
    }
  );
  redacted = redacted.replace(
    urlQuerySecretPattern,
    (_match, prefix: string, value: string) =>
      `${prefix}${value.startsWith("[REDACTED:") ? value : redactSecretValue("url-param", value)}`
  );
  return redacted;
}

export function redactDeveloperLogsBuffer(content: Buffer): Buffer {
  const text = content.toString("utf8");
  const redacted = redactDeveloperLogsText(text);
  return redacted === text ? content : Buffer.from(redacted, "utf8");
}

export function redactDeveloperLogsSecrets(value: unknown): unknown {
  if (typeof value === "string") {
    return redactDeveloperLogsText(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactDeveloperLogsSecrets(item));
  }
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Buffer.isBuffer(value)) {
    return value;
  }
  const source = value as Record<string, unknown>;
  const redacted: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(source)) {
    if (isSensitiveKey(key) && entry !== null && entry !== undefined) {
      redacted[key] =
        typeof entry === "string" && entry.length > 0
          ? redactSecretValue("secret", entry)
          : "[REDACTED:secret]";
      continue;
    }
    redacted[key] = redactDeveloperLogsSecrets(entry);
  }
  return redacted;
}
