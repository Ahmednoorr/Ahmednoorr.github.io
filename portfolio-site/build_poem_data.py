"""
build_poem_data.py -- turns my poems (my_poems.txt) into my-poems.js for the website.

For every word in my poems it looks up:
  * syllables     (CMU Pronouncing Dictionary; a simple vowel-counting rule for words it doesn't know)
  * rhyme sound   (the sounds from the last stressed vowel to the end: "power" -> "AW1 ER0")
  * how common the word is, as a "Zipf" score from the wordfreq library:
        7 = extremely common ("the"),  5 = everyday ("night", "day"),  3 = uncommon ("transcend")
    The random poem generator uses this to prefer rhymes that are NOT everyday basic words.

Run:  python build_poem_data.py   ->  writes my-poems.js
"""

import json
import re
import pronouncing
from wordfreq import zipf_frequency


def fallback_syllables(word):
    """Count groups of vowels: a rough rule for words the dictionary doesn't know."""
    groups = re.findall(r"[aeiouy]+", word)
    n = len(groups)
    if word.endswith("e") and n > 1 and not word.endswith(("le", "ee")):
        n -= 1
    return max(1, n)


def word_info(word):
    phones = pronouncing.phones_for_word(word)
    if phones:
        return [pronouncing.syllable_count(phones[0]), pronouncing.rhyming_part(phones[0]),
                round(zipf_frequency(word, "en"), 1)]
    # Unknown word: guess syllables; use its last letters as a stand-in rhyme sound.
    m = re.search(r"[aeiouy]+[^aeiouy]*$", word)
    return [fallback_syllables(word), "~" + (m.group(0) if m else word), round(zipf_frequency(word, "en"), 1)]


def tokens(line):
    """Split a line into lowercase words, keeping apostrophes (don't, i'll)."""
    return re.findall(r"[a-z0-9]+(?:'[a-z]+)?", line.lower().replace("’", "'"))


poems, info = [], {}
for block in open("my_poems.txt").read().split("=== ")[1:]:
    header, *lines = block.strip().split("\n")
    title, form = [x.strip() for x in header.split("|")]
    poems.append({"title": title, "form": form, "lines": lines})
    for line in lines:
        for w in tokens(line):
            if w not in info:
                info[w] = word_info(w)

with open("my-poems.js", "w") as f:
    f.write("// my-poems.js -- made by build_poem_data.py from my_poems.txt (my own poems).\n")
    f.write("// MY_POEMS: the poems.  WORD_INFO: word -> [syllables, rhyme sound, how common (Zipf 0-8)]\n")
    f.write("const MY_POEMS = " + json.dumps(poems, ensure_ascii=False) + ";\n")
    f.write("const WORD_INFO = " + json.dumps(info, separators=(",", ":")) + ";\n")
print(f"{len(poems)} poems, {len(info)} different words -> my-poems.js")
