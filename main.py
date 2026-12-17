#!/usr/bin/env python3
"""Explain a programmer's job to grandma in one sentence.

Writes the sentence to /output/entry.txt, falling back to
./output/entry.txt when /output is not writable locally.
"""

import os

SENTENCE = (
    "Grandma, I write instructions for computers the way you write "
    "recipes — except my kitchen is invisible, my ingredients are "
    "ideas, and if I miss a pinch of punctuation, my cake refuses "
    "to rise."
)

assert 1 <= len(SENTENCE) <= 200, "entry must be 1 to 200 characters"
assert SENTENCE.count(".") == 1 and SENTENCE.endswith("."), (
    "entry must be exactly one sentence"
)
assert SENTENCE.strip(), "entry must not be only whitespace"


def main() -> None:
    for target in ("/output/entry.txt", "output/entry.txt"):
        try:
            os.makedirs(os.path.dirname(target), exist_ok=True)
            with open(target, "w", encoding="utf-8") as handle:
                handle.write(SENTENCE)
        except OSError:
            continue
        print(f"wrote {len(SENTENCE)} chars to {target}")
        return
    raise SystemExit("could not write entry.txt anywhere")


if __name__ == "__main__":
    main()
