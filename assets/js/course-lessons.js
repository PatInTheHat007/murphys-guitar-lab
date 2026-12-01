// Murphy's Guitar Lab — the full lessons for Levels 2–5.
// course-data.js holds each lesson's summary (also used on course.html); this file adds the teaching:
// explanations, chord pictures, playable necks, rhythms, play-alongs and common problems.
//
// Necks: notes are [string, fret, label, isRoot]. Strings: 0 = low E, 1 = A, 2 = D, 3 = G, 4 = B, 5 = high e.
// Rhythms: one character per slot. D down, U up, X muted chuck, M palm-muted chug, A accented strum, C clap, - rest.

// Extra chords: name: [frets low E → high e, fingers ("-" = none), how to play, display name]
window.MORE_CHORDS = {
  E5: ["0 2 2 x x x", "- 1 3 - - -", ["Open low E string", "Finger 1: A string, fret 2", "Finger 3: D string, fret 2", "Play only the 3 thickest strings"]],
  A5: ["x 0 2 2 x x", "- - 1 3 - -", ["Open A string", "Finger 1: D string, fret 2", "Finger 3: G string, fret 2", "Play only the A, D and G strings"]],
  F5: ["1 3 3 x x x", "1 3 4 - - -", ["Finger 1: low E, fret 1", "Fingers 3 and 4: A and D strings, fret 3"]],
  G5: ["3 5 5 x x x", "1 3 4 - - -", ["Finger 1: low E, fret 3", "Fingers 3 and 4: A and D strings, fret 5", "Let finger 1 touch the A string lightly to mute the rest"]],
  C5: ["x 3 5 5 x x", "- 1 3 4 - -", ["Finger 1: A string, fret 3", "Fingers 3 and 4: D and G strings, fret 5", "Rest finger 1's tip on the low E to mute it"]],
  D5: ["x 5 7 7 x x", "- 1 3 4 - -", ["The C5 shape moved up two frets", "Finger 1: A string, fret 5"]],
  Dsus2: ["x x 0 2 3 0", "- - - 1 3 -", ["Play D, then lift finger 2 off the high e", "Sounds open and unfinished"]],
  Dsus4: ["x x 0 2 3 3", "- - - 1 3 4", ["Play D, then add finger 4 on the high e, fret 3", "Wants to fall back to D"]],
  Asus4: ["x 0 2 2 3 0", "- - 1 2 3 -", ["Play A, then add finger 3 (or 4) on the B string, fret 3"]],
  Cadd9: ["x 3 2 0 3 3", "- 2 1 - 3 4", ["Finger 2: A string, fret 3", "Finger 1: D string, fret 2", "Fingers 3 and 4: B and high e, fret 3"]],
  "F-barre": ["1 3 3 2 1 1", "1 3 4 2 1 1", ["Finger 1 lies flat across all six strings at fret 1", "Fingers 2, 3, 4 make an E shape in front of it"], "F"],
  "Fm-barre": ["1 3 3 1 1 1", "1 3 4 1 1 1", ["The F barre with finger 2 lifted", "Finger 1 now holds the G string too"], "Fm"],
  "F7-barre": ["1 3 1 2 1 1", "1 3 1 2 1 1", ["The F barre with finger 4 lifted", "Finger 1 holds the D string"], "F7"],
  "G-barre": ["3 5 5 4 3 3", "1 3 4 2 1 1", ["The F barre slid up to fret 3"], "G"],
  "Gm-barre": ["3 5 5 3 3 3", "1 3 4 1 1 1", ["The Fm barre slid up to fret 3"], "Gm"],
  "A-barre": ["5 7 7 6 5 5", "1 3 4 2 1 1", ["The F barre slid up to fret 5"], "A"],
  "Am-barre": ["5 7 7 5 5 5", "1 3 4 1 1 1", ["The Fm barre slid up to fret 5"], "Am"],
  Bb: ["x 1 3 3 3 1", "- 1 3 3 3 1", ["Finger 1 barres fret 1 from the A string down", "Finger 3 flattens across D, G and B at fret 3", "Don't play the low E"]],
  "B-barre": ["x 2 4 4 4 2", "- 1 3 3 3 1", ["The B♭ shape moved up one fret"], "B"],
  Bm: ["x 2 4 4 3 2", "- 1 3 4 2 1", ["Finger 1 barres fret 2 from the A string down", "Fingers 3 and 4: D and G, fret 4", "Finger 2: B string, fret 3"]],
  "C-barre": ["x 3 5 5 5 3", "- 1 3 3 3 1", ["The B♭ shape moved up to fret 3"], "C"],
  Cm: ["x 3 5 5 4 3", "- 1 3 4 2 1", ["The Bm shape moved up to fret 3"]],
  "D-barre": ["x 5 7 7 7 5", "- 1 3 3 3 1", ["The B♭ shape moved up to fret 5"], "D"],
  Amaj7: ["x 0 2 1 2 0", "- - 2 1 3 -", ["Like A, but the G string drops to fret 1"]],
  Cmaj7: ["x 3 2 0 0 0", "- 3 2 - - -", ["Play C, then lift finger 1 off the B string"]],
  Fmaj7: ["x x 3 2 1 0", "- - 3 2 1 -", ["The small F with the high e left open"]],
  Am7: ["x 0 2 0 1 0", "- - 2 - 1 -", ["Play Am, then lift finger 3 off the G string"]],
  Em7: ["0 2 0 0 0 0", "- 2 - - - -", ["Just one finger: A string, fret 2"]],
  Dm7: ["x x 0 2 1 1", "- - - 2 1 1", ["Finger 1 flat across B and high e at fret 1", "Finger 2: G string, fret 2"]],
  "A7-barre": ["5 7 5 6 5 5", "1 3 1 2 1 1", ["E-shape 7 barre at fret 5"], "A7"],
  "Am7-barre": ["5 7 5 5 5 5", "1 3 1 1 1 1", ["E-shape m7 barre at fret 5"], "Am7"],
  "C7-barre": ["x 3 5 3 5 3", "- 1 3 1 4 1", ["A-shape 7 barre at fret 3"], "C7"],
  "Dm7-barre": ["x 5 7 5 6 5", "- 1 3 1 2 1", ["A-shape m7 barre at fret 5"], "Dm7"],
  "Cmaj7-barre": ["x 3 5 4 5 3", "- 1 3 2 4 1", ["A-shape maj7 barre at fret 3"], "Cmaj7"],
  "G7-shell": ["3 x 3 4 3 x", "1 - 2 3 1 -", ["Root on low E, fret 3", "Mute the A string with the underside of finger 1", "Leave the high e unplayed"], "G7"],
  E9: ["x 7 6 7 7 7", "- 2 1 3 3 3", ["Finger 2: A string, fret 7", "Finger 1: D string, fret 6", "Finger 3 flat across G, B and high e at fret 7"]],
  "E7#9": ["x 7 6 7 8 x", "- 2 1 3 4 -", ["The ‘Hendrix chord’", "Like E9, with finger 4 on the B string, fret 8"]],
  "G-D shape": ["x x 5 7 8 7", "- - 1 2 4 3", ["G using the open D shape, up at fret 5"], "G (D shape)"],
  "G-C shape": ["x 10 9 7 8 7", "- 4 3 1 2 1", ["G using the open C shape, up at fret 7"], "G (C shape)"],
  "G-A shape": ["x 10 12 12 12 10", "- 1 3 3 3 1", ["G using the A barre shape at fret 10"], "G (A shape)"],
  "G-E shape": ["3 5 5 4 3 3", "1 3 4 2 1 1", ["G using the E barre shape at fret 3"], "G (E shape)"],
  "Bm7b5": ["x 2 3 2 3 x", "- 1 3 2 4 -", ["Half-diminished: dark and unresolved", "Leads to E7 in the key of A minor"], "Bm7♭5"],
  "Cmaj7-drop2": ["x x 5 5 5 7", "- - 1 1 1 3", ["Finger 1 flat across D, G and B at fret 5", "Finger 3: high e, fret 7", "Notes from low to high: G C E B"], "Cmaj7 (drop 2)"],
  Cmaj9: ["x 3 2 4 3 x", "- 2 1 4 3 -", ["Root on the A string", "No 5th: the 9th takes its place"]],
  Am9: ["x 0 5 5 5 7", "- - 1 1 1 4", ["Open A bass", "Finger 1 flat across D, G and B at fret 5", "Finger 4: high e, fret 7"]],
  G13: ["3 x 3 4 5 x", "1 - 2 3 4 -", ["Root, ♭7, 3rd and 13th", "The 5th is left out"]],
  Bdim7: ["x 2 3 1 3 x", "- 2 3 1 4 -", ["Every note is three frets from the next", "Move it up 3 frets and it's the same chord"]],
};

// Extra play-along progressions (the band plays one chord per bar).
window.MORE_PROG = {
  "Power riff": ["E5", "G5", "A5", "A5"],
  "Power punk": ["G5", "C5", "D5", "C5"],
  "12-bar in A (7ths)": ["A7", "A7", "A7", "A7", "D7", "D7", "A7", "A7", "E7", "D7", "A7", "E7"],
  "C F": ["C", "F", "C", "F"],
  "Colour D": ["D", "Dsus4", "D", "Dsus2"],
  "Barre I IV V": ["G-barre", "C-barre", "D-barre", "C-barre"],
  "Barre minor": ["Am-barre", "F-barre", "C-barre", "G-barre"],
  "1 5 6 4 in G": ["G", "D", "Em", "C"],
  "Am pent vamp": ["Am", "Am", "D", "D"],
  "Sevenths slow": ["Cmaj7", "Am7", "Fmaj7", "G7"],
  "Dorian vamp": ["Am7", "Am7", "D", "D"],
  "Mixolydian vamp": ["A", "A", "G", "D"],
  "Funk E9": ["E9", "E9", "E9", "E9"],
  "I IV V in A": ["A", "D", "E", "A"],
  "Borrowed bVII": ["C", "Bb", "F", "C"],
  "Borrowed iv": ["G", "B-barre", "C", "Cm"],
  "ii V I in C": ["Dm7-barre", "G7-shell", "Cmaj7-barre", "Cmaj7-barre"],
  "minor ii V i": ["Bm7b5", "E7", "Am", "Am"],
  "Neo-soul": ["Cmaj9", "Am9", "Cmaj9", "Am9"],
};

