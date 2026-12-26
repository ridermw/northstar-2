# Starting a Northstar II sprint

From the repository root on macOS or Linux, choose **one** command. Review [the objective and publication permissions](Session-Prompt.md) first. Start with a clean checkout and no other agent editing it.

```sh
python3 tools/sprint.py opencode
```

```sh
python3 tools/sprint.py copilot
```

Append `--dry-run` to preview the settings without starting a session. Use `--resume` after interruption to reuse the saved deadline and file checkpoints in a fresh CLI invocation. The launcher refuses to replace a live time window. For a genuinely new sprint after an earlier one, archive `.local/sprint/` once all prior work has stopped.

* OpenCode requests `github-copilot/gpt-6.3-astra#max` in a standalone server. `--auto` broadly approves permissions except explicit denials. It does not force continuation. Add `--persistent` only if your current model selector lists that variant. It was absent at the last check.
* Copilot requests `gpt-6.3-astra` at `max`, `--autopilot` and a 200-continuation ceiling. Confirm model and effort availability in `/model` before leaving. The launcher uses `--assisted-approval` to review tool requests instead of unconditionally granting every tool. This can deny work and is not a security boundary. Use `/autopilot` for interactive objectives if supported. No `/goal` skill is required.

These are broad permissions. Use a trusted checkout with limited credentials. Keep the computer awake and the terminal running. The eight-hour limit is a ceiling, not a guarantee of runtime. The launcher stops its local process group at the deadline. Detached services, remote builds and separately scheduled work can outlive it. The agent must finish or cancel those before cutoff. Neither command provisions resources or changes global CLI settings by itself.
