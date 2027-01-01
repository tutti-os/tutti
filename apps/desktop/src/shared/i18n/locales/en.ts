export const en = {
  browser: {
    chromeImportNotification: {
      completed: "Imported {{imported}} login Cookies.",
      failed: "Login Cookie import did not complete.",
      partial:
        "Imported {{imported}} login Cookies; some entries were skipped or failed.",
      title: "Login state import"
    }
  },
  workspaceAppPopup: {
    deferredUnsupportedDescription:
      "Popups that navigate after opening are not supported. Try another sign-in method or contact the app provider.",
    deferredUnsupportedTitle: "This app cannot open the authorization popup",
    postUnsupportedDescription:
      "POST-based popups are not supported. Try another sign-in method or contact the app provider.",
    postUnsupportedTitle: "This app cannot open the authorization popup"
  },
  common: {
    cancel: "Cancel",
    close: "Close",
    defaultWorkspace: "default",
    loading: "Loading",
    neverOpened: "Never opened",
    ok: "OK",
    retry: "Try again",
    selectFolder: "Select folder",
    unknownError: "Unknown error",
    unreachable: "unreachable",
    workspace: "workspace",
    zipArchive: "ZIP Archive"
  },
  capture: {
    error: "Could not start the Agent. Try again.",
    loading: "Preparing screenshot…",
    screenPreviewAlt: "Screen ready for area selection",
    selectHint: "Drag to select an area · Esc to cancel",
    taskPrompt:
      "Before starting, create a Qute Task to track this request. Then immediately carry out the request, using the Task as the ongoing work record and keeping its status and notes updated. Do not stop after creating the Task.",
    taskPromptAction: "Create Task and track",
    taskPromptHint: "Agent works now and keeps the Task updated",
    title: "Tutti"
  },
  dashboard: {
    chooseWorkspaceTitle: "Choose a workspace",
    chooseWorkspaceDescription: "Choose a workspace to continue",
    createWorkspace: "Create workspace",
    creatingWorkspace: "Creating...",
    desktopFirstWorkflowDescription:
      "Renderer state stays presentation-only. Workspace lifecycle still flows through preload and tuttid.",
    desktopFirstWorkflowTitle: "Desktop-first workflow",
    emptyDescription: "Create a workspace and Tutti will open it right away.",
    emptyTitle: "No workspaces yet",
    launcherBadge: "workspaces",
    launcherDescription:
      "Open a workspace to continue where you left off. The workspaces page stays lightweight while the daemon keeps the durable state.",
    layeringDescription:
      "This workspaces page is intentionally narrow. The richer workspace surface still lives in the main window.",
    layeringTitle: "Ready for module layering",
    newWorkspacePrompt: "Need a new workspace instead? Create one here.",
    recentWorkspaces: "Recent workspaces",
    readyStatus: "{{count}} ready",
    restoreStateNote:
      "Workspaces are restored from local state, not re-derived in the renderer.",
    syncingStatus: "syncing",
    uiSystemNote:
      "The new UI system now owns tokens, icons, and shared primitives in one place.",
    welcomeDescription: "Where people and agents build in tune.",
    welcomeTitle: "Welcome to Tutti",
    featureLocalTitle: "Local data storage",
    featureLocalDescription: "Privacy and safety stay under your control",
    featurePerformanceTitle: "Native performance",
    featurePerformanceDescription: "Fast response and a smoother workflow",
    featureExtensibleTitle: "Extensible ecosystem",
    featureExtensibleDescription:
      "Flexible integrations that can keep evolving",
    workspaceCountNote: "{{count}} recent workspaces are currently available"
  },
  updates: {
    availableTitle: "Update to New Version",
    badge: "update",
    checkingTitle: "Checking for updates",
    downloadAction: "Upgrade",
    downloadedTitle: "Ready to install",
    downloadingTitle: "Downloading {{percent}}",
    errorTitle: "Unable to check for updates",
    restartAction: "Restart & install",
    retryAction: "Retry",
    releaseNotesAction: "What's new",
    storeManaged: "Updates are managed by Microsoft Store."
  },
  desktop: {
    installGuard: {
      detail:
        "Tutti is running from the downloaded disk image. Move it to Applications before continuing so updates can install correctly.",
      failureDetail:
        "macOS could not move Tutti automatically. Drag {{appPath}} to Applications, then open Tutti from Applications.",
      failureMessage: "Move Tutti manually",
      message: "Move Tutti to Applications?",
      moveAction: "Move to Applications and Relaunch",
      quitAction: "Quit",
      showInFinderAction: "Show in Finder",
      title: "Install Tutti"
    },
    logsExport: {
      actionHint: "You can copy the agent prompt or open the exported folder.",
      agentPrompt: {
        archivePath: "Log archive: {{filePath}}",
        downloadDirectory: "Download directory: {{downloadDirectory}}",
        intro:
          "I just exported a Tutti log package. Please analyze what went wrong and help me fix it.",
        stepEvidence:
          "2. Explain the evidence behind your assessment and point to the relevant logs or files.",
        stepFixPlan: "3. Propose the smallest safe fix.",
        stepImplement:
          "4. If code or configuration changes are needed, implement the fix directly and explain what changed and why.",
        stepInspect:
          "1. First inspect runtime-context, export-summary, and the log files in the archive, then summarize the most likely problem.",
        stepsHeader: "Please handle it in this order:"
      },
      copyAgentPrompt: "Copy Agent Prompt",
      conversationPicker: {
        cancel: "Cancel",
        confirm: "Export Selected",
        description:
          "Only the conversations you check are included in the archive. Log contents and tool output are still passed through credential redaction.",
        empty: "No agent conversations are available to export.",
        title: "Select Conversations to Include",
        updatedAt: "Updated {{time}}"
      },
      ok: "OK",
      openFolder: "Open Folder",
      savedTitle: "Logs saved",
      savedTo: "Saved {{count}} log files to:",
      title: "Export Logs"
    },
    menu: {
      checkForUpdates: "Check for Updates...",
      clearLogsCompletedDetail: "Cleared {{count}} log files.",
      clearLogsCompletedMessage: "Service logs have been cleared.",
      clearLogsFailed: "Unable to clear logs",
      clearLogsTitle: "Clear Logs",
      clearServiceLogs: "Clear Service Logs...",
      edit: "Edit",
      exportLogsBasicDiagnostics: "Basic Diagnostics (Recommended)",
      exportLogsConversationIssue: "Conversation Issue...",
      exportLogsEnvironmentIssue: "Environment Issue",
      exportLogsFailed: "Unable to export logs",
      exportLogsTitle: "Export Logs",
      exportServiceLogs: "Export Service Logs",
      file: "File",
      help: "Help",
      openPerfMonitor: "Open Perf Monitor DevTools",
      quit: "Quit Tutti",
      upToDateDetail: "Tutti {{version}} is currently the latest version.",
      upToDateMessage: "You're up to date!",
      view: "View",
      window: "Window"
    },
    quitShortcut: {
      confirmToastTitle: "Press Command + Q again to quit Tutti"
    }
  },
  workspace: {
    fallback: {
      loadingDescription:
        "Restoring your workspace context through the desktop bridge.",
      loadingTitle: "Loading workspace",
      missingContextDescription:
        "This window was opened without a workspace target. Open a workspace from the workspaces page.",
      missingContextTitle: "Missing workspace context",
      retryAction: "Try again",
      unavailableTitle: "Workspace unavailable"
    },
    chrome: {
      currentWorkspace: "Current workspace",
      deleteFailed: "Unable to delete workspace.",
      openWorkspaceFailed: "Unable to open workspace.",
      renameFailed: "Unable to rename workspace.",
      switchWorkspace: "Switch workspace",
      switchWorkspaceUnavailable: "Unable to load workspaces right now."
    },
    agentGui: {
      sessionReplay: {
        empty: "No recordings",
        failed: "Session recording or replay failed",
        list: "Recordings",
        record: {
          cancel: "Cancel recording",
          delete: "Delete recording",
          deleteCancel: "Keep recording",
          deleteConfirm: "Delete",
          deleteDescription:
            '"{{name}}" and its replay data will be permanently deleted. This action cannot be undone.',
          deleteFailed: "Could not delete recording",
          deleteTitle: "Delete recording?",
          import: "Import",
          importAllFailed: "{{count}} cassettes failed to import",
          importFailed: "Could not import cassettes",
          importPartial:
            "Imported {{importedCount}} cassettes; {{failedCount}} failed",
          imported: "Imported {{count}} cassettes",
          rename: "Rename recording",
          renameCancel: "Cancel rename",
          renameFailed: "Could not rename recording",
          renameSave: "Save recording name",
          reveal: "Show cassette in Finder",
          revealFailed: "Could not show cassette in Finder",
          start: "Start recording",
          stop: "Stop and save recording"
        },
        replay: {
          automatic: "Play automatically",
          batchCancel: "Cancel",
          batchLaunch: "Replay selected",
          batchSameSession: "Another recording from this session is selected",
          batchSelect: "Select",
          batchSelectedCount: "{{count}} selected",
          batchSelectRecording: "Select {{name}} for batch replay",
          cassette: "Replay cassette",
          checkpoint: "Checkpoint {{current}} of {{total}}",
          choosePlaybackMode: "Choose replay mode",
          complete: "Validation passed",
          controlFailed: "Could not control replay",
          elapsed: "Elapsed: {{elapsed}} of {{total}}",
          failed: "Validation failed",
          launching: "Starting isolated replay window",
          launchingBatch:
            "Starting isolated replay window with {{count}} sessions",
          manual: "Start paused",
          next: "Next checkpoint",
          opened: "Isolated replay window opened",
          openedBatch: "Isolated replay window opened with {{count}} sessions",
          pause: "Pause replay",
          play: "Play replay",
          replaying: "Replaying",
          speed: "Replay speed",
          speedFailed: "Could not change replay speed",
          stateMismatch:
            "Final replay state differs from the recording in {{table}}",
          toolbar: "Replay controls",
          validationComplete: "Replay validation passed",
          validationFailed: "Replay validation failed",
          verifying: "Validating"
        }
      },
      collapseConversationRail: "Hide sidebar",
      expandConversationRail: "Show sidebar",
      fallbackAgentLabel: "Agent",
      newConversation: "New session",
      openNewWindow: "Open new window",
      untitledConversation: "Untitled conversation",
      sessionMenu: {
        copyAsMarkdown: "Copy as Markdown",
        copyAsReference: "Copy as reference",
        moreActions: "More session actions",
        rename: "Rename session"
      },
      browserElementContext: {
        cancel: "Cancel element selection",
        failed: "Unable to add this page element to the Agent input",
        select: "Select page element"
      },
      toolSidebar: {
        apps: "Apps",
        browser: "Browser",
        close: "Close",
        closeRightPanel: "Close right panel",
        expandPanel: "Expand panel",
        files: "Files",
        messages: "Messages",
        newTab: "New panel tab",
        openRightPanel: "Open right panel",
        resizeSidebar: "Resize tool sidebar",
        shrinkPanel: "Shrink panel",
        side: "Side",
        tasks: "Tasks",
        terminal: "Terminal",
        tool: "Tool",
        unavailable: "{{tool}} is not available in the Agent window yet."
      }
    },
    accountMenu: {
      title: "Tutti Agent",
      member: "Manage subscription",
      upgradeMembership: "Upgrade",
      rechargeCredits: "Recharge credits",
      viewCreditPlans: "View credit options",
      creditsBalance: "Credits",
      accountCenter: "Account settings",
      settings: "Settings",
      free: "Free",
      signIn: "Sign in",
      signInFailed: "Unable to start sign-in",
      signOut: "Sign out",
      copyUserId: "Copy user ID",
      copyUserIdSuccess: "User ID copied",
      copyUserIdFailed: "Couldn't copy user ID",
      openExternalFailed: "Couldn't open account link",
      refresh: "Refresh",
      refreshing: "Refreshing",
      loading: "Loading",
      unavailable: "--",
      dataUnavailable: "Some account data is unavailable",
      rewardToastTitle: "New user credits",
      rewardToastCreditsUnit: "credits",
      rewardToastClose: "Close credits reward notification",
      insufficientCreditsUpgradeMessage:
        "Your available credits are exhausted. Upgrade your membership for more credits",
      insufficientCreditsRechargeMessage:
        "Your Tutti credits are insufficient. Recharge credits to continue",
      insufficientCreditsUnknownMessage:
        "Your Tutti credits are insufficient. Review credit options to continue"
    },
    agentEnv: {
      configTitle: "{{provider}} environment",
      wizardDescription:
        "Tutti will detect, install, and verify {{provider}} so it's ready to run.",
      configDescription:
        "{{provider}} is ready. Re-check it, or manage its version, sign-in, and install here.",
      phaseDetect: "Detect",
      phaseInstall: "Install & repair",
      phaseVerify: "Verify",
      detecting: "Checking your {{provider}} setup…",
      ready: "{{provider}} is ready to run.",
      busyInstalling: "Setting up {{provider}}…",
      busyUpdating: "Updating {{provider}}…",
      busyVerifying: "Verifying {{provider}}…",
      actionDetect: "Re-check",
      redetectDisabledInstalling: "Can't re-check while setting up",
      redetectDisabledChecking: "Checking…",
      actionInstall: "Set up",
      actionRepair: "Repair install",
      actionUpgrade: "Upgrade",
      actionUpdate: "Update",
      actionUpdating: "Updating…",
      actionRelogin: "Sign in again",
      actionLogin: "Sign in",
      actionRetry: "Retry",
      runtimeTitle: "Choose Codex CLI",
      runtimeDiscovering: "Checking local Codex CLI installations…",
      runtimeSelectionRequiredDescription:
        "Tutti found more than one working Codex CLI on this machine and won't guess which to use. Pick one below — each option shows where it's installed and its path. You can change this later in Agent setup.",
      runtimeStaleDescription:
        "The Codex CLI you chose is no longer available. Choose another working installation.",
      runtimeChangeDescription:
        "Choose which working Codex CLI Tutti should use.",
      runtimeSelected: "In use",
      runtimeUnavailableTitle: "Other detected installations",
      runtimeSourceBun: "Bun",
      runtimeSourcePnpm: "pnpm",
      runtimeSourceNpm: "npm",
      runtimeSourceHomebrew: "Homebrew",
      runtimeSourcePath: "PATH",
      stepCli: "{{provider}} CLI",
      stepVersion: "Supported version",
      stepAuth: "Signed in",
      stepRuntime: "Runtime ready",
      logToggle: "Setup log",
      registryLabel: "Registry",
      manualTitle: "Prefer to install it yourself?",
      manualDescription: "Run this command in a terminal, then re-check:",
      manualCopy: "Copy command",
      manualCopied: "Copied",
      fieldVersion: "Version",
      fieldPath: "CLI path",
      fieldTargetNode: "Target node",
      fieldAccount: "Signed-in account",
      fieldRegistry: "Registry preference",
      valueUnknown: "Unknown",
      valueNotInstalled: "Not installed",
      valueNotSignedIn: "Not signed in",
      valueSignedIn: "Signed in",
      registryPreferenceOfficial: "Official (npm)",
      registryPreferenceMirror: "Mirror",
      actionFailed: "That step failed. Check the log and try again.",
      providerUnsupported: "This agent has no managed environment setup yet.",
      stageDetect: "Detecting environment",
      stageNetwork: "Network check",
      stageDetectDone: "Environment detected",
      stageNetworkDone: "Network checked",
      stageInstallDone: "CLI installed",
      stageAdapterDone: "Adapter installed",
      stageLoginDone: "Signed in",
      apiUsageBilling: "API Usage Billing",
      codingPlanBilling: "Coding Plan",
      providerAccountBilling: "{{provider}} Account",
      stageLoginDoneApiBilling: "API billing configured",
      stageReadyDone: "Ready",
      networkCheckRegistry: "Install source",
      networkCheckApi: "Service API",
      networkCheckProxy: "Proxy",
      networkProxyNone: "Not configured (direct)",
      networkUnreachable: "Unreachable",
      stageInstall: "Install CLI",
      stageAdapter: "Install adapter",
      stageLogin: "Sign in",
      stageReady: "Ready",
      stageRetry: "Retry",
      setupRemaining:
        "Detection complete. Finish the steps below to enable {{provider}}.",
      stageProblemNetworkUnreachable: "Can't reach the network",
      stageProblemInstallMissing: "{{provider}} CLI not installed",
      stageProblemInstallOutdated: "{{provider}} CLI version unsupported",
      stageProblemInstallPlatformIncomplete:
        "{{provider}} platform package missing",
      stageInstallVersionRequirement: "{{current}} · requires ≥ {{required}}",
      stageAdapterVersionRequirement: "{{current}} · requires ≥ {{required}}",
      stageProblemAdapterMissing: "Adapter not installed",
      stageProblemAdapterMismatch: "Adapter version unsupported",
      stageProblemLoginMissing: "Not signed in",
      stageDoInstall: "Install",
      stageDoUpgrade: "Upgrade",
      stageDoRepair: "Repair install",
      stageDoLogin: "Sign in",
      stageDoRedetect: "Re-check",
      reportConsentTitle: "An environment problem was detected",
      reportConsentBody:
        "This sends fuller diagnostics (CLI paths, endpoints, proxy address, error details) to help us debug. Send it? You can change this anytime in Settings → General.",
      reportConsentAgree: "Agree & send",
      reportConsentCancel: "Not now"
    },
    referenceSources: {
      appSourceLabel: "Apps",
      issueSourceLabel: "Tasks",
      localSourceLabel: "Local",
      projectSourceLabel: "Projects",
      sidebarDesktop: "Desktop",
      sidebarDocuments: "Documents",
      sidebarDownloads: "Downloads",
      sidebarPersonal: "Home",
      sidebarRecent: "Recent"
    },
    agentMessageCenter: {
      openAria: "Open agent messages",
      promptConstraintHeader: "Constraint",
      promptInputHeader: "Input",
      promptQuestion: "Add a response for the agent.",
      promptTitle: "Waiting for input",
      title: "Agent messages",
      idleStatus: "Idle",
      outcomeNotificationCompletedBody:
        "The agent finished this run. Click to open the session.",
      outcomeNotificationCompletedStatus: "Completed",
      outcomeNotificationCompletedTitle: "{{title}} completed",
      outcomeNotificationFailedBody:
        "The agent run failed. Click to open the session.",
      outcomeNotificationFailedStatus: "Failed",
      outcomeNotificationFailedTitle: "{{title}} failed",
      waitingNotificationAction: "Review",
      waitingNotificationCommand: "Command",
      waitingNotificationConversationPrefix: "Session: ",
      waitingNotificationDescription:
        "{{title}} is waiting for your decision in Agent messages.",
      waitingNotificationPlanAcceptEdits: "Accept edits",
      waitingNotificationPlanAllowAll: "Allow all",
      waitingNotificationPlanAskFirst: "Ask for approval",
      waitingNotificationStatus: "Waiting",
      waitingNotificationTitle: "{{title}} needs your decision",
      runningCount: "{{count}} running",
      waitingCount: "{{count}} waiting"
    },
    feedbackGroup: {
      instruction: "Scan with WeChat",
      qrAlt: "Feedback group QR code",
      trigger: "Join Feedback Group",
      triggerAria: "Join feedback group"
    },
    externalImport: {
      archiveEmpty:
        "No supported conversations were found in this Claude export",
      archiveGroupLabel: "Claude chats",
      archiveOptionDescription:
        "Choose the ZIP file downloaded from Claude's data export",
      archiveOptionTitle: "Import Claude export data",
      archivePickFailed: "We couldn't open the Claude export file picker.",
      archiveResult:
        "Imported {{sessions}} conversations and {{messages}} messages from the Claude export",
      archiveScanFailed:
        "This ZIP could not be read as a supported Claude data export.",
      archiveScanning: "Reading Claude export conversations...",
      archiveSearchPlaceholder: "Search Claude conversations",
      archiveSelectionReady:
        "Claude export scan complete. {{count}} conversations are ready to review.",
      archiveSelectDescription:
        "Search and check the Claude conversations to import",
      back: "Back",
      chatgptEmpty:
        "No supported conversations were found in this ChatGPT export",
      chatgptGroupLabel: "ChatGPT chats",
      chatgptOptionDescription:
        "Choose the ZIP file downloaded from ChatGPT's data export",
      chatgptOptionTitle: "Import ChatGPT export data",
      chatgptPickFailed: "We couldn't open the ChatGPT export file picker.",
      chatgptResult:
        "Imported {{sessions}} conversations and {{messages}} messages from the ChatGPT export",
      chatgptScanFailed:
        "This ZIP could not be read as a supported ChatGPT data export.",
      chatgptScanning: "Reading ChatGPT export conversations...",
      chatgptSearchPlaceholder: "Search ChatGPT conversations",
      chatgptSelectDescription:
        "Search and check the ChatGPT conversations to import",
      chatgptSelectionReady:
        "ChatGPT export scan complete. {{count}} conversations are ready to review.",
      chooseArchive: "Choose ZIP",
      chooseChatgptArchive: "Choose ZIP",
      description:
        "Import local Codex and Claude Code history or a Claude data export",
      done: "Done",
      empty: "No local Codex or Claude Code project history was found",
      errors: "Skipped items",
      import: "Import",
      importFailed: "We couldn't import external agent history right now.",
      importing: "Importing...",
      chatOptionDescription: "Recent 30 days · {{messages}} messages",
      chatOptionTitle: "Chat sessions ({{count}})",
      optionDescription: "Choose what to import from the scanned history",
      projectOptionDescription: "Use existing project folders",
      projectOptionTitle: "Projects ({{count}})",
      providerDescription: "Choose which local apps to scan",
      selectTitle: "Select conversations to import",
      selectDescription:
        "Search and check the projects and conversations to import",
      searchPlaceholder: "Search projects and conversations",
      selectAll: "Select all",
      selectedCount: "{{selected}} of {{total}} selected",
      noResults: "No conversations match your search",
      registerProjects: "Also register project folders",
      sessionMessages: "{{count}} messages",
      rangeLabel: "Time range",
      range7: "7 days",
      range30: "30 days",
      range90: "90 days",
      rangeAll: "All",
      selectSession: "Select {{title}}",
      selectProjectGroup: "Select all in {{label}}",
      promptDescription:
        "Tutti can import recent {{provider}} project conversations",
      promptImport: "Import",
      promptLater: "Later",
      promptTitle: "Import existing AI chats",
      result:
        "Imported {{sessions}} sessions and {{messages}} messages from {{projects}} projects",
      resultSkipped:
        "Skipped {{count}} conversations that were empty or unsupported",
      scan: "Scan",
      scanFailed: "We couldn't scan external agent history right now.",
      scanning: "Scanning local agent history...",
      selectProvider: "Select {{label}}",
      selectImportOption: "Select {{label}}",
      settingsAction: "Import",
      settingsDescription:
        "Bring local Codex and Claude Code history or Claude export conversations into Tutti",
      settingsLabel: "Import session history",
      title: "Import from AI apps"
    },
    analyticsDebug: {
      clear: "Clear",
      close: "Close analytics events",
      clientTimestamp: "client_ts: {{value}}",
      count: "{{count}} events",
      empty: "No analytics events yet",
      open: "Open analytics debug events",
      title: "Analytics events"
    },
    appCenter: {
      backToApps: "Back to apps",
      dockLabel: "Apps",
      tabs: {
        close: "Close app tab",
        label: "Open apps",
        new: "Open another app"
      }
    },
    info: {
      idDescription: "Stable identifier for preload and daemon coordination.",
      idLabel: "Workspace ID",
      lastOpenedDescription: "Last time this workspace was restored or opened.",
      lastOpenedLabel: "Last opened",
      rendererRoleDescription:
        "Desktop UI remains presentation-only while tuttid owns durable state.",
      rendererRoleLabel: "Renderer role",
      rendererRoleValue: "UI shell"
    },
    meta: {
      daemonLabel: "daemon",
      platformLabel: "platform"
    },
    ready: {
      description:
        "This surface is intentionally light for now. We can layer real workspace modules here once the UI system is in place.",
      panelOne:
        "Navigation, rich content, and workspace-specific modules can now build on React, Tailwind, and the shared primitive layer instead of growing the old global stylesheet.",
      panelTwo:
        "The preload bridge and daemon APIs stay unchanged, so this migration only changes renderer composition and visual infrastructure.",
      title: "Workspace ready"
    },
    routeDescription:
      "Window routing still resolves from query params to keep the Electron shell simple.",
    runtime: {
      connectedDescription: "{{service}} is connected.",
      pendingDescription: "Health check pending.",
      statusDescription:
        "Health and shell metadata are now rendered through shared tokens and components.",
      statusTitle: "Runtime status"
    },
    wallpaper: {
      options: {
        custom: "Custom",
        default: "Default",
        dunes: "Starry dunes",
        ocean: "Ocean",
        orbit: "Earth at night",
        peaks: "Mountain night",
        sand: "Sand ripples",
        sky: "Sky",
        tutti: "Tutti"
      }
    },
    settings: {
      close: "Close settings",
      agent: {
        agents: {
          autoCheckUpdates: "Automatically check for updates",
          autoCheckUpdatesFailed:
            "Couldn't save the automatic update check setting.",
          autoCheckUpdatesHint:
            "Checks periodically. Updates are installed only when you choose Update.",
          checkUpdates: "Check for updates",
          checkUpdatesFailed: "Couldn't check for agent CLI updates.",
          checkingUpdates: "Checking for updates…",
          currentVersionSummary: "{{current}}",
          disabled: "Disabled",
          earlyAccessBadge: "Early Access",
          earlyAccessDescription:
            "Show agent integrations that Tutti is still testing and validating.",
          earlyAccessHiddenHint:
            "Turn on Early access agent integrations in Lab to manage {{agent}}.",
          earlyAccessLabel: "Early access agent integrations",
          empty: "No agents to show.",
          enableAgent: "Enable {{agent}}",
          enableChangeFailed: "Couldn't change whether {{agent}} is enabled.",
          enabled: "Enabled",
          enabledColumn: "Enabled",
          environmentColumn: "Readiness",
          extensionCodeBuddy: "CodeBuddy Code",
          extensionEnableToSetUp: "Enable to set up",
          extensionGemini: "Gemini CLI",
          extensionGrok: "Grok Build",
          extensionHermes: "Hermes Agent",
          extensionGitHubCopilot: "GitHub Copilot CLI",
          extensionKilo: "Kilo Code",
          extensionKimiCode: "Kimi Code",
          extensionPreparing: "Preparing integration…",
          extensionQwen: "Qwen Code",
          updateAvailableLatest: "Update available · {{latest}}",
          updateAvailableSummary: "{{current}} → {{latest}}",
          updateCheckFailed: "Update check unavailable",
          updateCheckFailedSummary: "{{current}} · Check unavailable",
          updateUpToDateSummary: "{{current}} · Up to date"
        },
        tabs: {
          agents: "Agent Runtime",
          automation: "Automation",
          customAgents: "Custom Agents",
          general: "General Settings"
        }
      },
      appearance: {
        dockPlacementDescription:
          "Controls where the workspace dock is anchored",
        dockPlacementLabel: "Dock layout",
        dockPlacementOptions: {
          bottom: "Bottom",
          left: "Left"
        },
        dockPlacementSaveFailed:
          "We couldn't update the dock layout right now.",
        dockIconStyleSaveFailed:
          "We couldn't update the Dock icon style right now.",
        minimizeAnimationDescription:
          "Controls the animation used when windows move into the dock",
        minimizeAnimationLabel: "Minimize animation",
        minimizeAnimationOptions: {
          genie: "Genie",
          off: "Off",
          scale: "Scale"
        },
        minimizeAnimationSaveFailed:
          "We couldn't update the minimize animation right now.",
        workbenchWindowSnappingDescription:
          "Enables edge and corner snapping plus keyboard window layouts",
        workbenchWindowSnappingLabel: "Window snapping",
        workbenchWindowSnappingSaveFailed:
          "We couldn't update window snapping right now.",
        workbenchWindowSnappingShortcutLabel: "Window snapping shortcut",
        workbenchWindowSnappingShortcutOptions: {
          off: "Off",
          commandArrows: "Command + Arrow keys",
          commandShiftArrows: "Command + Shift + Arrow keys"
        },
        themeDescription:
          "Controls window appearance and the color mode for information",
        themeLabel: "Appearance",
        themeOptions: {
          dark: "Dark",
          light: "Light",
          system: "Match system"
        },
        themeSaveFailed: "We couldn't switch the app appearance right now.",
        wallpaperDisplayModeLabel: "Display",
        wallpaperDisplayModeOptions: {
          center: "Center",
          fit: "Fit to Screen",
          original: "Original",
          stretch: "Stretch to Fill Screen"
        },
        wallpaperLabel: "Wallpaper",
        wallpaperRemove: "Remove custom wallpaper",
        wallpaperRemoveFailed:
          "We couldn't remove the custom wallpaper right now.",
        wallpaperUpload: "Upload wallpaper",
        wallpaperUploadError: "We couldn't use that image as a wallpaper.",
        wallpaperUploadErrorTooLarge:
          "That image is too large. Please choose a smaller file.",
        wallpaperUploadErrorType:
          "Unsupported image format. Please choose PNG, JPG, or WebP.",
        wallpaperUploading: "Uploading..."
      },
      general: {
        workspaceUiModeLabel: "Window interaction mode",
        workspaceUiModeOptions: {
          agentTitle: "Standalone Agent window mode",
          agentBadge: "Beta",
          agentDescription:
            "Launch directly into a standalone Agent window, with files, tools, and more opening in the right-side panel",
          osTitle: "Immersive OS mode",
          osDescription:
            "Keep the immersive desktop experience, including multiple windows, the Dock, Launchpad, and more"
        },
        workspaceUiModeSaveFailed:
          "We couldn't update the startup interface right now.",
        defaultAgentProviderDescription:
          "Used when a task or workspace app does not specify a provider",
        defaultAgentProviderLabel: "Default provider",
        defaultAgentProviderSaveFailed:
          "We couldn't update the default provider right now.",
        agentConversationDetailModeLabel: "Work mode",
        agentConversationDetailModeOptions: {
          codingTitle: "For coding",
          codingDescription: "More technical responses and control.",
          generalTitle: "For everyday work",
          generalDescription: "Just as powerful, with less technical detail."
        },
        agentConversationDetailModeSaveFailed:
          "We couldn't update the work mode right now.",
        deletedConversationRetentionLabel: "Deleted conversation cleanup",
        deletedConversationRetentionDescription:
          "Permanently remove soft-deleted Agent conversations after the selected period. Only Tutti-managed data is removed.",
        deletedConversationRetentionDays: "{{count}} days",
        deletedConversationRetentionSaveFailed:
          "We couldn't update the cleanup period right now.",
        deletedConversationPurgeAction: "Clean up now",
        deletedConversationPurging: "Cleaning up…",
        deletedConversationPurgeTitle:
          "Permanently clean up deleted conversations?",
        deletedConversationPurgeDescription:
          "This removes every soft-deleted Agent conversation on this device and cannot be undone. Type “{{phrase}}” to continue.",
        deletedConversationPurgeConfirmationPhrase: "permanently delete",
        deletedConversationPurgeConfirmationLabel: "Confirmation phrase",
        deletedConversationPurgeConfirm: "Permanently clean up",
        deletedConversationPurgeCompleted:
          "Cleaned up {{count}} deleted conversations.",
        deletedConversationPurgeFailed:
          "Cleanup couldn't run right now. Finish active Agent work and try again.",
        computerUseLabel: "Computer use",
        computerUseDescription:
          "Allows the agent to control your desktop — take screenshots, click, type, and more.",
        computerUseInstallButton: "Install",
        computerUseInstalling: "Installing…",
        computerUseInstallSuccess: "cua-driver installed successfully.",
        computerUseInstallFailed: "Installation failed.",
        computerUseUninstallButton: "Remove",
        computerUseUninstalling: "Removing…",
        computerUseUninstallSuccess: "cua-driver removed.",
        computerUseUninstallFailed: "Removal failed.",
        computerUseProgressAria: "Computer use setup progress",
        computerUseManageButton: "Manage",
        computerUseGrantButton: "Grant Permissions",
        computerUseGrantAccessibilityButton: "Grant Accessibility",
        computerUseGrantScreenRecordingButton: "Grant Screen Recording",
        computerUseAuthorizedButton: "Authorized",
        computerUseGranting: "Waiting for permissions…",
        computerUseGrantingAccessibility: "Waiting for Accessibility…",
        computerUseGrantingScreenRecording: "Waiting for Screen Recording…",
        computerUseCheckingCaptureAvailability:
          "Checking screen capture availability…",
        computerUseStartAndCheckButton: "Start and Check",
        computerUseStartingCuaDriver: "Starting and checking…",
        computerUseGrantSuccess: "Permissions granted.",
        computerUseGrantFailed: "Could not grant permissions.",
        computerUseGrantAccessibilityInstruction:
          "Next: grant Accessibility. After approving it, continue with Screen Recording.",
        computerUseGrantScreenRecordingInstruction:
          "Next: grant Screen Recording.",
        computerUseScreenRecordingCaptureUnavailableInstruction:
          'Screen Recording is authorized, but CuaDriver needs a restart before it takes effect. Click "Restart to apply" to finish automatically.',
        computerUseGrantUnknownInstruction:
          "Authorization status cannot be confirmed. Click to let CuaDriver check again.",
        computerUseDriverDaemonNotRunningInstruction:
          'CuaDriver is not running, so its authorization status cannot be read. Click "Start" to launch CuaDriver and check automatically.',
        computerUseStartingCuaDriverInstruction:
          "Starting CuaDriver and checking authorization…",
        computerUseGrantTimedOutInstruction:
          "macOS did not show a permission confirmation. Open System Settings > Privacy & Security, enable CuaDriver permissions, then return to Tutti and check again.",
        computerUseGrantAccessibilityTimedOutInstruction:
          "macOS did not show the Accessibility confirmation. Open System Settings > Privacy & Security > Accessibility, enable CuaDriver, then return to Tutti and check again.",
        computerUseGrantScreenRecordingTimedOutInstruction:
          "macOS did not show the Screen Recording confirmation. Open System Settings > Privacy & Security > Screen & System Audio Recording, enable CuaDriver, then return to Tutti and check again.",
        computerUseGrantManualFallbackInstruction:
          "If no macOS permission prompt appeared, open {{settings}} and enable CuaDriver manually. Tutti will keep checking in the background.",
        computerUseOpenAccessibilitySettingsButton:
          "Open Accessibility Settings",
        computerUseOpenScreenRecordingSettingsButton:
          "Open Screen Recording Settings",
        computerUseOpenPrivacySettingsButton: "Open Privacy Settings",
        computerUseOpeningSettings: "Opening Settings…",
        computerUseOpenSettingsTooltip:
          "Open the matching macOS privacy settings page. Tutti will keep checking authorization while this panel is open.",
        computerUseOpenSettingsFailed: "Could not open System Settings.",
        computerUseAccessibilitySettingsOpenedInstruction:
          "Accessibility Settings is open. Enable CuaDriver there; Tutti will check automatically.",
        computerUseScreenRecordingSettingsOpenedInstruction:
          "Screen Recording Settings is open. Enable CuaDriver there; Tutti will check automatically.",
        computerUsePrivacySettingsOpenedInstruction:
          "Privacy Settings is open. Enable CuaDriver permissions there; Tutti will check automatically.",
        computerUseAuthorizedTooltip: "CuaDriver is ready for desktop control.",
        computerUsePermissionUnknownTooltip:
          "Authorization status cannot be confirmed. CuaDriver will check and guide authorization when clicked.",
        computerUsePermissionMissingTooltip:
          "Authorization needed: {{permissions}}.",
        computerUsePermissionAccessibility: "Accessibility",
        computerUsePermissionScreenRecording: "Screen Recording",
        computerUsePermissionListSeparator: ", ",
        computerUsePermissionDialogTitle: "Set up Computer Use",
        computerUsePermissionDialogDescription:
          "Tutti guides the flow, while macOS grants the permissions to CuaDriver.",
        computerUsePermissionDialogRelationshipTitle:
          "Why authorize CuaDriver?",
        computerUsePermissionDialogRelationshipBody:
          "Tutti uses CuaDriver to take screenshots, click, and type. macOS may ask you to authorize CuaDriver next; this is expected.",
        computerUsePermissionDialogIconHint:
          "After opening System Settings, find “CuaDriver” in the permission list and turn on its permission switch.",
        computerUsePermissionDialogRequiredTitle: "Required permissions",
        computerUsePermissionDialogActionTitle: "Current action",
        computerUsePermissionDialogActionReady:
          "CuaDriver has the permissions Tutti needs for computer control.",
        computerUsePermissionDialogAutoCheck:
          "Tutti is checking authorization automatically while this dialog stays open.",
        computerUsePermissionStatusGranted: "Effective",
        computerUsePermissionStatusMissing: "Needed",
        computerUsePermissionStatusUnknown: "Unknown",
        computerUsePermissionStatusCaptureUnavailable: "Granted, not effective",
        computerUseStatusInstalled: "Installed",
        computerUseStatusNotInstalled: "Not installed",
        computerUseStatusCheckAgain: "Check again",
        computerUseDriverRowLabel: "CuaDriver status",
        computerUseDriverStatusRunning: "Running",
        computerUseDriverStatusNotRunning: "Not running",
        computerUseStartDriverButton: "Start",
        computerUseRestartDriverButton: "Restart to apply",
        computerUseRestartingDriver: "Restarting CuaDriver…",
        computerUseRestartDriverFailed:
          "Restarting CuaDriver failed. Try again, or open the CuaDriver app manually and check again.",
        computerUseOpenPaneButton: "Open Settings",
        computerUseStatusCheckFailed:
          "Couldn't read permission status. Try again.",
        computerUseStatusRetryButton: "Retry",
        computerUseStatusUnchanged: "Checked again — no change.",
        computerUseLastCheckedAt: "Last checked {{time}}",
        computerUseDoneButton: "Done",
        computerUseWizardBack: "Back",
        computerUseWizardNext: "Next",
        computerUseWizardInstallBody:
          "Install CuaDriver — the local driver that performs screenshots, clicks, and typing. Installing requests no permissions.",
        computerUseWizardGrantInstruction:
          "After opening System Settings, find “CuaDriver” in the “{{permission}}” list and turn on its switch. Then click “Next”.",
        computerUseWizardScreenRecordingKillNote:
          "macOS may offer to reopen CuaDriver when you flip the switch — you can ignore it; the next step handles that automatically.",
        computerUseWizardVerifyBody:
          "Once you have granted both permissions, click “Check again” to confirm everything is ready (about 2 seconds). If an item still says “Needed”, click “Grant” next to it to finish that one.",
        computerUseWizardVerifyChecking: "Checking…",
        computerUseWizardGrantStepReturn: "Grant",
        computerUseWizardDoneBody:
          "Computer use is ready — the agent can now operate your desktop.",
        browserUseConnectionModeDescription:
          "Choose which browser the agent controls when it runs web tasks",
        browserUseConnectionModeLabel: "Browser connection",
        browserUseConnectionModeOptions: {
          autoConnect: "Reuse my Chrome",
          isolated: "Separate browser"
        },
        browserUseConnectionModeOptionHints: {
          autoConnect:
            "The agent drives the Chrome you already use on this computer. First enable remote debugging in Chrome at chrome://inspect/#remote-debugging. Changes apply the next time a browser session starts.",
          isolated:
            "Tutti launches a separate browser for the agent, leaving the Chrome you use day to day untouched. Changes apply the next time a browser session starts."
        },
        browserUseConnectionModeSaveFailed:
          "We couldn't update the browser connection setting right now.",
        agentDiagnosticsReportingLabel: "Targeted reporting",
        agentDiagnosticsReportingDescription:
          "When an environment problem is detected, send fuller diagnostics (CLI paths, endpoints, proxy address, error details) to help us debug. The account email is never sent.",
        languageDescription:
          "Applies to all open windows now and new windows after restart",
        languageLabel: "Language",
        languageOptions: {
          en: "English",
          zhCN: "Simplified Chinese"
        },
        localeSaveFailed: "We couldn't switch the app language right now.",
        captureShortcutDefaultPlaceholder: "Default: Cmd/Ctrl+Shift+S",
        captureShortcutDescription:
          "Global shortcut that starts a screen capture. Include Cmd, Ctrl, or Alt; clear to restore the default.",
        captureShortcutLabel: "Screenshot shortcut",
        preventSleepDescription: "Controls whether the system can enter sleep",
        preventSleepLabel: "Sleep prevention",
        preventSleepOptions: {
          always: "Always prevent sleep",
          never: "Allow computer sleep",
          whileAgentRunning: "Prevent sleep only while Agent runs"
        },
        preventSleepSaveFailed:
          "We couldn't update the sleep prevention setting right now.",
        updateChannelSaveFailed:
          "We couldn't update the release channel right now.",
        updatePolicySaveFailed: "We couldn't update the update mode right now.",
        versionLabel: "Desktop version"
      },
      deletedConversations: {
        allProjects: "All projects",
        clearFilters: "Clear filters",
        deleteAll: "Delete all",
        deleteAllCompleted: "Permanently deleted {{count}} conversations.",
        deleteAllConfirm: "Permanently delete all",
        deleteAllConfirmationLabel: "Confirmation phrase",
        deleteAllConfirmationPhrase: "permanently delete",
        deleteAllDescription:
          "This permanently deletes all {{count}} deleted conversations in this workspace, regardless of the current search or project filter. Type “{{phrase}}” to continue.",
        deleteAllTitle: "Permanently delete all conversations?",
        deleteAction: "Delete",
        deleteCompleted: "Conversation permanently deleted.",
        deleteDescription:
          "“{{title}}” will be permanently deleted and cannot be restored.",
        deleteTitle: "Permanently delete this conversation?",
        deleting: "Deleting…",
        deletingAll: "Deleting all…",
        emptyDescription:
          "Deleted conversations remain here until the automatic cleanup period ends.",
        emptyTitle: "No deleted conversations",
        legacyRestoreUnavailable:
          "This older record does not contain the complete conversation data required for restore.",
        incompleteRestoreUnavailable:
          "This conversation does not contain the complete data required for restore.",
        listLabel: "Deleted conversations",
        loadFailedDescription:
          "The deleted conversation list could not be loaded. Try again.",
        loadFailedTitle: "Couldn't load deleted conversations",
        loadingMore: "Loading more…",
        noResultsDescription:
          "Try another title or clear the current project filter.",
        noResultsTitle: "No matching conversations",
        permanentDelete: "Permanently delete",
        permanentDeleteFailed:
          "The conversations could not be permanently deleted. Finish active Agent work and try again.",
        projectFilterLabel: "Filter by project",
        removedProject: "{{project}} (removed)",
        restore: "Restore conversation",
        restoreCompleted: "Conversation restored.",
        restoreFailed: "The conversation could not be restored. Try again.",
        restoring: "Restoring…",
        retentionDays: "{{count}} days",
        retentionDescription:
          "Deleted conversations are permanently removed after this period. This setting applies to every workspace on this device.",
        retentionLabel: "Automatic cleanup",
        searchLabel: "Search deleted conversations by title",
        searchPlaceholder: "Search deleted conversations",
        title: "Deleted conversations",
        unscoped: "Chat (no project)",
        untitled: "Untitled conversation"
      },
      nav: {
        about: "About",
        apps: "Apps",
        sectionsLabel: "Settings sections",
        appearance: "Appearance",
        agent: "Agent",
        connection: "Connection",
        deletedConversations: "Trash",
        developer: "Developer",
        general: "General",
        lab: "Lab",
        model: "Model"
      },
      about: {
        appName: "Tutti",
        developerModeEnabled: "Developer mode is now on",
        githubAction: "GitHub",
        versionLabel: "Version",
        websiteAction: "Website"
      },
      account: {
        description: "Sign in to use your Tutti account on this device.",
        login: "Sign in",
        logout: "Sign out",
        refresh: "Refresh",
        reopenLogin: "Open sign-in again",
        signedOutTitle: "Not signed in",
        signingIn: "Signing in...",
        signingOut: "Signing out...",
        mobileRemote: {
          cancel: "Cancel pairing",
          confirming: "Confirming this phone...",
          copyPairingCode: "Copy pairing code",
          copyPairingCodeFailed: "Pairing code could not be copied.",
          description:
            "Pair a phone signed in to the same Tutti account, then use it to access Agent sessions on this computer.",
          empty: "No phones are paired with this computer.",
          errors: {
            list: "Paired phones could not be loaded.",
            revoke: "This phone could not be removed.",
            start: "Pairing could not be started.",
            status: "Pairing status could not be updated."
          },
          mobileDevice: "Mobile device",
          pairedDevices: "Paired phones",
          pairingCodeCopied: "Pairing code copied",
          qrAlt: "Mobile pairing QR code",
          qrError: "QR code unavailable",
          remove: "Remove",
          removing: "Removing...",
          revoked: "Removed",
          scanHint:
            "Open Tutti on your phone and scan this code. This code expires shortly and only works for your account.",
          start: "Pair a phone",
          starting: "Starting...",
          title: "Mobile remote access",
          waitingForScan: "Waiting for your phone to scan"
        }
      },
      apps: {
        appCatalogChannelDescription:
          "Choose whether App Center shows released apps or test versions.",
        appCatalogChannelLabel: "App source",
        appCatalogChannelOptions: {
          production: "Released",
          staging: "Test"
        },
        appCatalogChannelSaveFailed: "We couldn't switch the app source.",
        agents: {
          addAgent: "Add Agent",
          defaultModelLabel: "Default model",
          delete: "Delete",
          deleteConfirm: "Delete this Agent?",
          deleteFailed: "Couldn't delete the Agent — try again.",
          deleting: "Deleting...",
          description:
            "Choose an Agent Runtime, model, and instructions to create a reusable Agent.",
          edit: "Edit",
          editTitle: "Edit {{agent}}",
          editorDescription:
            "This configuration becomes one selectable Agent in new conversations.",
          emptyDescription:
            "Add an Agent, then choose its Agent Runtime, model, and instructions.",
          emptyTitle: "No custom Agents yet",
          ready: "Ready",
          harnessLabel: "Agent Runtime",
          harnessUnavailable: "Agent Runtime unavailable",
          advancedOptionsTitle: "Advanced options",
          callConditionsLabel: "Call conditions",
          callConditionsPlaceholder:
            "Use before a release decision\nUse when architecture risk is high",
          instructionsLabel: "Instructions",
          instructionsPlaceholder:
            "Describe how this Agent should approach its work.",
          loadFailed: "We couldn't load workspace Agents.",
          migrated: "Migrated from an earlier binding",
          modelPlanLabel: "Model plan",
          nameLabel: "Name",
          namePlaceholder: "Frontend reviewer",
          createModelPlanLink: "Create a model plan",
          noCompatiblePlansHint: "No compatible model plan yet.",
          noHarnesses: "No Agent Runtimes are available",
          noModelPlan: "Agent Runtime default models",
          onePerLine: "One entry per line",
          planDefaultModel: "Plan default",
          descriptionLabel: "Description",
          descriptionPlaceholder:
            "Describe this Agent's responsibilities and when to use it.",
          requiredFields: "Enter a name and choose an Agent Runtime.",
          retry: "Try again",
          save: "Save Agent",
          saveFailed:
            "Couldn't save the Agent — check the fields and try again.",
          saving: "Saving...",
          title: "Custom Agents"
        },
        automationRules: {
          addRule: "Add automation",
          allAgents: "All Agents",
          allowedToolsHint:
            "Select nothing to inherit the target Agent's tool configuration.",
          allowedToolsLabel: "Allowed tools",
          budgetDescription:
            "Limits apply independently to each source session. Zero uses the daemon safety default and is never unlimited.",
          budgetLabel: "Budget",
          budgetSummary: "{{runs}} runs · {{tokens}} tokens",
          chooseTargetAgent: "Choose a target Agent",
          delete: "Delete",
          deleteConfirm: "Delete this automation?",
          deleteFailed: "Couldn't delete the automation — try again.",
          deleting: "Deleting...",
          description:
            "When an Agent finishes or fails a task, automatically start a new session for a target Agent with the source session mentioned in the first message.",
          disabled: "Disabled",
          edit: "Edit",
          editTitle: "Edit {{rule}}",
          editorDescription:
            "A triggered rule launches a new session for the target Agent and @-mentions the event's source session alongside your prompt. New automations start disabled with conservative limits.",
          emptyDescription:
            "Add a rule when finished or failed Agent work should automatically launch a follow-up session.",
          emptyTitle: "No automation rules yet",
          enabled: "Enabled",
          enabledLabel: "Run automatically on matching task events",
          invalidBudget:
            "Enter non-negative whole numbers for both budget limits.",
          loadFailed: "We couldn't load automation rules.",
          maxRunsLabel: "Maximum runs per source session",
          maxTokensLabel: "Maximum total tokens per source session",
          nameLabel: "Name",
          namePlaceholder: "Completion follow-up",
          permissionModeDefault: "Use target Agent default",
          permissionModeLabel: "Permission mode",
          promptLabel: "Prompt",
          promptPlaceholder:
            "Describe the follow-up work the launched session should perform.",
          requiredFields: "Enter a name and choose a target Agent.",
          retry: "Try again",
          save: "Save automation",
          saveFailed:
            "Couldn't save the automation — check its target, permissions, and budget.",
          saving: "Saving...",
          sourceAgentLabel: "Source Agent",
          targetAgentLabel: "Target Agent",
          targetLabel: "Target",
          targetOptionsLoadFailed:
            "Couldn't load the target Agent's capability options.",
          targetOptionsLoading: "Loading target capability options...",
          title: "Automation rules",
          toolsEmpty:
            "No selectable tools for this target — the launched session keeps the target Agent's tool configuration.",
          triggerLabel: "Trigger",
          triggers: {
            onTaskComplete: "When a task completes",
            onTaskFailed: "When a task fails or is interrupted"
          }
        },
        modelPlans: {
          addModel: "Add model",
          addPlan: "Add plan",
          apiKey: "API key",
          baseUrl: "Base URL",
          defaultMarker: "Default",
          delete: "Delete",
          deleteBlockedDescription:
            "Rebind or disable the consumers below before deleting this plan.",
          deleteBlockedTitle:
            "This plan is still referenced and can't be deleted",
          deleteConfirm: "Delete this plan?",
          deleteFailed: "Couldn't delete — try again.",
          deleting: "Deleting...",
          description:
            "Configure model endpoints and available models for workspace Agents and apps",
          confirmModelRangeImpact: "Confirm impact and save",
          detect: "Test connection",
          detectFailed: "Couldn't run the connection check — try again.",
          detecting: "Checking...",
          duplicate: "Duplicate",
          duplicateFailed: "Couldn't duplicate — try again.",
          edit: "Edit",
          editTitle: "Edit {{plan}}",
          emptyDescription:
            "Click “Add plan”, then enter the API protocol, Base URL, API key, and available models",
          emptyTitle: "No model plans yet",
          enabled: "Enable {{plan}}",
          fetchModels: "Fetch models",
          fetchModelsEmpty:
            "The endpoint returned no models. You can still type a model ID manually.",
          fetchModelsFailed:
            "Couldn't fetch the model list — check the credentials and Base URL, then try again.",
          fetchModelsResult: "Fetched {{count}} selectable models",
          fetchingModels: "Fetching...",
          handoffConfigureAgent: "Set up an Agent",
          handoffDismiss: "Not now",
          handoffSavedHint: "Saved “{{plan}}” — no Agent is using it yet",
          hideApiKey: "Hide key",
          keepExistingKey: "Leave blank to keep the saved key",
          lastDetectedAt: "Checked {{time}}",
          loadFailed: "We couldn't load model plans.",
          modelCount: "{{count}} models",
          modelId: "Model ID",
          modelPickerEmpty: "No matching models.",
          modelPickerPlaceholder: "Select or type a model ID",
          modelPickerSearchPlaceholder: "Search model IDs or names",
          modelPickerUseCustom: "Use “{{model}}”",
          nativeLoginHint:
            "This plan uses the existing Codex or Claude Code login on this device. Sign in from Agent settings if needed, then run the connection check; no API key or Base URL is stored in this plan.",
          modelRangeImpactDescription:
            "These consumers may use the changed model range on their next call. Review the impact, then confirm to save; running calls are unchanged.",
          modelRangeImpactTitle: "Review affected consumers",
          models: "Models",
          nameLabel: "Name",
          namePlaceholder: "My model plan",
          neverDetected: "Not checked yet",
          protocolLabel: "API protocol",
          protocols: {
            anthropic: "Anthropic-compatible",
            openai: "OpenAI-compatible"
          },
          referenceKinds: {
            agentTarget: "Agent",
            modelPolicy: "Model policy",
            workspaceAgent: "Workspace agent",
            workspaceApp: "App"
          },
          removeModel: "Remove model",
          setDefaultModel: "Set {{model}} as the default model",
          requiredFieldsMissing:
            "Enter a name and model. Endpoint plans also require an API key and Base URL.",
          save: "Save",
          saveFailed: "Couldn't save — try again.",
          saving: "Saving...",
          showApiKey: "Show key",
          statusLabels: {
            detectionFailed: "Check failed",
            disabled: "Disabled",
            ready: "Ready",
            undetected: "Not checked"
          },
          templateGroups: {
            codingPlan: {
              guidance:
                "Use the endpoint and key from a coding plan subscription, such as a Claude coding plan.",
              label: "Coding plan"
            },
            custom: {
              guidance:
                "Enter the Base URL, API key, and models for an OpenAI- or Anthropic-compatible endpoint.",
              label: "Model endpoint"
            },
            domestic: {
              guidance:
                "Connect domestic model providers such as DeepSeek, MiniMax, or MiMo.",
              label: "Domestic models"
            },
            officialSubscription: {
              guidance:
                "Connect an official API subscription directly with the provider's key.",
              label: "Official subscription"
            },
            relay: {
              guidance:
                "Use a relay or proxy service endpoint that fronts one or more providers.",
              label: "Relay service"
            }
          },
          title: "Model plans",
          toggleFailed: "Couldn't update the plan state — try again.",
          unusedByAgents: "Not used by any Agent"
        }
      },
      developer: {
        actionsLabel: "Actions",
        analyticsDebugDescription:
          "Shows a floating panel with local analytics events",
        analyticsDebugLabel: "Analytics event panel",
        clearConversationHistory: "Clear all conversations",
        clearConversationHistoryConfirm:
          "Delete all agent conversation history in this workspace? This cannot be undone.",
        clearLogs: "Clear logs",
        clearingConversationHistory: "Clearing...",
        clearingLogs: "Clearing...",
        conversationHistoryCleared: "Cleared {{count}} conversations.",
        conversationHistoryClearFailed:
          "We couldn't clear conversation history right now.",
        daemonLogLabel: "Daemon log",
        desktopLogLabel: "Desktop log",
        exportLogs: "Export logs",
        exportLogsBasicDiagnostics: "Basic diagnostics (recommended)",
        exportLogsConversationIssue: "Conversation issue...",
        exportLogsEnvironmentIssue: "Environment issue",
        exportLogsDialogTitle: "Export Logs",
        exportLogsFileType: "Zip Archive",
        exportingLogs: "Exporting...",
        fileDefaultOpenerActionLabel: "Default opener for .{{extension}}",
        fileDefaultOpenerExtensionLabel: "File extension",
        fileDefaultOpenerExtensionPlaceholder: "html",
        fileDefaultOpenerNewActionLabel: "New default opener",
        fileDefaultOpenerOptions: {
          appBrowser: "Built-in browser",
          defaultBrowser: "Default browser",
          fileViewer: "File viewer",
          system: "System default"
        },
        fileDefaultOpenersDescription:
          "Choose what opens first when a workspace file is activated by extension.",
        fileDefaultOpenersLabel: "Default file openers",
        labVisibilityDescription:
          "Shows experimental controls in a separate Settings tab.",
        labVisibilityLabel: "Show Lab tab",
        logMissing: "No file yet",
        logOpenFailed: "We couldn't open that log path right now.",
        logsCleared: "Cleared {{count}} log files ({{size}}).",
        logsClearFailed: "We couldn't clear local logs right now.",
        logsDirectoryLabel: "Log directory",
        logsExported: "Exported {{count}} log files to {{path}}.",
        logsExportFailed: "We couldn't export local logs right now.",
        logsLoadFailed: "We couldn't load local log details right now.",
        qwenAgentDescription:
          "Show Qwen Code across Tutti. Disabled by default while Agent Extensions are in preview.",
        qwenAgentLabel: "Enable Qwen Code Agent",
        grokAgentDescription:
          "Load the signed Grok Build Agent Extension and expose it in AgentGUI.",
        grokAgentLabel: "Enable Grok Build Agent",
        logsSizeLabel: "Log size",
        logsSummary: "{{count}} files, {{size}} total",
        logsTitle: "Logs",
        mobileRemoteAccessSettingsDescription:
          "Allow paired phones to connect to this computer and show the related Connection settings.",
        mobileRemoteAccessSettingsLabel: "Enable mobile remote access",
        mobileRemoteAccessSettingsSaveFailed:
          "We couldn't update mobile remote access.",
        openDaemonLog: "Open daemon log",
        openDesktopLog: "Open desktop log",
        openLogsDirectory: "Open logs folder",
        addFileDefaultOpener: "Add",
        agentSessionRecordingDescription:
          "Show the developer entry for recording and replaying sessions on Agent Home.",
        agentSessionRecordingLabel: "Agent session recording",
        agentSideConversationDescription:
          "Enable /side, transient Side conversations, and the text-selection action toolbar in Agent conversations.",
        agentSideConversationLabel: "Side conversations",
        codexSaverModeDescription:
          "Show a remembered Codex composer switch that delegates suitable subtasks to Luna Max.",
        codexSaverModeLabel: "Codex saver mode",
        rtkSaverModeDescription:
          "Show a remembered RTK switch for every Agent. Tutti includes RTK and copies it only into enabled sessions without a global install.",
        rtkSaverModeLabel: "RTK saver mode",
        removeFileDefaultOpener: "Remove .{{extension}}",
        releaseChannelDescription:
          "Choose stable release updates, or opt in to preview builds for internal verification.",
        releaseChannelLabel: "Release channel",
        referenceProvenanceFilterDescription:
          "Enable Agent source filtering in Agent conversation reference pickers.",
        referenceProvenanceFilterLabel: "Agent source filter",
        releaseChannelOptions: {
          rc: "Preview",
          stable: "Stable"
        },
        showAppDeveloperSourcesDescription:
          "Show each app's authors and GitHub source inside App Center cards.",
        showAppDeveloperSourcesLabel: "Show app authors and source",
        showAppDeveloperSourcesSaveFailed:
          "We couldn't update App Center source display.",
        visibilityDescription:
          "Hide this panel from settings. Tap the version number in About seven times to bring it back",
        visibilityLabel: "Show developer panel"
      },
      lab: {
        backLabel: "Back",
        automationRulesDescription:
          "Shows Automation Rule configuration and session overrides.",
        automationRulesLabel: "Automation Rules",
        conversationActivityViewDescription:
          "Shows the Activity View for conversations in the Agent sidebar.",
        conversationActivityViewLabel: "Conversation Activity View",
        connectorsDescription:
          "Shows Connectors in Agent settings and the Agent composer.",
        connectorsLabel: "Connectors",
        clearShortcutLabel: "Clear {{label}}",
        newAgentConversationShortcutLabel: "New Agent conversation",
        newSameTypeWindowShortcutLabel: "New same-type window",
        preferencesSaveFailed: "We couldn't update Lab preferences.",
        previewAgentsDescription:
          "Show agent integrations that Tutti is still testing and validating.",
        previewAgentsLabel: "Early access agent integrations",
        shortcutUnbound: "Unbound",
        tuttiModeDescription:
          "Shows the Tutti Mode switch and /tutti command in Agent conversations.",
        tuttiModeLabel: "Tutti Mode",
        workbenchShortcutsDescription:
          "Enables configurable workbench shortcut actions.",
        workbenchShortcutsLabel: "Workbench shortcuts",
        workbenchShortcutsManageLabel: "Configure keyboard shortcuts"
      },
      title: "Settings",
      trigger: "Settings"
    },
    workbenchDesktop: {
      closeGuard: {
        cancel: "Cancel",
        confirm: "Terminate terminal",
        description:
          "This terminal still has running work. Terminating it will stop the session.",
        title: "Terminate terminal?"
      },
      windowCloseGuard: {
        cancel: "Keep window open",
        confirm: "Close window",
        description:
          "This window still has running work. Closing it will dismiss the room while background work may continue.",
        title: "Close this window?"
      },
      windowControls: {
        close: "Close",
        maximize: "Maximize",
        minimize: "Minimize",
        restore: "Restore"
      },
      nodes: {
        agent: "Agent",
        appCenter: "Apps",
        appWebview: "Workspace app",
        browser: "Browser",
        files: "Files",
        imageFile: "Image file",
        issues: "Issues",
        textFile: "Text file",
        terminal: "Terminal"
      },
      filePreview: {
        edit: "Edit",
        loading: "Loading...",
        preview: "Preview",
        revert: "Revert",
        save: "Save",
        saved: "Saved",
        saveFailed: "Unable to save",
        saving: "Saving...",
        unsaved: "Unsaved changes",
        unsupportedFallback:
          "Preview is not supported yet. Opening with your local app."
      },
      filesLaunch: {
        openFailedDescription:
          "The referenced file or folder could not be found at its original location.",
        openFailedTitle: "File or folder no longer exists"
      },
      agentProviders: {
        checking: "Checking local CLI status...",
        comingSoon: "Coming soon",
        install: "Connect",
        installFailed: "Connection failed",
        installFailedDescription:
          "Unable to connect the local agent right now. Try again in a moment.",
        installFailedMissingRuntime:
          "The local agent executable could not be found. Check that it is installed correctly.",
        installFailedOutdatedLocalAgent:
          "An older local Agent was detected, but automatic upgrade failed.",
        installFailedTimedOut: "Connection timed out. Try again in a moment.",
        installUnavailableInRegion: "Claude isn't available in this region.",
        installRequired: "Connect the local agent to continue",
        installing: "Connecting",
        login: "Sign in",
        loginFailed: "Sign-in failed",
        updateFailed: "Update failed",
        updateFailedDescription:
          "Unable to update the local agent right now. Try again in a moment.",
        updateFailedTimedOut: "Update timed out. Try again in a moment.",
        loginRequired: "Sign in to the local CLI to use this agent",
        manageActionChoose: "Choose",
        manageActionConnect: "Connect",
        manageActionLogin: "Sign in",
        manageActionOpeningLogin: "Opening...",
        manageActionUnavailableTooltip:
          "No setup action is available for this agent right now.",
        manageColumnAction: "Action",
        manageColumnAgent: "Agent",
        manageColumnConfig: "Configuration",
        manageColumnConnection: "Connection status",
        manageConfigDetected: "Local configuration detected",
        manageConfigMissing: "No local configuration detected",
        manageProviderClaudeCode: "Claude Code",
        manageProviderCodex: "Codex",
        manageProviderCursor: "Cursor",
        manageProviderNexight: "Tutti Agent",
        manageProviderOpenClaw: "OpenClaw",
        manageProviderOpenCode: "Open Code",
        manageProviderTutti: "Tutti",
        manageProviderTuttiAgent: "Tutti Agent",
        manageStatusAuthRequired: "Sign-in required",
        manageStatusAvailable: "Available to connect",
        manageStatusChecking: "Checking",
        manageStatusConfigured: "Credentials configured",
        manageStatusConnected: "Connected",
        manageStatusSelectionRequired: "Multiple installs — choose one",
        manageStatusTemporarilyUnsupported: "Not supported yet",
        manageStatusUnknown: "Status unavailable",
        manageStatusUnsupported: "Unsupported",
        manageTitle: "Manage Agents",
        manageUnsupportedTooltip: "This local agent runtime is not supported.",
        refresh: "Re-check",
        unknown: "Unable to confirm local CLI status — refresh to re-check"
      },
      launchpad: {
        agentUnavailable: "Unavailable",
        appUnavailable: "Unavailable",
        clearSearch: "Clear search",
        close: "Close Launchpad",
        dockLabel: "Launchpad",
        empty: "No matching apps or agents",
        pageDot: "Page {{page}} of {{pageCount}}",
        pages: "Launchpad pages",
        searchPlaceholder: "Search",
        unavailableItem: "{{title}}, {{reason}}"
      },
      missionControl: {
        layoutShortcutDefault: "Ctrl + 2",
        layoutShortcutMac: "Cmd + 2",
        layoutTrigger: "Quick layout",
        unavailableTrigger: "Available when multiple windows exist",
        unlockLayoutTrigger: "Unlock layout"
      }
    }
  },
  errors: {
    daemon_unavailable: "The local runtime is unavailable right now.",
    electron_debug_required:
      "This action is only available in Electron. Please switch back to desktop debugging for it.",
    invalid_request: {
      default: "That request could not be completed.",
      empty_body: "The request body was missing.",
      entry_already_exists: "That file or folder already exists at this path.",
      invalid_entry_kind: "That file action used an unsupported entry type.",
      invalid_path: "That path is invalid.",
      invalid_upload_source:
        "One or more upload sources are invalid or unavailable.",
      invalid_workbench_snapshot:
        "That workbench state could not be saved because the snapshot is invalid.",
      agent: {
        prompt_image_unsupported: "This agent does not support image input yet."
      },
      malformed_request: "We couldn't understand that request.",
      missing_workspace_id: "Choose a workspace before trying again.",
      missing_workspace_name: "Enter a workspace name to continue.",
      path_escapes_root: "That path points outside the workspace root.",
      root_delete_forbidden: "The workspace root folder cannot be deleted.",
      workspace_app_icon_invalid:
        "Choose a PNG, JPG, or WebP image under 5 MB.",
      workspace_app_icon_replace_forbidden:
        "Only generated apps can replace their icon.",
      workspace_app_package_exists: "This app version already exists."
    },
    method_not_allowed: "That action is not available for this request.",
    logger_file_unavailable: "The local logger is temporarily unavailable.",
    managed_process_exited: "The local runtime stopped unexpectedly.",
    managed_process_stderr: "The local runtime reported an internal error.",
    node_runtime_broken:
      "The Node.js runtime used by npm is broken. Check your terminal Node/npm setup, then try again.",
    workspace_app_launch_requires_retry:
      "This app failed to start. Click Retry before opening it.",
    preview_file_too_large: "This file is too large to preview here.",
    service_unavailable: {
      default: "That service is temporarily unavailable.",
      workspace_file_service_unavailable:
        "Workspace files are temporarily unavailable.",
      workspace_service_unavailable: "Workspaces are temporarily unavailable.",
      workspace_workbench_service_unavailable:
        "The workspace workbench is temporarily unavailable."
    },
    transport_connect_failed: "We couldn't connect to the local runtime.",
    transport_request_failed:
      "An unexpected service error occurred. Please try again.",
    transport_timeout: "That desktop request timed out.",
    workspace_app_factory_publish_failed:
      "The app draft did not pass its pre-publish check. Fix it from App Center before publishing.",
    workspace_file_not_found:
      "That file or folder could not be found in the workspace.",
    workspace_not_found: "That workspace could not be found.",
    workspace_operation_failed: {
      default: "We couldn't finish that workspace action right now.",
      acp_adapter_version_mismatch:
        "The local agent adapter is unavailable or version-mismatched. Reconnect the agent from the dock, then try again."
    }
  }
} as const;