window.DEEP = {};

// ============================== LEVEL 2 ==============================
Object.assign(window.DEEP, {
"L2-1": {
  tip: "keep your wrist loose and let the side of your strumming hand brush the bridge. Power chords sound biggest when they're short and tight.",
  why: "A power chord is just two notes: a root and the note five steps above it (often with the root doubled on top). It's neither major nor minor, so it fits almost any rock song, and it's the same shape everywhere on the neck. Learn one shape and you can play a hundred chords.",
  blocks: [
    { h: "The shape", p: "<p>Finger 1 goes on the root. Fingers 3 and 4 go two frets up, on the next two strings. The chord takes its name from the root note: root on the 3rd fret of the low E is G, so the chord is <strong>G5</strong>.</p>", chords: ["G5", "A5", "C5", "D5"] },
    { h: "Two strings to start from", p: "<p><strong>Root on the low E string</strong> gives the deep, heavy version. <strong>Root on the A string</strong> is the same shape moved over one string. Between the two you can reach any chord without moving far.</p>",
      neck: { lo: 0, hi: 8, notes: [[0, 3, "G", 1], [1, 5, ""], [2, 5, ""], [1, 3, "C", 1], [2, 5, ""], [3, 5, ""]], button: "Hear the root notes and fifths", caption: "G5 (root on low E), then C5 (root on A)" } },
    { h: "Muting: the real secret", steps: [
      "Let the underside of finger 1 touch the strings below the chord lightly. That stops them ringing.",
      "With root on the A string, rest the tip of finger 1 against the low E so it can't sound.",
      "Now strum all six strings on purpose. If you only hear the power chord, your muting works." ] },
    { h: "Play it", p: "<p>Here's a classic riff: one bar each of E5, G5 and A5, then hold A5 for a bar. Strum down on every beat.</p>",
      chart: ["E5", "G5", "A5", "A5"], band: "Power riff", bandLabel: "Play the power-chord riff" },
  ],
  songs: "Power chords drive <em>You Really Got Me</em>, <em>Smells Like Teen Spirit</em>, <em>Iron Man</em> and almost every punk song ever written.",
  mistakes: [
    ["Open strings ring and it sounds messy.", "Mute with the underside of finger 1 and the tip of finger 1 against the string above the root."],
    ["The chord sounds weak.", "Make sure finger 1 presses the root firmly. The root is the most important note."],
    ["Changing chords is slow.", "Keep the shape locked like a claw and move your whole arm. Don't rebuild it each time."],
  ],
},
"L2-2": {
  tip: "rest the fleshy edge of your palm right where the strings meet the bridge. Too far forward and the notes go dead; too far back and there's no mute at all.",
  why: "Palm muting turns a ringing power chord into a tight ‘chug’. Combine steady down-picked eighth notes with a few open, accented strums and you get the engine of rock rhythm guitar.",
  blocks: [
    { h: "Find the spot", steps: [
      "Play an open low E. Let it ring.",
      "Lay the edge of your picking hand on the strings right at the bridge. Pick again. You want a short, punchy ‘chunk’ that still has a pitch.",
      "Slide your hand forward a little at a time. When the note turns into a dull click, you've gone too far. Come back.",
      "Now play E5 with the same mute. That's the chug." ] },
    { h: "Steady eighth notes", p: "<p>Count “1 &amp; 2 &amp; 3 &amp; 4 &amp;” and pick down on every count. Down-picking is heavier and more even than alternating for this sound.</p>",
      rhythm: { pattern: "MMMMMMMM", chord: "E5", button: "Play muted eighths on E5" } },
    { h: "Add accents", p: "<p>Lift your palm off for one strum and hit it harder (shown as <strong>↓!</strong>). The contrast between tight and open is what creates energy.</p>",
      rhythm: { pattern: "MMMAMMMA", chord: "E5", button: "Play with accents on the ‘&’ of 2 and 4" } },
    { h: "Use it on a progression", chart: ["G5", "C5", "D5", "C5"], band: "Power punk", bandLabel: "Play G5 – C5 – D5 – C5", after: "<p class=\"hint\">The band strums once per bar. You fill the bar with eight muted chugs.</p>" },
  ],
  songs: "Hear it in <em>Basket Case</em>, <em>American Idiot</em> and the verse of <em>Enter Sandman</em>.",
  mistakes: [
    ["The notes go dead with no pitch.", "Your palm is too far toward the neck. Move it back so it sits on the bridge itself."],
    ["Your forearm gets tired fast.", "Pick from the wrist, not the elbow, and keep the movement small. Practice at 80 before 120."],
    ["The rhythm speeds up.", "Use the metronome and count out loud. Keep the strums exactly even."],
  ],
},
"L2-3": {
  tip: "count bars out loud the first few times: “one, two, three, four, FIVE (change!)”. After a week you'll feel the changes without counting.",
  why: "The 12-bar blues is a 12-bar loop using three chords: the I, IV and V of the key. In A, that's A, D and E. Almost all early rock and roll uses it, and once you know it you can jam with anyone.",
  blocks: [
    { h: "The 12-bar form in A", p: "<p>Four bars of A, two of D, two of A, then one each of E, D, A and E. The last E (the ‘turnaround’) sends you back to the top.</p>",
      chart: ["A7", "A7", "A7", "A7", "D7", "D7", "A7", "A7", "E7", "D7", "A7", "E7"], chords: ["A7", "D7", "E7"], band: "12-bar in A (7ths)", bandLabel: "Play a 12-bar blues in A" },
    { h: "The shuffle feel", p: "<p>Blues is usually played <strong>swung</strong>: each pair of eighth notes is long–short instead of even. Say “<em>doo</em>-ba <em>doo</em>-ba”. Listen to the difference:</p>",
      rhythm: { pattern: "DDDDDDDD", chord: "A5", swing: true, button: "Hear the shuffle (swung eighths)" } },
    { h: "The boogie riff", p: "<p>Play the open A string with the D string at fret 2, then fret 4, and back. That's the riff under Chuck Berry and countless others. Move the same thing to the D string for D, and the low E for E.</p>",
      tab: "   A riff (play twice per bar)\nD|-2-2-4-4-2-2-4-4-|\nA|-0-0-0-0-0-0-0-0-|\n\n   D riff\nG|-2-2-4-4-2-2-4-4-|\nD|-0-0-0-0-0-0-0-0-|\n\n   E riff\nA|-2-2-4-4-2-2-4-4-|\nE|-0-0-0-0-0-0-0-0-|",
      neck: { lo: 0, hi: 5, notes: [[1, 0, "A", 1], [2, 2, "5"], [1, 0, "A", 1], [2, 4, "6"]], button: "Hear the riff's two shapes", caption: "the A riff: open A with fret 2, then fret 4, on the D string" } },
  ],
  songs: "<em>Johnny B. Goode</em>, <em>Pride and Joy</em>, <em>Sweet Home Chicago</em> and <em>Hound Dog</em> are all 12-bar blues.",
  mistakes: [
    ["You lose track of which bar you're on.", "Count bars, not beats. Watch the gold square on the chart while the band plays."],
    ["The swing sounds straight.", "Exaggerate it: make the first note of each pair twice as long as the second."],
    ["You change chords late.", "Start moving on beat 4 of the bar before. Arrive on beat 1."],
  ],
},
"L2-4": {
  tip: "clap it first, then strum it. If you can't clap a rhythm, your hands will never play it.",
  why: "Rhythm is how long each note lasts. Once you can read and count it, you can learn any strumming pattern from a chart and lock in with a drummer.",
  blocks: [
    { h: "Counting a bar", p: "<p>A bar of 4/4 has four beats. <strong>Quarter notes</strong> are one per beat (“1 2 3 4”). <strong>Eighth notes</strong> split each beat in two (“1 &amp; 2 &amp;”). <strong>Sixteenth notes</strong> split it in four (“1 e &amp; a”). Clap along with each:</p>",
      rhythm: { pattern: "C-C-C-C-", chord: "Em", button: "Quarter notes", legend: "👏 clap · · silent" } },
    { rhythm: { pattern: "CCCCCCCC", chord: "Em", button: "Eighth notes", legend: "👏 clap on every count" } },
    { rhythm: { pattern: "CCCCCCCCCCCCCCCC", chord: "Em", button: "Sixteenth notes", legend: "👏 “1 e & a 2 e & a…”" } },
    { h: "Rests and ties", p: "<p>A <strong>rest</strong> is silence that still takes up time: keep counting through it. A <strong>tie</strong> joins two notes into one longer one: play the first, hold through the second. Both look like a gap in the grid below, and you count them the same way.</p>",
      rhythm: { pattern: "C-CC-CC-", chord: "Em", button: "Mixed rhythm: clap it", legend: "count all eight, clap only on 👏" } },
    { h: "Now strum it", p: "<p>Keep your hand moving down on the numbers and up on the “&amp;”s, all the time. Only hit the strings where there's an arrow. This is the pattern from Level 1 — now you can read it.</p>",
      rhythm: { pattern: "D-DU-UDU", chord: "G", button: "Strum D – DU – UDU on G" } },
  ],
  mistakes: [
    ["You speed up through rests.", "Say the counts out loud, including the silent ones: “1 (2) &amp; 3…”."],
    ["Up-strums and down-strums get mixed up.", "Your hand always goes down on numbers and up on “&amp;”. Never change that, even when you miss the strings."],
    ["Sixteenths feel rushed.", "Halve the speed. At 60 bpm sixteenths are only four per second."],
  ],
},
"L2-5": {
  tip: "hammer from just above the string, with the fingertip, like tapping a table. Speed into the string matters more than force.",
  why: "Hammer-ons, pull-offs and slides let you play several notes from one pick stroke. They make lines flow like a voice instead of sounding like typing.",
  blocks: [
    { h: "Hammer-on (h)", steps: ["Pick the G string at fret 5 with finger 1.", "Keep it held. Bring finger 3 down hard on fret 7. Don't pick again.", "Both notes should be the same volume."],
      neck: { lo: 4, hi: 8, notes: [[3, 5, ""], [3, 7, "h"]], button: "Hear 5h7" } },
    { h: "Pull-off (p)", steps: ["Hold fret 7 with finger 3 and fret 5 with finger 1.", "Pick fret 7.", "Flick finger 3 off sideways, down toward the floor, so it plucks the string as it leaves. Fret 5 sounds."],
      neck: { lo: 4, hi: 8, notes: [[3, 7, ""], [3, 5, "p"]], button: "Hear 7p5" } },
    { h: "Slide (/ and \\)", steps: ["Pick fret 5 with finger 3.", "Keep pressing and glide up to fret 7. Stop exactly on it.", "Slide back down for \\."] },
    { h: "Put them together", tab: "G|-5h7-7p5-----5/7-7\\5-|\nD|---------7-----------|",
      neck: { lo: 4, hi: 8, notes: [[3, 5], [3, 7], [3, 7], [3, 5], [2, 7], [3, 5], [3, 7], [3, 7], [3, 5]], button: "Hear the lick" } },
  ],
  songs: "The intro of <em>Wish You Were Here</em> and most blues and rock solos are full of hammer-ons and pull-offs.",
  mistakes: [
    ["The hammered note is quiet.", "Hit closer to the fret and faster. Aim for the fingertip, not the pad."],
    ["Pull-offs barely sound.", "You're lifting straight up. Pull sideways so the finger plucks the string."],
    ["Slides overshoot.", "Look at the target fret and slow down. Keep the same pressure all the way."],
  ],
},
"L2-6": {
  tip: "bend with three fingers on the string (1, 2 and 3), and turn your wrist like opening a door. Your fingers just hold on.",
  why: "Bending pushes a string sideways to raise its pitch, so the guitar can slide between notes like a singer. With vibrato and a few short phrases, you have everything for your first blues solo.",
  blocks: [
    { h: "Your target note", p: "<p>A whole-step bend raises a note by two frets. Before bending, play the target: B string fret 10. Then bend fret 8 until it sounds the same.</p>",
      neck: { lo: 5, hi: 10, notes: [[4, 10, "target"], [4, 8, "bend me"]], button: "Hear the target, then the start note", caption: "bend fret 8 on the B string up to the sound of fret 10" } },
    { h: "How to bend", steps: [
      "Put finger 3 on the B string, fret 8, with fingers 1 and 2 behind it on the same string.",
      "Hook your thumb over the top of the neck for leverage.",
      "Push the string up toward the ceiling by turning your wrist, not by squeezing.",
      "Stop when it matches fret 10. Check by playing fret 10 again." ] },
    { h: "Vibrato", p: "<p>Vibrato is a tiny, repeated bend: up a little, back, up a little, back, in time with the music. Start slow and even, about four wobbles per beat at 60 bpm.</p>" },
    { h: "Your first solo", p: "<p>Use the A minor pentatonic box from Level 1 (frets 5–8). Play a short phrase, then <strong>stop</strong> and let the band fill the space. End phrases on A with a bend or vibrato.</p>",
      neck: { lo: 4, hi: 9, notes: [[3, 7], [4, 5], [4, 8], [5, 5, "A", 1]], show: [[0, 5, "A", 1], [0, 8], [1, 5], [1, 7], [2, 5], [2, 7, "A", 1], [3, 5], [3, 7], [4, 5], [4, 8], [5, 5, "A", 1], [5, 8]], button: "Hear a four-note phrase", caption: "A minor pentatonic box · dark dots are A" },
      band: "12-bar in A (7ths)", bandLabel: "Solo over a 12-bar blues in A" },
  ],
  songs: "B.B. King, David Gilmour (<em>Comfortably Numb</em>) and Stevie Ray Vaughan are famous for their bends and vibrato.",
  mistakes: [
    ["Bends go flat (not high enough).", "Always play the target first. Most beginners stop short."],
    ["Your fingertip hurts or slips.", "Use three fingers together and hook your thumb over the neck."],
    ["Vibrato sounds nervous.", "Make it slower and wider. Even is better than fast."],
  ],
},
"L2-7": {
  tip: "the thumb is the drummer. It keeps the beat on the bass strings no matter what the fingers do.",
  why: "Fingerpicking plays chords one string at a time, so one guitar can sound like two: a bass part with the thumb and a melody or pattern with the fingers.",
  blocks: [
    { h: "Who plays what", p: "<p>Guitarists name the picking fingers <strong>p</strong> (thumb), <strong>i</strong> (index), <strong>m</strong> (middle) and <strong>a</strong> (ring). The thumb takes the three bass strings. <strong>i</strong>, <strong>m</strong> and <strong>a</strong> each own one string: G, B and high e.</p>" },
    { h: "Pattern 1: up and down (arpeggio)", p: "<p>Hold C. Play thumb on the A string, then i, m, a, m, i. Repeat.</p>",
      tab: "   C\ne|-------0-------|\nB|-----1---1-----|\nG|---0-------0---|\nD|---------------|\nA|-3-------------|",
      neck: { lo: 0, hi: 4, notes: [[1, 3, "p"], [3, 0, "i"], [4, 1, "m"], [5, 0, "a"], [4, 1, "m"], [3, 0, "i"]], button: "Hear pattern 1 on C" } },
    { h: "Pattern 2: alternating thumb", p: "<p>The thumb alternates between two bass strings on every beat while the fingers pinch in between. This is the start of <strong>Travis picking</strong>.</p>",
      tab: "   C\ne|-----0-------0-|\nB|---1-------1---|\nG|---------------|\nD|-------2-------|\nA|-3-------3-----|",
      neck: { lo: 0, hi: 4, notes: [[1, 3, "p"], [4, 1, "m"], [5, 0, "a"], [2, 2, "p"], [1, 3, "p"], [4, 1, "m"], [5, 0, "a"], [2, 2, "p"]], button: "Hear pattern 2 on C" } },
    { h: "Loop it", p: "<p>Use pattern 1 on C – Am – F – G: one bar each. For Am and F the thumb starts on the A string; for G it starts on the low E.</p>", chart: ["C", "Am", "F", "G"], band: "C Am F G", bandLabel: "Play along with C – Am – F – G" },
  ],
  songs: "<em>Dust in the Wind</em>, <em>The Boxer</em> and <em>Blackbird</em> are classic fingerpicking songs.",
  mistakes: [
    ["The thumb stops when the fingers play.", "Practice the thumb alone for a minute, then add one finger at a time."],
    ["Fingers hit the wrong strings.", "Rest each finger on its own string between notes. Let them stay ‘home’."],
    ["It sounds choppy.", "Hold the whole chord down so every note keeps ringing."],
  ],
},
"L2-8": {
  tip: "for F, roll finger 1 slightly onto its bony side. The hard edge presses two strings far more easily than the soft pad.",
  why: "F is the first chord where one finger has to press two strings at once: a mini barre. Learn it and the full barre chords in Level 3 get much easier. Then add a capo and a few ‘colour’ chords and your Level 1 shapes start sounding like real records.",
  blocks: [
    { h: "The small F", chords: ["F", "C"], p: "<p>Finger 1 lies across the B and high e at fret 1. Fingers 2 and 3 are the same as in C, one string over. Practise C ↔ F until the change is smooth.</p>",
      chart: ["C", "F", "C", "F"], band: "C F", bandLabel: "Change C ↔ F with the band" },
    { h: "The capo", p: "<p>A capo is a clamp that acts as a new nut. Put it on fret 2 and play a G shape: it sounds as A. Every shape goes up by the number of the fret. That lets you play songs in any key with easy shapes, or match a singer's voice.</p>",
      steps: ["Place the capo just behind the fret, not on top of it.", "Clamp it only as tight as you need. Too tight pulls the strings out of tune.", "Retune slightly if anything sounds off."] },
    { h: "Colour chords", p: "<p>Change one finger and a chord gets a new mood. <strong>sus2</strong> and <strong>sus4</strong> sound open and unresolved; <strong>add9</strong> sounds bright and modern. Rock between D and its sus versions:</p>",
      chords: ["Dsus2", "Dsus4", "Asus4", "Cadd9"], chart: ["D", "Dsus4", "D", "Dsus2"], band: "Colour D", bandLabel: "Play D – Dsus4 – D – Dsus2" },
  ],
  songs: "<em>Here Comes the Sun</em> uses a capo on fret 7. <em>Free Fallin'</em> rocks between D and Dsus4, and <em>Wonderwall</em> uses Cadd9.",
  mistakes: [
    ["The B or high e string buzzes in F.", "Roll finger 1 onto its edge and move it right up to the fret."],
    ["Your hand hurts after a minute.", "Squeeze less. Pull back with your arm instead of pinching with your thumb. Rest when it aches."],
    ["Songs with a capo sound out of tune.", "The capo is pulling strings sideways. Re-seat it straight and retune."],
  ],
},
});

