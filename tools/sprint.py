"""Launch one bounded Northstar session from the checked-out prompt."""

import argparse
from datetime import datetime, timezone
import os
from pathlib import Path
import signal
import subprocess
import time


def utc(seconds):
    return datetime.fromtimestamp(seconds, timezone.utc).isoformat(timespec='seconds')


def supervise(command, deadline):
    process = subprocess.Popen(command, start_new_session=True)
    try:
        while (left := deadline - time.time()) > 0:
            try:
                return process.wait(timeout=min(left, 10))
            except subprocess.TimeoutExpired:
                continue
        print('Sprint deadline reached.', flush=True)
        return 124
    finally:
        if process.poll() is None:
            try:
                os.killpg(process.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            process.wait()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cli', choices=['opencode', 'copilot'])
    parser.add_argument('--persistent', action='store_true', help='OpenCode only, if advertised')
    parser.add_argument('--resume', action='store_true')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    os.chdir(Path(__file__).resolve().parents[1])
    prompt = Path('docs/Session-Prompt.md').read_text(encoding='utf-8')
    if args.cli == 'opencode':
        variant = 'persistent' if args.persistent else 'max'
        command = ['opencode', 'run', '--standalone', '--model',
                   'github-copilot/gpt-6.3-astra#' + variant, '--auto',
                   '--title', 'Northstar II production sprint']
    else:
        if args.persistent:
            parser.error('--persistent requires OpenCode')
        command = ['copilot', '--model', 'gpt-6.3-astra', '--reasoning-effort', 'max',
                   '--autopilot', '--max-autopilot-continues', '200', '--assisted-approval', '-p']

    clock = Path('.local/sprint/start.utc')
    if args.resume and not clock.exists():
        parser.error('No saved sprint start time')
    start = int(clock.read_text()) if args.resume else int(time.time())
    deadline = start + 8 * 3600
    if time.time() >= deadline:
        parser.error('This sprint has expired')
    timing = (f'Original start: {utc(start)}. Begin integration: {utc(deadline - 2700)}. '
              f'Hard stop: {utc(deadline)}. Do not reset these times.')
    print(command, timing, flush=True)
    if args.dry_run:
        return 0
    if not args.resume:
        clock.parent.mkdir(parents=True, exist_ok=True)
        try:
            with clock.open('x') as f:
                f.write(str(start))
        except FileExistsError:
            parser.error('Sprint clock exists. See docs/Launch.md before resuming.')
    else:
        timing += ' Resume from .local/sprint/ checkpoints.'
    return supervise([*command, timing + '\n\n' + prompt], deadline)


if __name__ == '__main__':
    raise SystemExit(main())
