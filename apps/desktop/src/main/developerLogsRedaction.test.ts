import assert from "node:assert/strict";
import { homedir } from "node:os";
import test from "node:test";
import {
  developerLogsRedactionVersion,
  redactDeveloperLogsHomeDirectory,
  redactDeveloperLogsSecrets,
  redactDeveloperLogsText
} from "./developerLogsRedaction.ts";

test("developer logs redaction removes provider and repo tokens from text", () => {
  const anthropicKey = "sk-ant-api03-A1b2C3d4E5f6G7h8I9j0K1l2";
  const openAiKey = "sk-proj-A1b2C3d4E5f6G7h8I9j0K1l2M3n4";
  const githubToken = "ghp_0123456789abcdefghijABCDEFGHIJ012345";
  const text = [
    `ANTHROPIC_AUTH_TOKEN=${anthropicKey}`,
    `openai=${openAiKey}`,
    `git remote https://${githubToken}@github.com/example/repo`,
    "Authorization: Bearer bearer-token-value-1234567890",
    "https://relay.example/v1?api_key=url-secret-456&x=1"
  ].join("\n");

  const redacted = redactDeveloperLogsText(text);

  assert.equal(developerLogsRedactionVersion, "secrets-v1");
  assert.equal(redacted.includes(anthropicKey), false);
  assert.equal(redacted.includes(openAiKey), false);
  assert.equal(redacted.includes(githubToken), false);
  assert.equal(redacted.includes("bearer-token-value-1234567890"), false);
  assert.equal(redacted.includes("url-secret-456"), false);
  assert.match(redacted, /\[REDACTED:api-key:[0-9a-f]{8}\]/);
  assert.match(redacted, /\[REDACTED:token:[0-9a-f]{8}\]/);
  assert.match(redacted, /\[REDACTED:bearer:[0-9a-f]{8}\]/);
  assert.match(redacted, /\[REDACTED:(?:url-param|secret):[0-9a-f]{8}\]/);
  assert.match(redacted, /&x=1$/);
  assert.equal(redactDeveloperLogsText(redacted), redacted);
});

test("developer logs redaction leaves non-secret log facts untouched", () => {
  const line =
    "time=2026-07-20T11:58:00.000Z level=error msg=recent tokens=42 apiVersion=v2";
  assert.equal(redactDeveloperLogsText(line), line);
});

test("developer logs redaction scrubs the home directory and short quoted secrets", () => {
  const home = homedir();
  assert.ok(home.length > 1);
  const text = [
    `${home}/Library/Logs/tutti/tuttid.log`,
    `${home}`,
    `OPENAI_API_KEY="abc"`,
    "path=/opt/other/log.txt"
  ].join("\n");

  const redacted = redactDeveloperLogsHomeDirectory(text);
  assert.equal(redacted.includes(home), false);
  assert.match(redacted, /^~\/Library\/Logs\/tutti\/tuttid\.log$/m);
  assert.match(redacted, /^~$/m);
  assert.match(redacted, /path=\/opt\/other\/log\.txt/);

  const withSecret = redactDeveloperLogsText('OPENAI_API_KEY="abc"');
  assert.equal(withSecret.includes('"abc"'), false);
  assert.match(withSecret, /OPENAI_API_KEY="\[REDACTED:secret:[0-9a-f]{8}\]"/);
});

test("developer logs redaction recursively redacts sensitive object keys", () => {
  const redacted = redactDeveloperLogsSecrets({
    apiKey: "plain-secret",
    messages: [
      {
        content: "ANTHROPIC_AUTH_TOKEN=sk-ant-api03-A1b2C3d4E5f6G7h8I9j0K1l2",
        inputTokens: 123,
        meta: { authToken: "nested-secret" }
      }
    ],
    transport: { boundAddr: "127.0.0.1:4545" }
  }) as Record<string, unknown>;

  assert.match(String(redacted.apiKey), /^\[REDACTED:secret:[0-9a-f]{8}\]$/);
  const message = (redacted.messages as Array<Record<string, unknown>>)[0];
  assert.equal(message.inputTokens, 123);
  assert.match(
    String(message.content),
    /ANTHROPIC_AUTH_TOKEN=\[REDACTED:api-key:[0-9a-f]{8}\]/
  );
  assert.match(
    String((message.meta as Record<string, unknown>).authToken),
    /^\[REDACTED:secret:[0-9a-f]{8}\]$/
  );
  assert.deepEqual(redacted.transport, { boundAddr: "127.0.0.1:4545" });
});