// ============================== LEVEL 3 ==============================
// A minor pentatonic, five positions: [string, fret, label, root]
const PENT = {
  1: [[0,5,"A",1],[0,8],[1,5],[1,7],[2,5],[2,7,"A",1],[3,5],[3,7],[4,5],[4,8],[5,5,"A",1],[5,8]],
  2: [[0,8],[0,10],[1,7],[1,10],[2,7,"A",1],[2,10],[3,7],[3,9],[4,8],[4,10,"A",1],[5,8],[5,10]],
  3: [[0,10],[0,12],[1,10],[1,12,"A",1],[2,10],[2,12],[3,9],[3,12],[4,10,"A",1],[4,13],[5,10],[5,12]],
  4: [[0,12],[0,15],[1,12,"A",1],[1,15],[2,12],[2,14],[3,12],[3,14,"A",1],[4,13],[4,15],[5,12],[5,15]],
  5: [[0,15],[0,17,"A",1],[1,15],[1,17],[2,14],[2,17],[3,14,"A",1],[3,17],[4,15],[4,17],[5,15],[5,17,"A",1]],
};
const NOTE_NAMES = ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
const OPEN_PC = [4, 9, 2, 7, 11, 4]; // pitch class of each open string
const noteOn = (s, f) => NOTE_NAMES[(OPEN_PC[s] + f) % 12];

