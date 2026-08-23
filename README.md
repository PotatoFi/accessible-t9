# What is this?

I have a friend who is an ALS patient, who primarily uses an eye-tracking computer for communication. The user has to look at letters on a QWERTY keyboard for input, and stare at the virtual key for a moment for it to be typed. The eye-tracking computer struggles with changes in light, and has trouble resolving to the individual key.

This proof-of-concept uses T9 instead of a QWERTY keyboard, so the EVM (Error Vector Magnitude) is huge compared to the QWERTY keyboard.

# AI Usage

The whole thing is written by Claude Code. It was meant to be built very quickly as a proof-of-concept. Of course, pull requests to correct code issues are welcome.

The LLM wrote the rest of this.

# Detailed Description

Predictive T9 text entry for an eye-tracking computer. Runs fully offline in the
browser — no build step, no server, no network. Open `index.html`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: layout, styling, T9 engine |
| `dict-en.js` | English words, frequency-ranked |
| `dict-nl.js` | Dutch words, frequency-ranked |
| `dict-shared.js` | Language-independent entries (names) — available in both languages |

## Layout

- **Text field** across the top, with **Copy** and **Speak** to its right.
- **Suggestion row** — five fixed slots. The highlighted one is what `0` accepts.
- **Keypad** — 4 × 4 grid filling the rest of the screen. Columns 1–3 are a real
  phone keypad; column 4 holds the delete keys and the language switch:

```
  1      2 ABC   3 DEF    ⌫ Delete character
  4 GHI  5 JKL   6 MNO    ⌫ Delete word
  7 PQRS 8 TUV   9 WXYZ   ⌫ Delete all
  ✱ .,?  0 space #  T9    EN / NL
```

`Delete all` is tinted apart from the two delete keys above it, so it is not
mistaken for them at a glance, and it is the only one that asks for confirmation.

Key `1` carries no letters, as on a phone. It takes no hits at all, so a stray
gaze landing there does nothing — it is free if you want to assign something to it.

Target positions never move, so a gaze target is always in the same place, and
buttons are separated by dead space so a miss lands on nothing rather than on the
wrong key. Nothing requires a double-tap, a hold, or any timing.

## Typing

Tap the key each letter is on — once per letter, not once per position. `4357`
offers "help". Then either tap the word you want or press `0`, which accepts the
highlighted suggestion and adds a space. Until a word is accepted, the suggestion
shows underlined in the text field; if no word matches, the raw key digits show
instead so it's clear what was entered.

- **Delete character** — removes one key from the word in progress, or one
  character from the finished text.
- **Delete word** — discards the word in progress, or deletes the last finished word.
- **Delete all** — clears everything, behind the confirmation described below.
- **`0`** — space. Accepts the highlighted suggestion first, if a word is pending.
- **`✱`** — symbols: expands into `.` `,` `?` `!` `'` in the suggestion row, pick
  one to insert. Sentence punctuation adds a following space, and the next word is
  capitalised automatically.
- **`#`** — input mode, the way a phone's `#` cycled T9 and abc. The key shows the
  current mode. In **abc** mode a key expands into its individual letters in the
  suggestion row and inserts them literally, which is how to type names and
  anything else missing from the dictionary.
- **EN / NL** — bottom-right of the keypad. Switches language immediately, keeping
  the word in progress.
- **Speak** — top right. Reads the text aloud with a voice matching the language.
- **Copy** — copies the text, including the word in progress, to the clipboard.
  The label confirms "copied" for two seconds.

### Spacing

A new word carries its own leading space; finished words never leave a trailing
one. So the space appears in front of a word as soon as it starts, and the text
never ends in an invisible space that **Back one** has to be spent on before it
begins deleting letters. Pressing `0` with nothing pending still forces an extra
gap if one is wanted.

A word stays "open" while it is being spelled out, so letters added in **abc** mode
continue the current word instead of starting a new one. **Back one** keeps the
word open if it leaves a letter at the end, **Back word** always closes it, and
punctuation closes it too — except an apostrophe, which stays inside the word so
contractions work.
- **Delete all** — opens a full-screen confirmation with **Cancel** on the left and
  **Delete all** on the right, separated by a wide dead zone. Anything that lands
  outside a button cancels, so only a deliberate hit wipes the message. Input
  behind the modal is blocked, and Enter does not confirm — only Escape or the
  on-screen Cancel dismisses it. The modal follows the selected language.

## Adding words

Append to the relevant file. Order is priority: earlier words are offered first,
so put a word above anything it should outrank on the same key code. Names go in
`dict-shared.js` and keep their capitalisation. Accented letters (é, ë, ï, ü …) are
typed on their unaccented key. Hyphenated entries are phrase shortcuts — typed as
one continuous code, inserted with spaces: `thank-you` types as `84265968`.

## Physical keyboard

For testing without a tracker: `2`–`9` type, `0`/`Space`/`Enter` accept,
`Backspace` deletes one, `Shift+Backspace` deletes a word, `*` opens symbols, `#`
switches input mode, `←`/`→` move the highlighted suggestion, `Esc` closes a
picker. `1` does nothing, as on the keypad.

## Privacy

Everything stays in the browser. Nothing is transmitted, and the composed text is
never written to disk — only the language choice is remembered between sessions.
