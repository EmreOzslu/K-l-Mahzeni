# Jet publisher admission and ownership

Keep **one shared queue file** per coordinator (on a single trusted publishing
machine, outside worktrees). Reuse the existing local serial queue:
```sh
python3 tools/repo_excellence/serial_queue.py --queue /tmp/ash-queue.json add origin/dot/task
python3 tools/repo_excellence/serial_queue.py --queue /tmp/ash-queue.json --check-remote verify-next
python3 tools/jet/queue_gate.py admission --queue /tmp/ash-queue.json
```
Only the queue head can pass. The final read revalidates actual remote refs,
the exact candidate commit/tree and parent order, the mandatory test receipts,
source paths and claim preservation. It produces no push authorization: the
single existing publisher must recheck live main/branch/locks immediately
before its normal guarded publication. Never force push or release claims here.
Record publication via the existing queue's `record-merged` operation only
after an independently verified remote main; then the next ticket can proceed.
Local queue storage and test receipts remain trusted coordinator inputs, not
cryptographic attestations or a cross-host distributed lock.

For isolated branch/worktree ownership:
```sh
python3 tools/jet/queue_gate.py ownership origin/dot/task --agent dot
python3 tools/jet/queue_gate.py --repo /path/to/isolated/worktree ownership dot/task --agent dot --worktree
```
Use the exact agent name from claims.json. Unclaimed paths, another agent's
claimed paths, ambiguous merge/suffix and wrong or detached worktrees block;
`--worktree` also checks staged, unstaged and non-ignored untracked paths.
The existing hybrid guard is authoritative; this adapter does not create,
change, or release claims.