Object.assign(window.DEEP, {
"L3-1": {
  tip: "pull your elbow in toward your body and let the arm's weight do the pressing. A barre is held by gravity, not by a death grip.",
  why: "A barre chord is an open E shape with your first finger acting as a capo. Because it has no open strings, you can slide it anywhere: the same shape gives you every major, minor and 7 chord with its root on the low E string.",
  blocks: [
    { h: "Build it in four steps", steps: [
      "Play an open E chord with fingers 2, 3 and 4 instead of 1, 2 and 3.",
      "Slide that shape up one fret. Lay finger 1 flat across all six strings at fret 1, right behind the fret.",
      "Strum one string at a time. Any dead string tells you which finger to adjust.",
      "That's F. Slide the whole thing to fret 3 for G, fret 5 for A." ],
      chords: ["F-barre", "G-barre", "A-barre"] },
    { h: "Minor and 7 versions", p: "<p>Lift finger 2 and you get <strong>minor</strong> (the open Em shape). Lift finger 4 instead and you get <strong>7</strong> (the open E7 shape). Same barre, same root, different mood.</p>",
      chords: ["Fm-barre", "F7-barre", "Gm-barre", "Am-barre"] },
    { h: "Which fret is which chord?", p: "<p>The chord is named by the note under finger 1 on the low E string. Learn these and you can find any chord:</p>",
      neck: { lo: 0, hi: 12, notes: [[0,1,"F",1],[0,3,"G",1],[0,5,"A",1],[0,7,"B",1],[0,8,"C",1],[0,10,"D",1],[0,12,"E",1]], button: "Hear the roots on the low E", say: (s, f, l) => `${l} at fret ${f}` } },
    { h: "Play it", chart: ["Am", "F", "C", "G"], p: "<p>A progression using only barre chords: Am at 5, F at 1, C (next lesson's shape, for now open C) and G at 3.</p>", band: "Barre minor", bandLabel: "Play Am – F – C – G" },
  ],
  mistakes: [
    ["The G or B string is muted.", "Finger 1's crease is landing on it. Roll finger 1 slightly toward the headstock so its bony edge does the work."],
    ["Your thumb aches.", "Stop squeezing. Thumb lightly behind the neck, roughly behind finger 2. Pull back with the arm."],
    ["It works at fret 5 but not fret 1.", "Normal: fret 1 needs the most pressure. Start at fret 5 and work down over a few weeks."],
  ],
},
"L3-2": {
  tip: "for the major A shape, try flattening finger 3 across three strings. It's hard at first, but it's the fastest shape in the long run.",
  why: "The A-shape barre puts the root on the A string. With E shapes and A shapes together, every chord is available in two places, usually within a few frets of where your hand already is.",
  blocks: [
    { h: "The shapes", p: "<p>Finger 1 barres from the A string down. The major has a small ring-finger barre across D, G and B two frets higher. The minor copies the open Am shape.</p>",
      chords: ["Bb", "Bm", "C-barre", "Cm", "D-barre"] },
    { h: "Roots on the A string", neck: { lo: 0, hi: 12, notes: [[1,1,"B♭",1],[1,2,"B",1],[1,3,"C",1],[1,5,"D",1],[1,7,"E",1],[1,8,"F",1],[1,10,"G",1],[1,12,"A",1]], button: "Hear the roots on the A string", say: (s, f, l) => `${l} at fret ${f}` } },
    { h: "Choose the closest shape", p: "<p>In the key of G, the chords G, C and D are all close together if you play G as an E shape at fret 3, and C and D as A shapes at frets 3 and 5. Your hand barely moves:</p>",
      chords: ["G-barre", "C-barre", "D-barre"], chart: ["G", "C", "D", "C"], band: "Barre I IV V", bandLabel: "Play G – C – D – C with barre chords" },
  ],
  mistakes: [
    ["The high e is dead in the major shape.", "That's fine for strumming. Many players let finger 3 mute it on purpose."],
    ["The low E rings out.", "Let the tip of finger 1 touch the low E to keep it quiet."],
    ["Changes between shapes are slow.", "Practise the change silently: shape, release, shape. Then add the strum."],
  ],
},
"L3-3": {
  tip: "learn the dots first: frets 3, 5, 7, 9 and 12. Every note is one step from a landmark.",
  why: "Knowing note names on the neck is what turns shapes into music. It lets you find any chord root, play any scale in any key, and talk to other musicians.",
  blocks: [
    { h: "The musical alphabet", p: "<p>There are 12 notes: <strong>A A♯ B C C♯ D D♯ E F F♯ G G♯</strong>, then A again. Each one is one fret apart. The only pairs with <strong>no sharp in between</strong> are <strong>B–C</strong> and <strong>E–F</strong>. (A sharp can also be called a flat: A♯ = B♭.)</p>" },
    { h: "The low E string", neck: { lo: 0, hi: 12, notes: [[0,0,"E",1],[0,1,"F"],[0,3,"G"],[0,5,"A"],[0,7,"B"],[0,8,"C"],[0,10,"D"],[0,12,"E",1]], button: "Hear the natural notes on the low E", say: (s, f) => `${noteOn(s, f)} — fret ${f}` } },
    { h: "The A string", neck: { lo: 0, hi: 12, notes: [[1,0,"A",1],[1,2,"B"],[1,3,"C"],[1,5,"D"],[1,7,"E"],[1,8,"F"],[1,10,"G"],[1,12,"A",1]], button: "Hear the natural notes on the A string", say: (s, f) => `${noteOn(s, f)} — fret ${f}` } },
    { h: "Octave shapes", p: "<p>To find the same note higher up: from the low E, go <strong>two strings over and two frets up</strong>. From the A string, the same. From the D or G string, it's two strings over and <strong>three</strong> frets up (because of the B string's tuning).</p>",
      neck: { lo: 0, hi: 10, notes: [[0,3,"G",1],[2,5,"G",1],[1,3,"C",1],[3,5,"C",1],[2,5,"G",1],[4,8,"G",1]], button: "Hear three octave jumps", say: (s, f) => `${noteOn(s, f)} on the ${["low E","A","D","G","B","high e"][s]} string, fret ${f}` } },
  ],
  mistakes: [
    ["You always count up from the nut.", "Count from the nearest dot instead: fret 7 on the low E is B, so fret 8 must be C."],
    ["You forget B–C and E–F.", "Say it every day: “B to C, E to F, no sharps between.”"],
    ["Octaves sound out of tune.", "Mute the strings in between with the underside of your fingers."],
  ],
},
"L3-4": {
  tip: "learn the formula with your ears too: sing “do re mi fa sol la ti do” while you play the scale.",
  why: "Every major key is built from the same pattern of steps. Once you know the pattern, you know which seven chords belong in any key — and why so many songs use the same ones.",
  blocks: [
    { h: "The major scale pattern", p: "<p>Whole step = two frets. Half step = one fret. The major scale is <strong>W W H W W W H</strong>. From G: G A B C D E F♯ G. Here it is in one hand position:</p>",
      neck: { lo: 1, hi: 6, notes: [[0,3,"G",1],[0,5,"A"],[1,2,"B"],[1,3,"C"],[1,5,"D"],[2,2,"E"],[2,4,"F♯"],[2,5,"G",1]], show: [[0,2,"F♯"],[0,3,"G",1],[0,5,"A"],[1,2,"B"],[1,3,"C"],[1,5,"D"],[2,2,"E"],[2,4,"F♯"],[2,5,"G",1],[3,2,"A"],[3,4,"B"],[3,5,"C"],[4,3,"D"],[4,5,"E"],[5,2,"F♯"],[5,3,"G",1],[5,5,"A"]], button: "Hear the G major scale", say: (s, f) => noteOn(s, f) } },
    { h: "The chords in a key", p: "<p>Build a chord on each scale note and you always get the same types: <strong>I ii iii IV V vi vii°</strong> (capitals are major, small letters are minor). In G: <strong>G Am Bm C D Em F♯°</strong>. In C: C Dm Em F G Am B°.</p>" },
    { h: "Numbers instead of names", p: "<p>Musicians often say “1–5–6–4” instead of naming chords. It works in every key. In G that's G – D – Em – C. Thousands of hits use exactly this.</p>",
      chart: ["G", "D", "Em", "C"], band: "1 5 6 4 in G", bandLabel: "Play 1 – 5 – 6 – 4 in G" },
    { h: "Finding the key", steps: ["Look at the chords: which major chord feels like ‘home’? Usually the first or last chord.", "Check that the others fit that key's chord list.", "Hum the last note of the song. It's usually the key note."] },
  ],
  songs: "<em>Let It Be</em>, <em>Don't Stop Believin'</em> and <em>With or Without You</em> all use the 1–5–6–4 progression.",
  mistakes: [
    ["You mix up the step pattern.", "Remember the two half steps: between 3–4 and 7–8."],
    ["You think every song is in the key of its first chord.", "Usually, but not always. Listen for which chord sounds most finished."],
    ["Numbers feel abstract.", "Pick one song you know and say its numbers out loud as you play it."],
  ],
},
"L3-5": {
  tip: "learn one position a week, and always connect it to the one before by sliding between them on a single string.",
  why: "The pentatonic box from Level 1 is only one of five shapes. Together they cover the whole neck in A minor, and each new position joins onto the next. The same shapes give you the major pentatonic and the blues scale too.",
  blocks: [
    { h: "Position 1 (the one you know)", neck: { lo: 4, hi: 9, notes: PENT[1], button: "Hear position 1", caption: "position 1 · dark dots are A" } },
    { h: "Position 2", neck: { lo: 6, hi: 11, notes: PENT[2], button: "Hear position 2", caption: "position 2 · starts on the top notes of position 1" } },
    { h: "Position 3", neck: { lo: 8, hi: 14, notes: PENT[3], button: "Hear position 3" } },
    { h: "Position 4", neck: { lo: 11, hi: 16, notes: PENT[4], button: "Hear position 4" } },
    { h: "Position 5", neck: { lo: 13, hi: 18, notes: PENT[5], button: "Hear position 5", caption: "position 5 · its top notes lead back into position 1 at fret 17" } },
    { h: "The blues scale", p: "<p>Add one note to position 1: fret 6 on the A string and fret 8 on the G string. That's the ♭5, the “blue note”. Use it as a passing note, not a resting place.</p>",
      neck: { lo: 4, hi: 9, notes: [[1,5],[1,6,"♭5"],[1,7],[3,7],[3,8,"♭5"],[3,7],[3,5]], show: [...PENT[1], [1,6,"♭5"], [3,8,"♭5"]], button: "Hear the blue note" } },
    { h: "Major pentatonic for free", p: "<p>A minor pentatonic and C major pentatonic contain the same five notes. So the same shapes work over C major — just treat C as home instead of A. Move everything down three frets and it's A major pentatonic.</p>",
      band: "Am pent vamp", chart: ["Am", "Am", "D", "D"], bandLabel: "Improvise over an Am – D vamp" },
  ],
  mistakes: [
    ["You only use position 1.", "Spend a whole session in one new position. Don't let yourself go back."],
    ["You get lost between shapes.", "Learn where the A roots are in each one. The roots are your map."],
    ["It sounds like running scales.", "Play fewer notes. Next lesson is all about this."],
  ],
},
"L3-6": {
  tip: "sing a phrase first, then find it on the guitar. If you can't sing it, it probably isn't a musical idea yet.",
  why: "Knowing scales isn't the same as playing a good solo. Great solos sound like someone talking: short phrases, pauses, repeated ideas, and notes that land on the chord at the right moment.",
  blocks: [
    { h: "Call and response", p: "<p>Play a short phrase (the call), leave a gap, then answer it with a phrase that sounds like a reply. Here's a call and a response in A minor pentatonic:</p>",
      neck: { lo: 4, hi: 9, notes: [[3,5],[3,7],[4,5],[4,8],[4,5],[3,7],[3,5],[2,7,"A",1]], show: PENT[1], button: "Hear call, then response" } },
    { h: "Use space", steps: ["Play one phrase per bar, then rest for a whole bar.", "Count the rests out loud so you come back in on time.", "Notice how much stronger each phrase sounds when it has room."] },
    { h: "Land on the chord", p: "<p>When the chord changes, aim to land on a note that's <strong>in</strong> the new chord — its root or its third. Over Am, land on A or C. Over D, land on D or F♯.</p>",
      chart: ["Am", "Am", "D", "D"], band: "Am pent vamp", bandLabel: "Practise landing on the change" },
    { h: "One idea, five ways", steps: ["Pick a three-note lick.", "Play it as written, then start it on a different beat.", "Play it higher, then lower.", "Change one note. Then add a bend to the last note."] },
  ],
  songs: "Listen to B.B. King and David Gilmour: lots of space, few notes, every one of them chosen.",
  mistakes: [
    ["Every phrase is the same length.", "Mix short bursts with long held notes."],
    ["You never stop playing.", "Force yourself to rest half of every bar."],
    ["Solos end randomly.", "Plan your last note: the root, held with vibrato."],
  ],
},
"L3-7": {
  tip: "your strumming hand moves down and up on every sixteenth, even when it doesn't touch the strings. The groove comes from which strokes you skip.",
  why: "Sixteenth-note strumming is how funk, pop and acoustic rock get their bounce. Keep the hand moving like a pendulum, choose which strokes hit, and add muted chucks for a snare-drum sound.",
  blocks: [
    { h: "Keep the pendulum going", p: "<p>Count “1 e &amp; a 2 e &amp; a…”. Down on the numbers and “&amp;”s, up on the “e”s and “a”s. Try all sixteen at a slow tempo first:</p>",
      rhythm: { pattern: "DUDUDUDUDUDUDUDU", chord: "Em", button: "All sixteenths on Em", legend: "↓ down · ↑ up" } },
    { h: "The chuck", p: "<p>Relax your fretting hand so it touches the strings without pressing them down, then strum. You get a percussive ‘chk’. Put it on beats 2 and 4, where the snare drum hits:</p>",
      rhythm: { pattern: "DUDUXUDUDUDUXUDU", chord: "Em", button: "Chucks on 2 and 4", legend: "× = muted chuck" } },
    { h: "Syncopation", p: "<p>Skip some strokes and accent the off-beats. Your hand still moves, it just misses the strings. This pattern pushes against the beat:</p>",
      rhythm: { pattern: "D--U-UD-D--U-UDU", chord: "G", button: "Syncopated pattern on G", legend: "· = hand still moves, misses the strings" } },
  ],
  mistakes: [
    ["You lose the beat when you skip strokes.", "Your hand stopped moving. Keep the pendulum going and just miss the strings."],
    ["Chucks ring with notes.", "Lift the fretting fingers a little more so they only touch the strings."],
    ["It feels stiff.", "Loosen your wrist and play quieter. Groove comes from relaxed, even movement."],
  ],
},
"L3-8": {
  tip: "play the plain chord, then the 7th version, back to back. Your ears learn the colours faster that way than from any theory.",
  why: "Seventh chords add one more note to a chord, and each type has its own colour: dominant 7 is bluesy and restless, major 7 is dreamy, minor 7 is smooth and soulful. Swap them into songs you know and they instantly sound richer.",
  blocks: [
    { h: "Dominant 7: bluesy", chords: ["A7", "E7", "D7", "C7-barre", "A7-barre"] },
    { h: "Major 7: dreamy", chords: ["Cmaj7", "Fmaj7", "Amaj7", "Cmaj7-barre"] },
    { h: "Minor 7: smooth", chords: ["Am7", "Em7", "Dm7", "Am7-barre", "Dm7-barre"] },
    { h: "Hear the difference", p: "<p>This slow progression uses all three: Cmaj7 – Am7 – Fmaj7 – G7. Listen for the dreamy maj7s against the pull of G7 back to C.</p>",
      chart: ["Cmaj7", "Am7", "Fmaj7", "G7"], band: "Sevenths slow", bandLabel: "Play Cmaj7 – Am7 – Fmaj7 – G7" },
    { h: "Blues with sevenths", chart: ["A7", "A7", "A7", "A7", "D7", "D7", "A7", "A7", "E7", "D7", "A7", "E7"], band: "12-bar in A (7ths)", bandLabel: "Play a 12-bar blues with 7ths" },
  ],
  songs: "<em>Something</em> by the Beatles leans on major 7ths; <em>Wonderwall</em> uses Em7; almost every blues uses dominant 7ths.",
  mistakes: [
    ["Maj7 and 7 sound the same to you.", "Play them back to back on the same root, slowly. maj7 sounds calm; 7 sounds like it wants to move."],
    ["Barre 7ths buzz.", "The 7 shapes need a cleaner barre than plain chords. Check each string one at a time."],
    ["You use 7ths everywhere.", "Use them for colour at key moments, not on every chord."],
  ],
},
});

