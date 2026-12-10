"""
vocab.py -- the words our haiku can be made from.

Every word comes with three facts:
    syllables : how many syllables it has (we counted these by hand)
    pos       : its "part of speech" (what job the word does in a sentence)
    theme     : which island theme it belongs to ("general" = fits any theme)

Parts of speech we use:
    DET  = determiner  (the, a)          -> points at a noun
    ADJ  = adjective   (cold, quiet)     -> describes a noun
    NOUN = noun        (snow, moon)      -> a thing
    VERB = verb        (falls, glows)    -> an action
    PREP = preposition (in, beneath)     -> shows where something is
    ADV  = adverb      (softly, still)   -> describes how an action happens
"""

# (word, syllables, part of speech, theme)
# Syllable counts come from the CMU Pronouncing Dictionary (see build_words.py in my portfolio repo).
WORDS = [
    # ---------- general ----------
    ("the", 1, "DET", "general"), ("a", 1, "DET", "general"), ("each", 1, "DET", "general"),
    ("one", 1, "DET", "general"), ("some", 1, "DET", "general"), ("every", 3, "DET", "general"),
    ("no", 1, "DET", "general"), ("this", 1, "DET", "general"), ("in", 1, "PREP", "general"),
    ("on", 1, "PREP", "general"), ("through", 1, "PREP", "general"), ("with", 1, "PREP", "general"),
    ("beneath", 2, "PREP", "general"), ("above", 2, "PREP", "general"), ("across", 2, "PREP", "general"),
    ("under", 2, "PREP", "general"), ("over", 2, "PREP", "general"), ("into", 2, "PREP", "general"),
    ("among", 2, "PREP", "general"), ("beside", 2, "PREP", "general"), ("along", 2, "PREP", "general"),
    ("near", 1, "PREP", "general"), ("still", 1, "ADV", "general"), ("now", 1, "ADV", "general"),
    ("slowly", 2, "ADV", "general"), ("softly", 2, "ADV", "general"), ("gently", 2, "ADV", "general"),
    ("again", 2, "ADV", "general"), ("alone", 2, "ADV", "general"), ("away", 2, "ADV", "general"),
    ("once", 1, "ADV", "general"), ("almost", 2, "ADV", "general"), ("old", 1, "ADJ", "general"),
    ("small", 1, "ADJ", "general"), ("pale", 1, "ADJ", "general"), ("gray", 1, "ADJ", "general"),
    ("soft", 1, "ADJ", "general"), ("quiet", 2, "ADJ", "general"), ("silent", 2, "ADJ", "general"),
    ("golden", 2, "ADJ", "general"), ("lonely", 2, "ADJ", "general"), ("empty", 2, "ADJ", "general"),
    ("distant", 2, "ADJ", "general"), ("gentle", 2, "ADJ", "general"), ("hidden", 2, "ADJ", "general"),
    ("faint", 1, "ADJ", "general"), ("narrow", 2, "ADJ", "general"), ("tired", 2, "ADJ", "general"),
    ("bare", 1, "ADJ", "general"), ("broken", 2, "ADJ", "general"), ("thin", 1, "ADJ", "general"),
    ("wide", 1, "ADJ", "general"), ("wild", 1, "ADJ", "general"), ("deep", 1, "ADJ", "general"),
    ("clear", 1, "ADJ", "general"), ("dim", 1, "ADJ", "general"), ("slow", 1, "ADJ", "general"),
    ("sudden", 2, "ADJ", "general"), ("open", 2, "ADJ", "general"), ("ancient", 2, "ADJ", "general"),
    ("patient", 2, "ADJ", "general"), ("restless", 2, "ADJ", "general"), ("weightless", 2, "ADJ", "general"),
    ("fragile", 2, "ADJ", "general"), ("humble", 2, "ADJ", "general"), ("crooked", 2, "ADJ", "general"),
    ("worn", 1, "ADJ", "general"), ("light", 1, "NOUN", "general"), ("wind", 1, "NOUN", "general"),
    ("sky", 1, "NOUN", "general"), ("path", 1, "NOUN", "general"), ("heart", 1, "NOUN", "general"),
    ("shadow", 2, "NOUN", "general"), ("morning", 2, "NOUN", "general"), ("silence", 2, "NOUN", "general"),
    ("river", 2, "NOUN", "general"), ("stone", 1, "NOUN", "general"), ("window", 2, "NOUN", "general"),
    ("road", 1, "NOUN", "general"), ("dust", 1, "NOUN", "general"), ("mountain", 2, "NOUN", "general"),
    ("cloud", 1, "NOUN", "general"), ("field", 1, "NOUN", "general"), ("bird", 1, "NOUN", "general"),
    ("door", 1, "NOUN", "general"), ("hill", 1, "NOUN", "general"), ("valley", 2, "NOUN", "general"),
    ("smoke", 1, "NOUN", "general"), ("bell", 1, "NOUN", "general"), ("song", 1, "NOUN", "general"),
    ("voice", 1, "NOUN", "general"), ("evening", 2, "NOUN", "general"), ("garden", 2, "NOUN", "general"),
    ("bridge", 1, "NOUN", "general"), ("temple", 2, "NOUN", "general"), ("pond", 1, "NOUN", "general"),
    ("frog", 1, "NOUN", "general"), ("crow", 1, "NOUN", "general"), ("heron", 2, "NOUN", "general"),
    ("moth", 1, "NOUN", "general"), ("cricket", 2, "NOUN", "general"), ("cat", 1, "NOUN", "general"),
    ("fox", 1, "NOUN", "general"), ("deer", 1, "NOUN", "general"), ("pine", 1, "NOUN", "general"),
    ("willow", 2, "NOUN", "general"), ("moss", 1, "NOUN", "general"), ("reed", 1, "NOUN", "general"),
    ("lake", 1, "NOUN", "general"), ("ripple", 2, "NOUN", "general"), ("mist", 1, "NOUN", "general"),
    ("echo", 2, "NOUN", "general"), ("footstep", 2, "NOUN", "general"), ("teacup", 2, "NOUN", "general"),
    ("kettle", 2, "NOUN", "general"), ("roof", 1, "NOUN", "general"), ("fence", 1, "NOUN", "general"),
    ("gate", 1, "NOUN", "general"), ("well", 1, "NOUN", "general"), ("rooftop", 2, "NOUN", "general"),
    ("branch", 1, "NOUN", "general"), ("twig", 1, "NOUN", "general"), ("root", 1, "NOUN", "general"),
    ("breeze", 1, "NOUN", "general"), ("dawn", 1, "NOUN", "general"), ("dusk", 1, "NOUN", "general"),
    ("moon", 1, "NOUN", "general"), ("star", 1, "NOUN", "general"), ("sparrow", 2, "NOUN", "general"),
    ("feather", 2, "NOUN", "general"), ("falls", 1, "VERB", "general"), ("drifts", 1, "VERB", "general"),
    ("sleeps", 1, "VERB", "general"), ("waits", 1, "VERB", "general"), ("sings", 1, "VERB", "general"),
    ("fades", 1, "VERB", "general"), ("whispers", 2, "VERB", "general"), ("wanders", 2, "VERB", "general"),
    ("returns", 2, "VERB", "general"), ("rests", 1, "VERB", "general"), ("turns", 1, "VERB", "general"),
    ("calls", 1, "VERB", "general"), ("leans", 1, "VERB", "general"), ("settles", 2, "VERB", "general"),
    ("trembles", 2, "VERB", "general"), ("breathes", 1, "VERB", "general"), ("lingers", 2, "VERB", "general"),
    ("listens", 2, "VERB", "general"), ("hides", 1, "VERB", "general"), ("floats", 1, "VERB", "general"),
    ("bends", 1, "VERB", "general"), ("sways", 1, "VERB", "general"), ("glows", 1, "VERB", "general"),
    ("flickers", 2, "VERB", "general"), ("echoes", 2, "VERB", "general"), ("passes", 2, "VERB", "general"),
    ("rises", 2, "VERB", "general"), ("sinks", 1, "VERB", "general"), ("spills", 1, "VERB", "general"),
    ("shakes", 1, "VERB", "general"), ("stirs", 1, "VERB", "general"), ("bows", 1, "VERB", "general"),
    # ---------- winter ----------
    ("cold", 1, "ADJ", "winter"), ("white", 1, "ADJ", "winter"), ("frozen", 2, "ADJ", "winter"),
    ("icy", 2, "ADJ", "winter"), ("bitter", 2, "ADJ", "winter"), ("frosty", 2, "ADJ", "winter"),
    ("bleak", 1, "ADJ", "winter"), ("silver", 2, "ADJ", "winter"), ("hushed", 1, "ADJ", "winter"),
    ("snow", 1, "NOUN", "winter"), ("frost", 1, "NOUN", "winter"), ("ice", 1, "NOUN", "winter"),
    ("snowflake", 2, "NOUN", "winter"), ("winter", 2, "NOUN", "winter"), ("blizzard", 2, "NOUN", "winter"),
    ("icicle", 3, "NOUN", "winter"), ("sleet", 1, "NOUN", "winter"), ("hearth", 1, "NOUN", "winter"),
    ("chimney", 2, "NOUN", "winter"), ("mitten", 2, "NOUN", "winter"), ("fire", 2, "NOUN", "winter"),
    ("candle", 2, "NOUN", "winter"), ("solstice", 2, "NOUN", "winter"), ("snowdrift", 2, "NOUN", "winter"),
    ("sled", 1, "NOUN", "winter"), ("owl", 1, "NOUN", "winter"), ("evergreen", 3, "NOUN", "winter"),
    ("scarf", 1, "NOUN", "winter"), ("snowman", 2, "NOUN", "winter"), ("cabin", 2, "NOUN", "winter"),
    ("frostbite", 2, "NOUN", "winter"), ("hailstone", 2, "NOUN", "winter"), ("glacier", 2, "NOUN", "winter"),
    ("melts", 1, "VERB", "winter"), ("freezes", 2, "VERB", "winter"), ("shivers", 2, "VERB", "winter"),
    ("crackles", 2, "VERB", "winter"), ("glistens", 2, "VERB", "winter"), ("howls", 1, "VERB", "winter"),
    ("hardens", 2, "VERB", "winter"), ("numbs", 1, "VERB", "winter"),
    # ---------- spring ----------
    ("fresh", 1, "ADJ", "spring"), ("green", 1, "ADJ", "spring"), ("budding", 2, "ADJ", "spring"),
    ("tender", 2, "ADJ", "spring"), ("early", 2, "ADJ", "spring"), ("damp", 1, "ADJ", "spring"),
    ("dewy", 2, "ADJ", "spring"), ("blooming", 2, "ADJ", "spring"), ("rain", 1, "NOUN", "spring"),
    ("bud", 1, "NOUN", "spring"), ("sprout", 1, "NOUN", "spring"), ("blossom", 2, "NOUN", "spring"),
    ("robin", 2, "NOUN", "spring"), ("petal", 2, "NOUN", "spring"), ("tulip", 2, "NOUN", "spring"),
    ("meadow", 2, "NOUN", "spring"), ("puddle", 2, "NOUN", "spring"), ("daffodil", 3, "NOUN", "spring"),
    ("seedling", 2, "NOUN", "spring"), ("nest", 1, "NOUN", "spring"), ("lamb", 1, "NOUN", "spring"),
    ("dew", 1, "NOUN", "spring"), ("rainbow", 2, "NOUN", "spring"), ("lilac", 2, "NOUN", "spring"),
    ("clover", 2, "NOUN", "spring"), ("bloom", 1, "NOUN", "spring"), ("thaw", 1, "NOUN", "spring"),
    ("butterfly", 3, "NOUN", "spring"), ("umbrella", 3, "NOUN", "spring"), ("kite", 1, "NOUN", "spring"),
    ("cherry", 2, "NOUN", "spring"), ("egg", 1, "NOUN", "spring"), ("stream", 1, "NOUN", "spring"),
    ("blooms", 1, "VERB", "spring"), ("sprouts", 1, "VERB", "spring"), ("awakens", 3, "VERB", "spring"),
    ("unfolds", 2, "VERB", "spring"), ("hatches", 2, "VERB", "spring"), ("drips", 1, "VERB", "spring"),
    ("opens", 2, "VERB", "spring"), ("stretches", 2, "VERB", "spring"), ("greens", 1, "VERB", "spring"),
    # ---------- summer ----------
    ("hot", 1, "ADJ", "summer"), ("warm", 1, "ADJ", "summer"), ("bright", 1, "ADJ", "summer"),
    ("sunny", 2, "ADJ", "summer"), ("lazy", 2, "ADJ", "summer"), ("humid", 2, "ADJ", "summer"),
    ("burning", 2, "ADJ", "summer"), ("salty", 2, "ADJ", "summer"), ("sun", 1, "NOUN", "summer"),
    ("heat", 1, "NOUN", "summer"), ("noon", 1, "NOUN", "summer"), ("shore", 1, "NOUN", "summer"),
    ("summer", 2, "NOUN", "summer"), ("firefly", 3, "NOUN", "summer"), ("cicada", 3, "NOUN", "summer"),
    ("wave", 1, "NOUN", "summer"), ("beach", 1, "NOUN", "summer"), ("sand", 1, "NOUN", "summer"),
    ("peach", 1, "NOUN", "summer"), ("thunder", 2, "NOUN", "summer"), ("sunflower", 3, "NOUN", "summer"),
    ("honey", 2, "NOUN", "summer"), ("lemonade", 3, "NOUN", "summer"), ("watermelon", 4, "NOUN", "summer"),
    ("dragonfly", 3, "NOUN", "summer"), ("hammock", 2, "NOUN", "summer"), ("seashell", 2, "NOUN", "summer"),
    ("tide", 1, "NOUN", "summer"), ("sweat", 1, "NOUN", "summer"), ("dragon", 2, "NOUN", "summer"),
    ("festival", 3, "NOUN", "summer"), ("lightning", 2, "NOUN", "summer"), ("shines", 1, "VERB", "summer"),
    ("burns", 1, "VERB", "summer"), ("hums", 1, "VERB", "summer"), ("shimmers", 2, "VERB", "summer"),
    ("ripples", 2, "VERB", "summer"), ("buzzes", 2, "VERB", "summer"), ("blazes", 2, "VERB", "summer"),
    ("swims", 1, "VERB", "summer"), ("bakes", 1, "VERB", "summer"), ("dazzles", 2, "VERB", "summer"),
    # ---------- autumn ----------
    ("red", 1, "ADJ", "autumn"), ("crisp", 1, "ADJ", "autumn"), ("brown", 1, "ADJ", "autumn"),
    ("amber", 2, "ADJ", "autumn"), ("rusty", 2, "ADJ", "autumn"), ("hollow", 2, "ADJ", "autumn"),
    ("leaf", 1, "NOUN", "autumn"), ("goose", 1, "NOUN", "autumn"), ("maple", 2, "NOUN", "autumn"),
    ("harvest", 2, "NOUN", "autumn"), ("pumpkin", 2, "NOUN", "autumn"), ("acorn", 2, "NOUN", "autumn"),
    ("autumn", 2, "NOUN", "autumn"), ("apple", 2, "NOUN", "autumn"), ("orchard", 2, "NOUN", "autumn"),
    ("scarecrow", 2, "NOUN", "autumn"), ("chestnut", 2, "NOUN", "autumn"), ("cider", 2, "NOUN", "autumn"),
    ("squirrel", 2, "NOUN", "autumn"), ("cornfield", 2, "NOUN", "autumn"), ("haystack", 2, "NOUN", "autumn"),
    ("bonfire", 3, "NOUN", "autumn"), ("sweater", 2, "NOUN", "autumn"), ("oak", 1, "NOUN", "autumn"),
    ("hayride", 2, "NOUN", "autumn"), ("migration", 3, "NOUN", "autumn"), ("drops", 1, "VERB", "autumn"),
    ("ripens", 2, "VERB", "autumn"), ("scatters", 2, "VERB", "autumn"), ("rustles", 2, "VERB", "autumn"),
    ("withers", 2, "VERB", "autumn"), ("swirls", 1, "VERB", "autumn"), ("tumbles", 2, "VERB", "autumn"),
    ("crunches", 2, "VERB", "autumn"), ("gathers", 2, "VERB", "autumn"),
]

