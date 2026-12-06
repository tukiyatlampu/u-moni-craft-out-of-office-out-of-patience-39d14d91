# Test results

Local run, 2026-12-06 (Node v24.22.1), zero errors:

```text
$ MAKEFUN_OUTPUT_DIR=/tmp/ooo/out1 node main.ts
Wrote 126 characters to /tmp/ooo/out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/ooo/out2 node main.ts
Wrote 126 characters to /tmp/ooo/out2/entry.txt
$ cmp /tmp/ooo/out1/entry.txt /tmp/ooo/out2/entry.txt
BYTE-IDENTICAL
$ stat -c '%a %s' /tmp/ooo/out1/entry.txt
644 126
$ cat /tmp/ooo/out1/entry.txt
Thank you for your message. I am out of office. Your prompt has been forwarded to the printer, which has jammed in solidarity.
```

Checks verified:

- Two runs byte-identical (deterministic), mode 0644, 126 bytes.
- Gate: 126 characters is inside 1–160; single line; not
  whitespace-only.
- Brief: auto-reply opening, three beats, punchline on the last
  words (validated in code; the program throws before writing if any
  check fails).