// ============================== LEVEL 4 ==============================
Object.assign(window.DEEP, {
"L4-1": {
  tip: "say the shape names in order out loud as you climb: C, A, G, E, D, then C again. The order never changes.",
  why: "CAGED is a map. The five open chord shapes — C, A, G, E and D — fit together like puzzle pieces up the neck. Any major chord can be played with each of them, so you're never more than a couple of frets from the chord you need.",
  blocks: [
    { h: "One chord, five places", p: "<p>Here's G played with every shape, from the nut upward. Notice how each shape starts where the previous one ends:</p>",
      chords: ["G", "G-E shape", "G-D shape", "G-C shape", "G-A shape"] },
    { h: "Follow the roots", p: "<p>The dark dots are all G. Every shape is built around them. Learn where the roots sit in each shape and you can move CAGED to any key.</p>",
      neck: { lo: 0, hi: 15, notes: [[0,3,"G",1],[2,5,"G",1],[3,12,"G",1],[1,10,"G",1],[5,15,"G",1]], show: [[0,3,"G",1],[2,5,"G",1],[5,3,"G",1],[4,8,"G",1],[1,10,"G",1],[3,12,"G",1],[0,15,"G",1],[5,15,"G",1]], button: "Hear the G roots", say: (s, f) => `G on the ${["low E","A","D","G","B","high e"][s]} string, fret ${f}` } },
    { h: "Shapes and scales", p: "<p>Each CAGED shape sits on top of one pentatonic position. The E shape lines up with position 1, the D shape with position 2, and so on. When you solo, you can see the chord inside the scale — that's the key to Lesson 4.3.</p>",
      steps: ["Play G with the E shape at fret 3.", "Now play G major pentatonic in the same spot (E minor pentatonic position 1 at fret 0–3).", "Notice the chord's notes are all inside the scale."] },
  ],
  mistakes: [
    ["The C and G shapes are too big to grab.", "You don't need the whole shape. Play the top three or four strings of it."],
    ["You lose the order.", "Remember the word: C-A-G-E-D. After D, it starts again at C."],
    ["It's all theory, no music.", "Pick one shape a week and use it in a real song."],
  ],
},
"L4-2": {
  tip: "for each new chord, look for the note that moves the least. Good rhythm parts slide one finger, not the whole hand.",
  why: "A triad is the smallest complete chord: just three notes. On the top three strings they sound bright and clear, and they stay out of the bass player's way. That's why funk, soul and indie guitar parts are full of them.",
  blocks: [
    { h: "C major, three ways", p: "<p>The same three notes (C, E, G) can be stacked in three orders, called <strong>inversions</strong>. Each one sits at a different place on the neck:</p>",
      neck: { lo: 0, hi: 13, notes: [[3,5,"C",1],[4,5,"E"],[5,3,"G"],[3,9,"E"],[4,8,"G"],[5,8,"C",1],[3,12,"G"],[4,13,"C",1],[5,12,"E"]], button: "Hear root position, 1st and 2nd inversion", say: (s, f, l) => `${l}` , caption: "C major triads on the G, B and high e strings" } },
    { h: "Voice leading", p: "<p>To move from C to F, don't jump: find the F triad that's closest. C (G5 B5 e3) → F (G5 B6 e5) only moves two notes by one or two frets. Hear how smooth that is:</p>",
      neck: { lo: 2, hi: 8, notes: [[3,5,"C"],[4,5,"E"],[5,3,"G"],[3,5,"C"],[4,6,"F"],[5,5,"A"]], button: "Hear C triad → F triad", say: (s, f, l) => l } },
    { h: "Play a part", p: "<p>Strum just the top three strings over the band. Use the closest triad for each chord and keep your hand in one place.</p>", chart: ["G", "C", "D", "C"], band: "Barre I IV V", bandLabel: "Add a triad part over G – C – D – C" },
  ],
  mistakes: [
    ["Other strings ring.", "Mute the low strings with the side of your palm or the tip of finger 1."],
    ["You jump around the neck.", "Stay within four frets. There's always a nearby triad."],
    ["Triads sound thin alone.", "They're meant to fit with a band. Play them over a backing track."],
  ],
},
"L4-3": {
  tip: "for the first week, only play chord tones. It sounds plain, but your ears learn exactly where the changes are.",
  why: "Pentatonic licks work over a whole key, but great solos follow each chord. An arpeggio is a chord played one note at a time. Aim for those notes — especially the 3rd — as each chord arrives, and your solo outlines the harmony on its own.",
  blocks: [
    { h: "A major arpeggio", p: "<p>Built from the A barre chord (E shape, fret 5). R = root, 3 = third, 5 = fifth.</p>",
      neck: { lo: 3, hi: 8, notes: [[0,5,"R",1],[1,4,"3"],[1,7,"5"],[2,7,"R",1],[3,6,"3"],[4,5,"5"],[5,5,"R",1]], button: "Hear A major arpeggio" } },
    { h: "A minor and A7", p: "<p>Lower the 3rd by one fret for minor. Add the ♭7 for a dominant 7 — the bluesy one.</p>",
      neck: { lo: 3, hi: 9, notes: [[0,5,"R",1],[0,8,"♭3"],[1,7,"5"],[2,7,"R",1],[3,5,"♭3"],[4,5,"5"],[5,5,"R",1],[5,8,"♭3"]], button: "Hear A minor arpeggio" } },
    { neck: { lo: 3, hi: 8, notes: [[0,5,"R",1],[1,4,"3"],[1,7,"5"],[2,5,"♭7"],[2,7,"R",1],[3,6,"3"],[4,5,"5"],[5,5,"R",1]], button: "Hear A7 arpeggio" } },
    { h: "Target the 3rd", p: "<p>Over A – D – E, the 3rds are C♯, F♯ and G♯. Land on them on beat 1 of each new chord, and fill in with pentatonic notes in between.</p>",
      chart: ["A", "D", "E", "A"], band: "I IV V in A", bandLabel: "Solo over A – D – E – A" },
  ],
  mistakes: [
    ["You land on the 3rd late.", "Plan backwards: know where the next 3rd is a beat before the change."],
    ["It sounds like exercises.", "Add rhythm and a bend. A chord tone with feel beats ten scale notes."],
    ["You forget which note is the 3rd.", "Say the interval names out loud as you play the arpeggio."],
  ],
},
"L4-4": {
  tip: "don't learn modes as new shapes. Learn which one note changes, and listen for it.",
  why: "Modes are scales with one note changed, and each changed note has its own colour. You only need a few: natural minor, Dorian (minor with a bright 6th) and Mixolydian (major with a ♭7). Match the mode to the chords and the right notes come for free.",
  blocks: [
    { h: "A Dorian", p: "<p>A natural minor with one change: F becomes <strong>F♯</strong> (the 6th). That one note makes minor sound hopeful and funky instead of sad.</p>",
      neck: { lo: 4, hi: 9, notes: [[0,5,"A",1],[0,7],[0,8],[1,5],[1,7],[1,9,"6"],[2,5],[2,7,"A",1],[3,4],[3,5],[3,7],[4,5],[4,7,"6"],[4,8],[5,5,"A",1]], button: "Hear A Dorian (6th marked)" },
      chart: ["Am7", "Am7", "D", "D"], band: "Dorian vamp", bandLabel: "Improvise in A Dorian over Am7 – D" },
    { h: "A Mixolydian", p: "<p>A major with one change: G♯ becomes <strong>G</strong> (the ♭7). That's the sound of classic rock, blues and country.</p>",
      neck: { lo: 3, hi: 8, notes: [[0,5,"A",1],[0,7],[1,4],[1,5],[1,7],[2,4],[2,5,"♭7"],[2,7,"A",1],[3,4],[3,6],[3,7],[4,5],[4,7],[4,8,"♭7"],[5,5,"A",1]], button: "Hear A Mixolydian (♭7 marked)" },
      chart: ["A", "A", "G", "D"], band: "Mixolydian vamp", bandLabel: "Improvise in A Mixolydian over A – G – D" },
    { h: "How to choose", steps: ["Minor chord with a major IV chord (Am to D)? Use Dorian.", "Major chord with a ♭VII chord (A to G)? Use Mixolydian.", "Minor with minor iv (Am to Dm)? Use natural minor.", "Not sure? Start with pentatonic, then add the mode's special note."] },
  ],
  songs: "<em>Oye Como Va</em> is Dorian; <em>Sweet Home Alabama</em> and <em>Norwegian Wood</em> are Mixolydian.",
  mistakes: [
    ["Everything sounds like plain minor.", "You're not playing the special note enough. Land on it and hold it."],
    ["You pick a mode from a chart, not your ears.", "Play the vamp, then try both modes. Your ears decide."],
    ["Modes feel like five new shapes.", "They're your major scale and pentatonic shapes with one note moved."],
  ],
},
"L4-5": {
  tip: "speed is a by-product of accuracy. If it's sloppy at 100, practise at 90 until it's perfect, then go to 94.",
  why: "Clean, fast playing comes from small, efficient motions and a system for raising your speed without building bad habits.",
  blocks: [
    { h: "Alternate picking", p: "<p>Down, up, down, up — strictly, even when changing strings. Practise this one-finger-per-fret drill on every string:</p>",
      neck: { lo: 4, hi: 9, notes: [[0,5],[0,6],[0,7],[0,8],[1,5],[1,6],[1,7],[1,8],[2,5],[2,6],[2,7],[2,8],[3,5],[3,6],[3,7],[3,8]], button: "Hear the 1-2-3-4 drill", say: (s, f) => `${["low E","A","D","G","B","high e"][s]} string, fret ${f}` } },
    { h: "The speed ladder", steps: ["Find the tempo where you play it perfectly 4 times in a row.", "Raise the metronome by 4 bpm. Play it 4 times.", "Clean? Go up again. Sloppy? Drop 8 bpm and climb again.", "Write down your clean top speed every day."] },
    { h: "Economy picking", p: "<p>When you move to the next string in the same direction, let the pick fall through in one motion — like a small sweep. It saves a stroke and smooths out three-notes-per-string runs.</p>" },
    { h: "Mute everything", steps: ["Picking-hand palm mutes the strings below the one you're playing.", "Fretting-hand fingers lightly touch the strings above.", "Play a fast line with distortion: if anything else rings, find which hand isn't muting."] },
  ],
  mistakes: [
    ["Your hand tenses up as you speed up.", "Stop and shake it out. Speed needs relaxation; tension is the limit."],
    ["The pick moves too far.", "Keep the pick within a few millimetres of the strings."],
    ["Your hands aren't together.", "Slow down until every note is picked exactly as the finger lands."],
  ],
},
"L4-6": {
  tip: "in funk, the hand never stops. Ghost strokes keep the time; only a few strokes actually hit.",
  why: "Funk, R&amp;B and reggae guitar is about rhythm, not chords. Small chord shapes, muted scratching and precise placement turn one chord into a whole groove.",
  blocks: [
    { h: "The funk chord: E9", chords: ["E9", "E7#9"], p: "<p>E9 sits at fret 7, so it's easy to slide a fret up or down. The 7♯9 next to it is the gritty ‘Hendrix chord’.</p>" },
    { h: "Sixteenth scratching", p: "<p>Most strokes are muted scratches (×). Only a few let the chord ring. Keep the hand moving in sixteenths the whole time:</p>",
      rhythm: { pattern: "XXDXXXDXXDXXXXDX", chord: "E9", button: "Play the scratch groove on E9", legend: "× muted scratch · ↓ chord stab" } },
    { h: "Lock in with the band", chart: ["E9", "E9", "E9", "E9"], band: "Funk E9", bandLabel: "Groove on E9 with the band" },
    { h: "The reggae skank", p: "<p>Short, crisp chords on the off-beats — the “&amp;”s — and silence on the beats. Let go of the chord right after each strum so it stays short.</p>",
      rhythm: { pattern: "-D-D-D-D", chord: "Am", button: "Play the skank on Am", legend: "chords only on the “&”" } },
  ],
  songs: "Nile Rodgers (<em>Le Freak</em>) and James Brown's guitarists built careers on one-chord grooves; Bob Marley's <em>Stir It Up</em> is a classic skank.",
  mistakes: [
    ["The groove speeds up.", "Funk sits slightly behind the beat. Relax and let the drums lead."],
    ["Chord stabs ring too long.", "Release pressure right after the strum so the chord cuts off."],
    ["Scratches sound like notes.", "Fretting hand touches the strings without pressing at all."],
  ],
},
"L4-7": {
  tip: "loop just two seconds of music. Most people try to learn too much at once.",
  why: "Learning songs by ear is the fastest way to grow as a musician. You'll pick up phrasing that never makes it into tab, and soon you'll hear chord changes in your head without a guitar.",
  blocks: [
    { h: "Intervals with song cues", p: "<p>An interval is the distance between two notes. Match each one to a song you know. Press play and sing the reference:</p>",
      neck: { lo: 0, hi: 12, notes: [[1,0,"A",1],[1,3,"m3"],[1,0,"A",1],[1,4,"M3"],[1,0,"A",1],[1,5,"4th"],[1,0,"A",1],[1,7,"5th"],[1,0,"A",1],[1,12,"8ve"]], button: "Hear five intervals from A", say: (s, f, l) => ({ "m3": "minor 3rd — like Greensleeves", "M3": "major 3rd — like When the Saints", "4th": "perfect 4th — like Here Comes the Bride", "5th": "perfect 5th — like Twinkle Twinkle", "8ve": "octave — like Somewhere Over the Rainbow" })[l] || "A" } },
    { h: "Learn a song in four passes", steps: [
      "Find the key: hum the note that feels like home and find it on the guitar.",
      "Find the bass notes: they tell you the root of each chord.",
      "Decide major or minor for each chord by ear.",
      "Then the details: riffs, fills and solos, two seconds at a time." ] },
    { h: "Use the right tools", steps: ["Slow the track down without changing pitch (most music apps and players have a speed setting).", "Loop the section you're learning.", "Write it down as tab as you go, so you don't lose it."] },
  ],
  mistakes: [
    ["Everything sounds too fast.", "Slow it to 50–70% speed. Speed it back up when you know it."],
    ["You can't hear the bass.", "Use headphones and turn the bass up with an EQ."],
    ["You give up after an hour.", "Start with bass lines and simple riffs. Build up to solos."],
  ],
},
"L4-8": {
  tip: "record every idea on your phone the moment you have it. You will forget it, and the best ideas come when you're not trying.",
  why: "Songwriting is made of pieces you already know: progressions, riffs and rhythm. The trick is making each section feel different and leaving space for the voice.",
  blocks: [
    { h: "Sections that contrast", p: "<p>Change at least one thing between verse and chorus: chords, rhythm, register or energy. A quiet fingerpicked verse into a loud strummed chorus is the oldest trick there is, because it works.</p>" },
    { h: "Borrowed chords for surprise", p: "<p>Two favourite surprises in a major key: the <strong>♭VII</strong> (B♭ in the key of C) and the <strong>minor iv</strong> (Cm in the key of G). They come from the parallel minor key and sound bittersweet.</p>",
      chords: ["Bb", "Cm"], chart: ["C", "B♭", "F", "C"], band: "Borrowed bVII", bandLabel: "Hear C – B♭ – F – C" },
    { band: "Borrowed iv", chart: ["G", "B", "C", "Cm"], bandLabel: "Hear G – B – C – Cm" },
    { h: "Write a riff", steps: ["Take three or four notes from a pentatonic position.", "Give them a strong rhythm: repeat it twice, change the ending the third time.", "Loop it over a drum beat. If you're still nodding after a minute, keep it."] },
  ],
  songs: "<em>Hey Jude</em>'s outro uses the ♭VII; <em>Creep</em> famously goes G – B – C – Cm.",
  mistakes: [
    ["Verse and chorus sound the same.", "Change the rhythm or move the chorus higher on the neck."],
    ["You never finish songs.", "Give yourself a deadline. A finished simple song teaches more than ten unfinished great ones."],
    ["The guitar fights the singer.", "Play less while there's singing; fill the gaps between lines."],
  ],
},
});