# Handy lookup tables:  SYLLABLES["snow"] -> 1,  POS["snow"] -> "NOUN",  THEME["snow"] -> "winter"
WORD_LIST = [w[0] for w in WORDS]
SYLLABLES = {w[0]: w[1] for w in WORDS}
POS = {w[0]: w[2] for w in WORDS}
THEME = {w[0]: w[3] for w in WORDS}

THEMES = ["winter", "spring", "summer", "autumn"]

# Word pairs that "make sense" in English, written as (first word's POS, next word's POS).
# Example: ("ADJ", "NOUN") allows "cold snow";  ("NOUN", "VERB") allows "snow falls".
GOOD_PAIRS = {
    ("DET", "ADJ"), ("DET", "NOUN"),
    ("ADJ", "NOUN"), ("ADJ", "ADJ"),
    ("NOUN", "VERB"), ("NOUN", "PREP"),
    ("VERB", "PREP"), ("VERB", "ADV"),
    ("ADV", "VERB"), ("ADV", "PREP"),
    ("PREP", "DET"), ("PREP", "ADJ"), ("PREP", "NOUN"),
}

# Parts of speech that are allowed to start / end a line.
GOOD_STARTS = {"DET", "ADJ", "NOUN", "PREP", "ADV"}
GOOD_ENDS = {"NOUN", "VERB", "ADV"}
