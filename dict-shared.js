/* Language-independent T9 entries — available in every language.
   Names of people and places, and anything else that shouldn't be duplicated
   into dict-en.js / dict-nl.js. Capitalisation here is preserved verbatim
   when the word is inserted, so write proper names with a capital.
   These rank after the active language's own words, so common words still
   win when they share a key code. */
window.T9_DICT_SHARED = `
lol Wi-Fi 802.11
`.trim().split(/\s+/);