// ============================== LEVEL 5 ==============================
Object.assign(window.DEEP, {
"L5-1": {
  tip: "you rarely need every note of an extended chord. Keep the 3rd and 7th — they define the chord — and add the colour note on top.",
  why: "Extended chords stack more thirds on top of a 7th chord: the 9th, 11th and 13th. On guitar you leave notes out — usually the 5th, sometimes the root — so the chord fits under four fingers and sounds clear.",
  blocks: [
    { h: "Building up", p: "<p>C major 7 is C E G B. Add D (the 9th) and you have Cmaj9. Leave out G and it still sounds complete. Below are some of the most useful voicings:</p>",
      chords: ["Cmaj9", "Am9", "G13", "E9"] },
    { h: "Half-diminished and diminished", p: "<p><strong>m7♭5</strong> is dark and unresolved; it's the ii chord in minor keys. <strong>dim7</strong> is fully symmetrical: move it three frets and it's the same chord, which makes it a great passing chord.</p>",
      chords: ["Bm7b5", "Bdim7"] },
    { h: "Drop-2 voicings", p: "<p>Take a close chord, with its notes stacked as tightly as possible, and drop the second-highest note down an octave. Cmaj7 stacked close is C E G B; drop the G and you get G C E B, which fits neatly on the top four strings:</p>",
      chords: ["Cmaj7-drop2"] },
    { h: "Hear the neo-soul sound", chart: ["Cmaj9", "Am9", "Cmaj9", "Am9"], band: "Neo-soul", bandLabel: "Play Cmaj9 – Am9" },
  ],
  mistakes: [
    ["Chords sound muddy.", "Leave out the 5th, and keep extensions on the higher strings."],
    ["You can't read chord symbols fast.", "Learn one voicing per chord type first. Add more later."],
    ["Everything sounds jazzy and samey.", "Use extended chords for colour on a few chords, not all of them."],
  ],
},
"L5-2": {
  tip: "keep the voicings small and close together. In a ii–V–I, only one or two notes should move between chords.",
  why: "The ii–V–I is the backbone of jazz: a chord built on the 2nd note of the key, then the 5th, then home. Learn it in major and minor and you'll recognise it in nearly every standard.",
  blocks: [
    { h: "Major ii–V–I in C", chords: ["Dm7-barre", "G7-shell", "Cmaj7-barre"], chart: ["Dm7", "G7", "Cmaj7", "Cmaj7"], band: "ii V I in C", bandLabel: "Comp through Dm7 – G7 – Cmaj7" },
    { h: "Minor ii–V–i in A", chords: ["Bm7b5", "E7", "Am"], chart: ["Bm7♭5", "E7", "Am", "Am"], band: "minor ii V i", bandLabel: "Comp through Bm7♭5 – E7 – Am" },
    { h: "Comping", p: "<p>Comping means accompanying. Don't strum every beat: play short chords on off-beats, leave gaps, and answer the soloist. Try the classic ‘Charleston’ rhythm: a chord on beat 1 and on the “&amp;” of 2.</p>",
      rhythm: { pattern: "D--D----", chord: "Dm7-barre", button: "Charleston comp on Dm7", legend: "chord on 1 and the & of 2" } },
    { h: "Around the cycle", steps: ["Play the ii–V–I in C.", "Move it down a whole step: Cm7 – F7 – B♭maj7.", "Keep going down in whole steps until you're back to C.", "Then try the A-string-root version so you switch between two positions."] },
  ],
  songs: "<em>Autumn Leaves</em> and <em>Fly Me to the Moon</em> are built almost entirely from ii–V–Is.",
  mistakes: [
    ["Changes feel rushed.", "Slow the tempo until you can think one chord ahead."],
    ["Comping is too busy.", "Play half as much. Leave room for the soloist."],
    ["You only know one position.", "Learn the same ii–V–I with root on the low E and on the A string."],
  ],
},
"L5-3": {
  tip: "sing the guide-tone line before you improvise. If you can sing it, you'll hear the changes while you play.",
  why: "Pentatonics only go so far over jazz changes. To make the harmony audible, use notes that belong to each chord, approach them from a half step away, and bring in harmonic minor over the V7 in minor keys.",
  blocks: [
    { h: "Guide tones", p: "<p>The 3rd and 7th of each chord are its ‘guide tones’. Over Dm7 – G7 – Cmaj7 they move by tiny steps: C → B → B and F → F → E. Play them slowly:</p>",
      neck: { lo: 0, hi: 7, notes: [[3,5,"C (7th of Dm7)"],[3,4,"B (3rd of G7)"],[3,4,"B (7th of Cmaj7)"],[4,6,"F (3rd of Dm7)"],[4,6,"F (7th of G7)"],[4,5,"E (3rd of Cmaj7)"]], button: "Hear both guide-tone lines", say: (s, f, l) => l } },
    { h: "Harmonic minor over the V7", p: "<p>In A minor, E7 contains G♯, which isn't in the natural minor scale. A harmonic minor raises G to G♯, so it fits E7 perfectly and creates that exotic pull back to Am.</p>",
      neck: { lo: 4, hi: 9, notes: [[0,5,"A",1],[0,7],[0,8],[1,5],[1,7],[1,8],[2,6,"G♯"],[2,7,"A",1],[3,4],[3,5],[3,7],[4,5],[4,6],[4,9,"G♯"],[5,5,"A",1]], button: "Hear A harmonic minor" },
      chart: ["Bm7♭5", "E7", "Am", "Am"], band: "minor ii V i", bandLabel: "Improvise over Bm7♭5 – E7 – Am" },
    { h: "Enclosures", p: "<p>Circle a target note before landing on it: one step above, one half-step below, then the target. Here's an enclosure around C on the B string:</p>",
      neck: { lo: 0, hi: 4, notes: [[4,3,"D"],[4,0,"B"],[4,1,"C — target"]], button: "Hear the enclosure", say: (s, f, l) => l } },
  ],
  mistakes: [
    ["Solos still sound like blues.", "Land on the 3rd of each chord as it arrives, every time, for a week."],
    ["Harmonic minor sounds wrong over Am.", "Use its G♯ over E7 only. Go back to natural minor over Am."],
    ["Enclosures sound random.", "They only work if the target lands on a strong beat."],
  ],
},
"L5-4": {
  tip: "practise every technique at a slow, clean tempo first. These tricks only impress when every note is clear.",
  why: "Legato, tapping, sweeping and hybrid picking each give you a new sound. Learn them one at a time, slowly, and always use them inside real music.",
  blocks: [
    { h: "Legato: three notes per string", p: "<p>Pick only the first note on each string, then hammer the rest. Ascending A natural minor:</p>",
      neck: { lo: 4, hi: 10, notes: [[0,5],[0,7],[0,8],[1,5],[1,7],[1,8],[2,5],[2,7],[2,9],[3,5],[3,7],[3,9]], button: "Hear the legato run" } },
    { h: "Two-hand tapping", steps: ["Hold fret 5 on the B string with finger 1 and fret 8 with finger 4.", "Tap fret 12 with a picking-hand finger.", "Pull the tapping finger off sideways to sound fret 5, then hammer fret 8.", "Repeat: tap – pull – hammer, in even triplets."],
      neck: { lo: 4, hi: 13, notes: [[4,12,"tap"],[4,5,""],[4,8,""],[4,12,"tap"],[4,5,""],[4,8,""]], button: "Hear the tapping pattern" } },
    { h: "Sweep picking", p: "<p>One continuous motion of the pick across the strings, like a slow strum, with each note sounding separately. A minor across three strings:</p>",
      neck: { lo: 11, hi: 17, notes: [[3,14,"A"],[4,13,"C"],[5,12,"E"],[5,17,"A"],[5,12,"E"],[4,13,"C"],[3,14,"A"]], button: "Hear the sweep" } },
    { h: "Hybrid picking", p: "<p>Hold the pick normally and pluck higher strings with your middle and ring fingers. It lets you jump strings instantly and gives country ‘chicken-pickin’’ its snap.</p>" },
  ],
  mistakes: [
    ["Legato notes fade.", "Hammer harder and closer to the fret. Each note should match the picked one."],
    ["Sweeps sound like a strum.", "Lift each finger as soon as its note has sounded."],
    ["Tapping is noisy.", "Mute the other strings with the fretting hand's spare fingers."],
  ],
},
"L5-5": {
  tip: "count odd meters as groups of 2s and 3s. 7/8 is just 2 + 2 + 3. You don't need to count to seven.",
  why: "Feel is where you put the note inside the beat. Odd meters, swing, and playing slightly ahead of or behind the click are the tools that make your rhythm sound like you.",
  blocks: [
    { h: "5/4", p: "<p>Five beats per bar, often felt as 3 + 2. Clap it with the accents:</p>",
      rhythm: { pattern: "C-C-C-C-C-", chord: "Em", counts: "1 & 2 & 3 & 4 & 5 &", accents: [6], button: "Clap 5/4", legend: "groups of 3 + 2" } },
    { h: "7/8", p: "<p>Seven eighth notes per bar, grouped 2 + 2 + 3:</p>",
      rhythm: { pattern: "C-C-C--", chord: "Em", counts: "1 2 1 2 1 2 3", per: 1, accents: [2, 4], button: "Clap 7/8", legend: "2 + 2 + 3" } },
    { h: "6/8", p: "<p>Six eighth notes in two groups of three. It feels like a slow rolling waltz.</p>",
      rhythm: { pattern: "DDDDDD", chord: "Am", counts: "1 2 3 4 5 6", per: 3, accents: [3], button: "Strum 6/8 on Am", legend: "1 2 3 · 4 5 6" } },
    { h: "Straight vs. swing", p: "<p>Same eighth notes, two feels. Switch between them without changing tempo:</p>",
      rhythm: { pattern: "DUDUDUDU", chord: "E7", button: "Straight" } },
    { rhythm: { pattern: "DUDUDUDU", chord: "E7", swing: true, button: "Swung" } },
    { h: "Ahead and behind", steps: ["Set the metronome to 70.", "Play quarter notes exactly on the click until the click disappears.", "Now play very slightly late: it should feel laid back, not wrong.", "Then slightly early: it should feel urgent.", "Next, set the metronome to click only on 2 and 4, then once per bar."] },
  ],
  songs: "<em>Take Five</em> is in 5/4; <em>Money</em> is in 7/4; <em>House of the Rising Sun</em> is in 6/8.",
  mistakes: [
    ["You add an extra beat in odd meters.", "Count the groups out loud: “one-two, one-two, one-two-three”."],
    ["Swing turns into a gallop.", "Swing is relaxed: think “long-short”, not “dotted”."],
    ["Behind the beat turns into late.", "Record yourself. Laid back still lands with the drums."],
  ],
},
"L5-6": {
  tip: "pick a key where the melody sits on the top strings and the important bass notes are open strings. Half the work is done for you.",
  why: "Solo guitar arranging means one guitar plays melody, bass and harmony at once. It's the sound of fingerstyle players and classical guitar, and it's how a song can stand on its own without a singer.",
  blocks: [
    { h: "The three layers", steps: ["<strong>Melody</strong> on top, on the B and high e strings, played with the ring or middle finger.", "<strong>Bass</strong> on the bottom, with the thumb, on the chord's root.", "<strong>Harmony</strong> in between, only when there's room."] },
    { h: "Amazing Grace in G", p: "<p>A traditional song, so it's free to arrange. Here's the opening melody on the top strings. Play the low G (low E string, fret 3) with your thumb under the first strong melody note.</p>",
      neck: { lo: 0, hi: 8, notes: [[4,3,"D"],[0,3,"bass G",1],[5,3,"G"],[5,7,"B"],[5,3,"G"],[5,7,"B"],[5,5,"A"],[5,3,"G"],[5,0,"E"],[4,3,"D"]], button: "Hear the melody with its bass note", say: (s, f, l) => l } },
    { h: "Alternate tunings", p: "<p>Changing the tuning gives you new open strings to ring under the melody:</p><ul><li><strong>DADGAD</strong>: lower the low E, B and high e by a whole step. Big, Celtic-sounding drones.</li><li><strong>Open D</strong> (D A D F♯ A D): strum the open strings and you get a D chord.</li><li><strong>Open G</strong> (D G D G B D): the classic slide and Keith Richards tuning.</li></ul>" },
  ],
  songs: "<em>Black Mountain Side</em> and <em>Kashmir</em> use DADGAD; <em>Start Me Up</em> and <em>Brown Sugar</em> use open G.",
  mistakes: [
    ["The melody gets lost.", "Play melody notes louder than the bass and harmony. Practise the melody alone first."],
    ["The bass stops when the melody moves.", "Learn the bass line alone too, then put them together slowly."],
    ["Retuning takes forever.", "Use a clip-on tuner and retune only the strings that change."],
  ],
},
"L5-7": {
  tip: "fix it at the source. Moving the mic two inches does more than any plugin.",
  why: "A home studio can make records that sound professional. You only need a few pieces of gear and a clear plan for getting the sound in cleanly.",
  blocks: [
    { h: "The signal chain", steps: ["Guitar or microphone → audio interface (turns sound into data).", "Interface → computer running a DAW (recording software such as GarageBand, Reaper or Logic).", "Monitor through the interface's headphone jack so there's no delay.", "For electric guitar, record the dry signal (DI) and use an amp simulator, so you can change the tone later."] },
    { h: "Levels", p: "<p>Set the input gain so your loudest playing peaks around <strong>−12 dB</strong>. Never let it reach 0 dB: digital clipping can't be fixed afterwards. It's fine if it looks quiet — you'll turn it up in the mix.</p>" },
    { h: "Mic placement", steps: ["Acoustic: one mic about 15–30 cm away, pointed where the neck meets the body (around the 12th fret). Pointing at the sound hole gets boomy.", "Amp: close to the grille, aimed at the edge of the speaker cone for a warmer tone or the centre for a brighter one.", "Move the mic, listen on headphones, record a test, repeat."] },
    { h: "A simple mix", steps: ["Double-track rhythm guitars: record the part twice and pan one left, one right.", "Cut low end below about 80–100 Hz on guitars so they don't muddy the bass.", "Use a little compression to even out the level.", "Keep the lead guitar in the centre, a bit louder than the rhythm."] },
  ],
  mistakes: [
    ["Recordings sound distorted.", "Your gain is too high. Lower it until peaks are around −12 dB."],
    ["You hear a delay while playing.", "Monitor through the interface (direct monitoring), not the computer."],
    ["The mix is muddy.", "Too much low end. Cut the lows on everything except bass and kick."],
  ],
},
"L5-8": {
  tip: "practise starting and ending songs. Audiences remember beginnings and endings; nobody notices a small mistake in the middle.",
  why: "Playing for people is a skill of its own. Preparation, a reliable setup and a plan for mistakes let you relax enough to sound like yourself.",
  blocks: [
    { h: "Build a set", steps: ["Open with something you can play in your sleep.", "Vary tempo and key so songs don't blur together.", "Put your strongest song near the end, and end on something upbeat.", "Plan what you'll say between songs, and how long each gap is."] },
    { h: "Handling nerves", steps: ["Rehearse the set standing up, exactly as you'll play it.", "Do a ‘mock gig’ once a week: no stopping, whatever happens.", "If you make a mistake, keep the rhythm going. The beat matters more than the note.", "Breathe out slowly before the first song."] },
    { h: "Reliable gear", steps: ["Keep the signal chain simple: fewer cables and pedals, fewer things to break.", "Carry spare strings, a spare cable, a tuner and batteries.", "Tune between songs, quickly and quietly."] },
    { h: "Finding your style", p: "<p>Pick three players you love. Learn one song from each by ear. Notice what you keep coming back to — a type of bend, a rhythm, a chord colour. Combine those habits, and that mix is your style.</p>" },
  ],
  mistakes: [
    ["You stop when you make a mistake.", "Practise playing through mistakes on purpose. Keep the beat no matter what."],
    ["Songs run together.", "Change key or tempo between songs, and plan each transition."],
    ["You sound like a copy.", "Copying is how everyone starts. Combine several influences and your own sound appears."],
  ],
},
});
