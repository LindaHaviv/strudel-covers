// @title The End of the World x Skyfall
// @by Linda Vivah
// @original Sienna Spiro, Adele
// @key B major to C minor
// @bpm 68.669
// @added 2026-12-25

// THE END OF THE WORLD x SKYFALL: backing track for a mashup cover
// Try values here by ear: change one, then press ctrl + enter to hear it.
// Notes: worked out from the two recordings (WORLD, Skyfall bass and guitar), plus written parts (described below).
// Form: one band (the WORLD band) plays the whole file at one beat. After the key lift the song is in C minor with a straight 16-step rhythm.
// The list of parts (which plays, in order, for how many bars) is group 2.
//   The End of the World: B major, 68.669 BPM, 12 steps per bar. One verse only, cut from two halves of the recording (source bars 3-6 and 15-18).
//   Lift bar (bar 10): source bar 34, B major on beats 1 and 2 as recorded. On beats 3 and 4 (G major) each pitched lane holds what it plays at beat 3: bass g1, piano g2, strings [g4,b4], guitar [g2,d3].
//                      The drums play a short straight fill there (kick, snare 8ths, snare 16ths, two low toms), so the ear hears the straight split before the chorus.
//   Skyfall chorus: C minor, at the WORLD beat. Its own straight rhythm: 16 steps per bar (each beat in 2 and 4, not in 3).
//                   A crash on its first downbeat, a low tom at its end. The WORLD band plays bass, guitar and drums. The piano and the strings are written from the chord chart (the strings also from the vocal line); the hi-hat is written.
//   Ending: one held C minor chord (low C in the bass, a C minor chord in the strings and in the piano), then 1 empty bar for the tail of the reverb.
// Read it top to bottom: 1 tempo, 2 song (the list of parts), 3 notes, 4 dynamics, 5 mix, 6 effect aliases, 7 instruments and sections, 8 play.
// Names ending in World belong to The End of the World, names ending in Skyfall to the Skyfall chorus. EXTRAS are the hand-written parts.

// ---------- 1. TEMPO ----------
// One cycle = one 4/4 bar = 4 beats. One tempo for the whole file: the WORLD tempo, so the beat never changes. WORLD bars have 12 steps (each beat in 3), Skyfall bars have 16 steps (each beat in 4); both fill one cycle.
const WORLD_BPM = 68.669
setcpm(WORLD_BPM / 4)

// ---------- 2. SONG: what plays, in order ----------
// [number of bars, part]. Change a bar count or the order here to try things by ear.
// Bar ranges and start times are in the comments. Group 8 plays this list. Part names are in single quotes on purpose.
const SONG = [
  [2, 'intro'],   // bars 1-2    0:00  The End of the World: intro
  [4, 'verse1'],  // bars 3-6    0:07  verse, first half (from the recording's first verse)
  [4, 'verse2'],  // bars 7-10   0:21  verse, second half (from its second verse); bar 10 is the lift bar
  [8, 'chorus'],  // bars 11-18  0:35  Skyfall chorus, C minor
  [2, 'ending'],  // bars 19-20  1:03  one held C minor bar, then 1 empty bar
]

// ---------- 3. NOTES ----------
// ===== 3a. THE END OF THE WORLD (bars 1-10, 12 steps per bar; the lift bar, bar 10, is two halves: [[beats 1-2 on 6 steps] [beats 3-4 on 8 steps]]) =====
// One [ ] = one bar. "~" = rest. "@3" = hold for 3 steps. "[a,b]" = notes together.
// Key: B major. A lane with "~" is silent in that section of the recording.
//   intro  : every instrument plays from bar 1, bars 1-2
//   verse1 : bars 3-6 of this file. One verse only: they are the first half of the recording's first verse (source bars 3-6)
//   verse2 : bars 7-10 of this file. They are the second half of the recording's second verse (source bars 15-18). Bar 10 is the lift bar (source bar 34)

const BASS_WORLD = {
  intro: `<
    [b1@5 b1 a#1@2 a#1 a#1 a#1@2]
    [g#1@6 f#1@6]
  >`,
  verse1: `<
    [b1@3 b1@5 b1@3 ~]
    [f#1@11 ~]
    [g#1@11 ~]
    [d#2@11 ~]
  >`,
  verse2: `<
    [~ e2@3 e2 d#2 c#2 c#2@4 ~]
    [d#2 d#2 ~ ~ ~ ~ g#1@6]
    [c#2 c#2@4 ~ f#1@6]
    [[b1@5 ~] g1]
  >`
}

const PIANO_WORLD = {
  intro: `<
    [[b2,d#3] [b2,d#3,f#3] b2 d#3 b4 f#4 [a#2,c#4] [a#2,f#4]@2 [f#4,a#4] f#4 [c#4,f#4,a#4]]
    [[g#2,b3,d#4] g#3 [g#2,d#4,b4] [d#3,b4] ~ g#4 [f#2,a#3]@3 [f#2,a#4]@2 f#3]
  >`,
  verse1: `<
    [d#3@2 [b2,f#3] [b2,f#3] [b2,d#4,f#4] [b2,d#4] [b3,f#4] [b1,d#4] [b2,f#4] b3 ~ d#4]
    [[c#3,f#3,a#3] f#2 f#3 [a#3,f#4] f#4 c#3 [f#3,a#3] [c#4,f#4] [a#3,f#4] [c#3,f#4,a#4] f#4 f#4]
    [[g#2,d#3] [d#3,g#3]@2 [g#3,b3,d#4]@2 [g#3,d#4] b3 [g#3,d#4] d#4 ~ d#4 d#4]
    [[d#3,a#3,f#4] [d#3,f#4] f#4 [d#3,a#4] [a#3,f#4]@2 [f#3,a#3] d#4 ~ a#4 [f#3,a#3] ~]
  >`,
  verse2: `<
    [[e2,g#3] e2 g#4 b2 e4 ~ c#2 c#2 e4 e4 ~ ~]
    [[d#2,f#4] f#4 f#4@3 [d#2,f#4] g#2@4 [g#2,c4]@2]
    [c#2 [c#2,e4] c#3 ~ ~ ~ [f#2,a#3,c#4]@2 [a#3,f#4] [f#4,a#4,c#5] ~ ~]
    [[~@3 d#5 ~@2] g2]
  >`
}

const STRINGS_WORLD = {
  intro: `<
    [~ b2@2 b3@3 a#2 c#4 [c#5,a#5]@2 [a#4,d#5]@2]
    [~ [g#3,b4] g#2 g#4@4 [f#3,c#4] f#4@4]
  >`,
  verse1: `<
    ~
    [~ ~ f#4 a#3@3 ~ ~ ~ ~ c#4@2]
    [~ g#4 b3 b4@2 ~ ~ ~ ~ ~ b4@2]
    [~ ~ ~ a#4 a#3@2 ~ [f#4,d#5]@3 d#4 a#4]
  >`,
  verse2: `<
    [~ [e2,g#4]@2 c#5@3 c#2 c#3@2 g#4@2 ~]
    [~ [d#2,f#4]@2 a#4@3 [g#2,d#4]@2 c4@4]
    [~ [g#3,c#4] c#3@4 [f#2,a#4] f#4 f#3@4]
    [[b2 [d#4,b4]@4 ~] [g4,b4]]
  >`
}

const GUITAR_WORLD = {
  intro: `<
    [[b2,d#3] b2@2 [b2,d#4] [d#4,f#4,b4]@2 a#2 a#2 a#2 [a#2,c#4] a#3 d#3]
    [[g#2,b3] d#3@2 [g#2,b4]@2 [g#2,d#4] f#2 f#2 f#2 f#3 f#3 [f#3,e4]]
  >`,
  verse1: `<
    [[b3,d#4] [b2,f#3,d#4]@3 d#4@3 ~ [b2,d#4]@2 ~ ~]
    [[c#3,f#3] a#3 f#3 [a#3,f#4] [c#4,f#4]@2 ~ c#4 ~ ~ [a#3,c#4] ~]
    [[g#3,b3,d#4] [g#3,b3,d#4]@2 b3@2 d#4 b3@3 ~ g#3 ~]
    [[f#3,a#3] d#3@2 f#4 [d#4,f#4] d#4 ~ ~ ~ ~ ~ ~]
  >`,
  verse2: `<
    [[e2,g#3,b3] [e2,b3] e3 [b2,e3,g#3]@2 [e3,b3] [g#3,c#4] [g#3,e4] c#4@2 ~ e4]
    [[d#3,a#3] [d#3,f#4] f#4@2 [d#3,f#4,a#4] [d#4,d5] [g#2,c4]@3 f#4 f#4 ~]
    [[g#3,e4] e4@2 e4@2 e4 [c#4,f#4] e4 [b3,e4] [c#4,f#4] ~ ~]
    [[b2 [b3,d#4]@2 ~@3] [g2,d3]]
  >`
}

// DRUMS: one line per bar, 12 steps each (the lift bar, bar 10: two halves, 6 steps then 8 steps). bd = kick, sd = snare, hh = hat, ~ = nothing.
const DRUMS_WORLD = {
  intro: {
    kick: `<
      [bd ~ ~ ~ ~ bd bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~]
    >`,
    snare: `<
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
    >`,
    hat: "~"
  },
  verse1: {
    kick: `<
      [bd ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ bd bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ ~ bd ~ ~ ~ ~ bd]
    >`,
    snare: `<
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
    >`,
    hat: `<
      ~
      ~
      ~
      [~ ~ ~ ~ ~ ~ ~ ~ hh ~ ~ ~]
    >`
  },
  verse2: {
    kick: `<
      [bd ~ ~ ~ ~ bd bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ bd bd ~ ~ ~ ~ ~]
      [bd ~ ~ ~ ~ bd bd ~ ~ ~ ~ ~]
      [[bd ~@2 bd ~ bd] [bd ~ ~ ~ ~ ~ ~ ~]]
    >`,
    snare: `<
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [~ ~ ~ sd ~ ~ ~ ~ ~ sd ~ ~]
      [[sd ~@2 sd ~ sd] [sd ~ sd ~ sd sd ~ ~]]
    >`,
    hat: `<
      ~
      ~
      ~
      [[~@3 hh ~ hh] ~]
    >`
  }
}

// ===== 3b. SKYFALL chorus: chorus bars 1-8 (bars 11-18 of this file; bars 27-34 of the recording), 16 steps per bar =====
// One [ ] = one bar. "~" = rest. "@3" = hold for 3 steps. "[a,b]" = notes together.
// Key: C minor. A lane with "~" is silent in that section.
//   chorus : drums and the full band, chorus bars 1-8 (bars 11-18 of this file; bars 27-34 of the recording)

// The chorus BASS: every half bar starts with the chart's bass note (G1-F#2), held to the next bass note. Recorded bass notes stay only if the bass stem supports them
// and they are chord tones of their half bar; they are folded into G1-F#2 (the same low register as the verse bass).
const BASS_SKYFALL = {
  chorus: `<
    [c2 c2@5 c2 c2 bb1 c2@2 ~ bb1 bb1 bb1 bb1]
    [ab1 ab1@6 ~ g1@5 g1 g1 ~]
    [f2@8 eb2@8]
    [d2 d2 d2 ~@2 ab1 d2 ~ g1 g1@4 ~@3]
    [c2 c2 c2@2 c2@2 ~@2 bb1@2 c2 ~@2 bb1 bb1 ~]
    [ab1 ab1@6 ~ g1@5 g1 g1 ~]
    [f2@8 eb2@4 eb2 eb2@2 ~]
    [d2 d2 d2 d2 d2 d2 ~@2 g1@5 g1@2 ~]
  >`
}

// The chorus PIANO is written from the chord chart, not from the recording (the Skyfall recording has no piano in the chorus).
// Chart, two chords per bar: Cm Cm/Bb | Ab Ab/G | Fm7 Fm/Eb | Dm7b5 G7 | Cm Cm/Bb | Ab Ab/G | F F7/Eb | D7b9 G7
// Right hand: close voicings around C4 to C5. Left hand: the bass note of the chord, 1 to 2 octaves down, not below C2.
// Rhythm: straight eighth notes. Per half bar (8 steps): the block chord with the bass note on step 0, then single chord tones on steps 2, 4 and 6.
const PIANO_SKYFALL = {
  chorus: `<
    [[c3,c4,eb4,g4]@2 eb4@2 g4@2 c4@2 [bb2,c4,eb4,g4]@2 eb4@2 g4@2 c4@2]
    [[ab2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2 [g2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2]
    [[f2,c4,eb4,f4,ab4]@2 eb4@2 f4@2 ab4@2 [eb2,c4,f4,ab4]@2 f4@2 ab4@2 c4@2]
    [[d2,c4,d4,f4,ab4]@2 d4@2 f4@2 ab4@2 [g2,b3,d4,f4,g4]@2 d4@2 f4@2 g4@2]
    [[c3,c4,eb4,g4]@2 eb4@2 g4@2 c4@2 [bb2,c4,eb4,g4]@2 eb4@2 g4@2 c4@2]
    [[ab2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2 [g2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2]
    [[f2,c4,f4,a4]@2 f4@2 a4@2 c4@2 [eb2,c4,eb4,f4,a4]@2 eb4@2 f4@2 a4@2]
    [[d2,c4,eb4,f#4,a4]@2 eb4@2 f#4@2 a4@2 [g2,b3,d4,f4,g4]@2 d4@2 f4@2 g4@2]
  >`
}

// The strings pad, bar by bar (two half bars per bar; '=' means held from the previous half bar, '-' means no note):
//   top voice  bar 1: eb4 bb3 | bar 2: eb4 ab3 | bar 3: = eb4 | bar 4: d4 = | bar 5: eb4 bb3 | bar 6: eb4 ab3 | bar 7: a3 eb4 | bar 8: c4 b3
//   mid voice  bar 1: c4 g3 | bar 2: c4 eb3 | bar 3: f3 ab3 | bar 4: = b3 | bar 5: c4 g3 | bar 6: c4 eb3 | bar 7: f3 a3 | bar 8: = g3
//   low voice  bar 1: c3 eb3 | bar 2: c3 - | bar 3: eb3 c3 | bar 4: = g3 | bar 5: c3 eb3 | bar 6: c3 - | bar 7: - c3 | bar 8: d3 =
// The chorus STRINGS are WRITTEN from the chord chart and the vocal line's main notes, NOT from the strings recording: one pad of three voices.
// Per half bar the top voice is the chord tone just below the vocal's main note, two chord tones below it (close position, smallest moves).
// No string note has the vocal note's pitch class or a pitch class a semitone from it. One exception: chorus bar 8, second half, where the low voice holds d3 and the melody reading says d4; that half bar is skipped on purpose because the reading is unsure (24% voiced). Every note starts on beat 1 or 3; a voice that keeps its pitch is tied.
// One list per voice, each over 8 bars ('/8'), a unit = half a bar.
const STRINGS_SKYFALL = {
  chorus: "[eb4 bb3 eb4 ab3@2 eb4 d4@2 eb4 bb3 eb4 ab3 a3 eb4 c4 b3]/8, [c4 g3 c4 eb3 f3 ab3@2 b3 c4 g3 c4 eb3 f3 a3@2 g3]/8, [c3 eb3 c3 ~ eb3 c3@2 g3 c3 eb3 c3 ~@2 c3 d3@2]/8"
}

// The chorus GUITAR: recorded notes only if the guitar stem supports them and they are chord tones; at most 6 note starts per bar.
const GUITAR_SKYFALL = {
  chorus: `<
    [~@5 c5 [c3,g3]@2 ~@6 g3 eb4]
    [[ab3,eb4] [ab3,eb4] ab3 eb4 [ab3,eb4] ab2 ~@10]
    [f2 [f3,eb4] f2 ~@3 [f3,c4]@2 ~ [f2,c4]@2 ~@2 eb3@2 ~]
    [d3 d3 d3 d3 ~@4 [g2,d3] [g2,d3] ~@6]
    [~ [c3,eb4] c3 [c3,g4] c3 [c4,eb4] [c3,g3,eb4] ~@9]
    [~ ab2 ab2 [ab2,eb4] eb4 ab2 ab4 ~@9]
    [f3 [f2,c3] c4@2 c3 c4 [c4,f4] ~@9]
    [[d3,a3] a3 [a4,c5] [a3,c5] c4 ~@5 [g2,d3]@2 ~@4]
  >`
}

// DRUMS: one line per bar, 16 steps each (written: one steady bar, hi-hat in straight eighths). bd = kick, sd = snare, hh = hat, ~ = nothing.
const DRUMS_SKYFALL = {
  chorus: {
    kick: `<
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
      [bd ~ ~ bd ~ ~ ~ ~ bd ~ bd ~ ~ ~ ~ ~]
    >`,
    snare: `<
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
      [~ ~ ~ ~ sd ~ ~ ~ ~ ~ ~ ~ sd ~ ~ ~]
    >`,
    hat: `<
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
      [hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~ hh ~]
    >`
  }
}

// ===== 3c. EXTRAS, written by hand: crash and tom (16 steps per bar, 8 bars like the chorus), the lift toms, the ending (2 bars) =====
// crash: an 8-bar list. cr on the first downbeat, event length 2 bars ("@2"), so the sample rings out. It plays once, with the chorus.
// tom: one pattern of 9 bars ("/9"): lt on the last step of chorus bar 8, event length a quarter note (4 steps), so it rings across the end of the chorus. It plays once, with the chorus.
// liftTomA, liftTomB: the same kind of pattern on the last two 16ths of the lift bar (steps 15 and 16 of bar 10's 16-step grid), each a quarter note long, so both ring into the chorus.
// Verse2 is 4 bars, so these two patterns are 5 bars long ("/5"), not 9 like the chorus tom. The lift bar is the last of the 4.
// ending lanes: a 2-bar list: the C minor chord (C, E flat, G) is held for 1 bar, then 1 empty bar.
const EXTRAS = {
  crash: `<
    cr@2
    ~
    ~
    ~
    ~
    ~
    ~
  >`,
  tom: "[~@127 lt@4 ~@13]/9",
  endingBass: `<c2 ~>`,
  endingStrings: `<[c3,eb3,g3,c4] ~>`,
  endingPiano: `<[c3,c4,eb4,g4] ~>`,
  liftTomA: "[~@62 lt@4 ~@14]/5",
  liftTomB: "[~@63 lt@4 ~@13]/5"
}

// ---------- 4. DYNAMICS ----------
// ===== 4a. THE END OF THE WORLD =====
// How loud each instrument is in the recording. 1 = loudest. A value is a gain applied BEFORE the compressor: .5 is 6 dB down going in, .1 is 20 dB down. After the compressor the change is smaller, because it pulls loud and soft notes closer.
// Range from loudest to softest of the values below (bars 1-10): bass 4.9 dB, piano 20.0 dB, strings 9.2 dB, guitar 13.2 dB.
// Values per bar: bass 1, piano 4, strings 1, guitar 1. The lift bar (bar 10) has one set of values per half bar: beats 1-2 on the 12-step grid, beats 3-4 on the 8-step grid.
const BASS_DYN_WORLD = {
  intro: "<.88 .91>",
  verse1: "<.61 .62 .57 .61>",
  verse2: "<.72 .89 .86 [1 1]>"
}
const PIANO_DYN_WORLD = {
  intro: "<[.96 .39 .68 .62] [.48 .11 .53 .90]>",
  verse1: "<[.46 .47 .50 .49] [.99 1 .59 .92] [.97 .65 .43 .35] [.64 .97 .46 .86]>",
  verse2: "<[.61 .42 .14 .10] [.23 .10 .10 .10] [.10 .10 .12 .10] [[.1 .18] .5]>"
}
const STRINGS_DYN_WORLD = {
  intro: "<.57 .49>",
  verse1: "<.27 .27 .27 .27>",
  verse2: "<.39 .72 .66 [.78 .78]>"
}
const GUITAR_DYN_WORLD = {
  intro: "<.59 1>",
  verse1: "<.77 .26 .33 .52>",
  verse2: "<.94 .22 .22 [1 1]>"
}
// Drums: one value per step, the strength of that hit (1 = hardest, .45 = softest, 0 = no hit). The lift bar's values are two halves: 6 steps (12-step grid), then 8 steps (16-step grid).
const DRUMS_DYN_WORLD = {
  intro: {
    kick: `<
      [.92 0 0 0 0 .67 .91 0 0 0 0 0]
      [.84 0 0 0 0 0 .94 0 0 0 0 0]
    >`,
    snare: `<
      [0 0 0 .81 0 0 0 0 0 .69 0 0]
      [0 0 0 .78 0 0 0 0 0 .59 0 0]
    >`,
    hat: "1"
  },
  verse1: {
    kick: `<
      [.86 0 0 0 0 0 .83 0 0 0 0 0]
      [.83 0 0 0 0 0 .85 0 0 0 0 0]
      [.80 0 0 0 0 .68 .85 0 0 0 0 0]
      [.93 0 0 0 0 0 .84 0 0 0 0 .84]
    >`,
    snare: `<
      [0 0 0 .73 0 0 0 0 0 .86 0 0]
      [0 0 0 .60 0 0 0 0 0 .92 0 0]
      [0 0 0 .75 0 0 0 0 0 .77 0 0]
      [0 0 0 .72 0 0 0 0 0 .81 0 0]
    >`,
    hat: `<
      ~
      ~
      ~
      [0 0 0 0 0 0 0 0 .83 0 0 0]
    >`
  },
  verse2: {
    kick: `<
      [1 0 0 0 0 .76 .79 0 0 0 0 0]
      [.91 0 0 0 0 .76 .88 0 0 0 0 0]
      [.93 0 0 0 0 .80 .90 0 0 0 0 0]
      [[.93 0 0 .73 0 1] [.7 0 0 0 0 0 0 0]]
    >`,
    snare: `<
      [0 0 0 .73 0 0 0 0 0 .66 0 0]
      [0 0 0 .74 0 0 0 0 0 .73 0 0]
      [0 0 0 .64 0 0 0 0 0 .72 0 0]
      [[.82 0 0 .98 0 .86] [.5 0 .6 0 .75 .85 0 0]]
    >`,
    hat: `<
      ~
      ~
      ~
      [[0 0 0 .97 0 .67] 0]
    >`
  }
}

// ===== 4b. SKYFALL chorus =====
// How loud each note is (bass and guitar: from the recording; piano and strings: written). 1 = loudest. A value is a gain applied BEFORE the compressor: .5 is 6 dB down going in, .1 is 20 dB down. After the compressor the change is smaller, because it pulls loud and soft notes closer.
// Range from loudest to softest of the values below (the chorus): bass 2.7 dB, piano 2.2 dB (written), strings 0.9 dB (written), guitar 11.1 dB.
// Values per bar: bass 1, piano 4, strings 16, guitar 1.
const BASS_DYN_SKYFALL = {
  chorus: "<.85 .93 .82 .73 .93 1 .82 .77>"
}
const PIANO_DYN_SKYFALL = {
  chorus: "<[.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32] [.41 .32 .41 .32]>"
}
const STRINGS_DYN_SKYFALL = {
  chorus: "<[.81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81] [.81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81] [.81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81] [.81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81 .81] [.83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83 .83] [.85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85 .85] [.87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87 .87] [.9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9 .9]>"
}
const GUITAR_DYN_SKYFALL = {
  chorus: "<.28 .56 .74 .98 .97 .84 .91 1>"
}
// Drums: one value per step, the strength of that hit (1 = hardest, .45 = softest, 0 = no hit).
const DRUMS_DYN_SKYFALL = {
  chorus: {
    kick: `<
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
      [.84 0 0 .84 0 0 0 0 .84 0 .84 0 0 0 0 0]
    >`,
    snare: `<
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
      [0 0 0 0 .74 0 0 0 0 0 0 0 .74 0 0 0]
    >`,
    hat: `<
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
      [1 0 .93 0 1 0 .93 0 1 0 .93 0 1 0 .93 0]
    >`
  }
}

// ===== 4c. EXTRAS: the strength of each hit, laid out like the notes in 3c (the ending: one value per bar) =====
const EXTRAS_DYN = {
  crash: `<
    .9@2
    ~
    ~
    ~
    ~
    ~
    ~
  >`,
  tom: "[0@127 .83@4 0@13]/9",
  endingBass: ".9",
  endingStrings: ".9",
  endingPiano: ".9",
  liftTomA: "[0@62 .85@4 0@14]/5",
  liftTomB: "[0@63 .9@4 0@13]/5"
}

// ---------- 5. MIX ----------
// One block per instrument, one line per mixing idea. Try values here by ear.
//   volume      : gain AFTER the compressor (postgain), so it sets the final level. 1 = unchanged. Values above 1 are allowed. Dynamics and eq come before the compressor.
//   envelope    : how a note starts (attack) and ends (release), in seconds
//   eq          : keep the sound between lowCut and highCut, in Hz
//   compression : "threshold:ratio:knee:attack:release", or null for none
//   reverb      : how much of the instrument goes to the hall, 0 to 1
// drums has one value per piece (kick, snare, hat) for sound, volume, envelope and eq. A null cut means no cut.
// For a drum sample, release sets how long the hit may ring after its step ends. The sample is cut there.
// This file has one table for the whole mashup: MIX.world (The End of the World), MIX.skyfall (the chorus) and MIX.extras (hand-written).
// Every instrument has the full chain: dynamics (group 4), envelope, eq, compression, reverb and volume.
// Every volume includes the same trim, so the whole file peaks under 0.85.
const MIX = {
  // ===== world: The End of the World =====
  world: {
    bass: {
      sound: "gm_acoustic_bass",
      volume: .5321,
      envelope: { attack: .01, release: .25 },
      eq: { lowCut: 30, highCut: 1200 },
      compression: "-19.7:3:6:.01:.12",
      reverb: .08
    },
    piano: {
      sound: "piano",
      volume: .4523,
      envelope: { attack: .005, release: .45 },
      eq: { lowCut: 90, highCut: 6500 },
      compression: "-24.8:3:6:.01:.12",
      reverb: .3
    },
    strings: {
      sound: "gm_string_ensemble_1",
      volume: .1083,
      envelope: { attack: .25, release: .9 },
      eq: { lowCut: 180, highCut: 5000 },
      compression: "-26.2:3:6:.03:.25",
      reverb: .55
    },
    guitar: {
      sound: "gm_electric_guitar_clean",
      volume: .07409,
      envelope: { attack: .01, release: .5 },
      eq: { lowCut: 120, highCut: 3500 },
      compression: "-24.7:3:6:.01:.12",
      reverb: .35
    },
    drums: {
      sound: { kick: "bd", snare: "sd", hat: "hh" },
      volume: { kick: .2097, snare: .1274, hat: .09194 },
      envelope: { kick: { attack: .001, release: .2 }, snare: { attack: .001, release: .25 }, hat: { attack: .001, release: .08 } },
      eq: { kick: { lowCut: 30, highCut: 5000 }, snare: { lowCut: 100, highCut: 8000 }, hat: { lowCut: 800, highCut: 10000 } },
      compression: { kick: "-4.7:3:6:.005:.12", snare: "-5.7:3:6:.005:.12", hat: "-15.8:3:6:.005:.12" },
      reverb: .2
    }
  },
  // ===== skyfall: the chorus. It follows the WORLD band: every sound, envelope, EQ, compression and reverb is the WORLD entry
  // of the same instrument. Only the volumes differ. =====
  skyfall: {
    bass: {
      sound: "gm_acoustic_bass",
      volume: .6988,
      envelope: { attack: .01, release: .25 },
      eq: { lowCut: 30, highCut: 1200 },
      compression: "-19.7:3:6:.01:.12",
      reverb: .08
    },
    piano: {
      sound: "piano",
      volume: .4998,
      envelope: { attack: .005, release: .45 },
      eq: { lowCut: 90, highCut: 6500 },
      compression: "-24.8:3:6:.01:.12",
      reverb: .3
    },
    strings: {
      sound: "gm_string_ensemble_1",
      volume: .2151,
      envelope: { attack: .25, release: .9 },
      eq: { lowCut: 180, highCut: 5000 },
      compression: "-26.2:3:6:.03:.25",
      reverb: .55
    },
    guitar: {
      sound: "gm_electric_guitar_clean",
      volume: .08188,
      envelope: { attack: .01, release: .5 },
      eq: { lowCut: 120, highCut: 3500 },
      compression: "-24.7:3:6:.01:.12",
      reverb: .35
    },
    drums: {
      sound: { kick: "bd", snare: "sd", hat: "hh" },
      volume: { kick: .3673, snare: .1989, hat: .08111 },
      envelope: { kick: { attack: .001, release: .2 }, snare: { attack: .001, release: .25 }, hat: { attack: .001, release: .08 } },
      eq: { kick: { lowCut: 30, highCut: 5000 }, snare: { lowCut: 100, highCut: 8000 }, hat: { lowCut: 800, highCut: 10000 } },
      compression: { kick: "-4.7:3:6:.005:.12", snare: "-5.7:3:6:.005:.12", hat: "-15.8:3:6:.005:.12" },
      reverb: .2
    }
  },
  // ===== extras: written by hand, each with its own full chain. =====
  extras: {
    crash: {
      sound: "cr",
      volume: .5352,
      envelope: { attack: .001, release: 1.5 },
      eq: { lowCut: 300, highCut: 12000 },
      compression: "-34.4:3:6:.005:.12",
      reverb: .35
    },
    tom: {
      sound: "lt",
      volume: .3389,
      envelope: { attack: .001, release: .4 },
      eq: { lowCut: 60, highCut: 6000 },
      compression: "-17.7:3:6:.005:.12",
      reverb: .25
    },
    endingBass: {
      sound: "gm_acoustic_bass",
      volume: .4116,
      envelope: { attack: .01, release: 1.5 },
      eq: { lowCut: 30, highCut: 1200 },
      compression: "-21.8:3:6:.01:.12",
      reverb: .08
    },
    endingStrings: {
      sound: "gm_string_ensemble_1",
      volume: .1506,
      envelope: { attack: .25, release: 2.5 },
      eq: { lowCut: 180, highCut: 5000 },
      compression: "-17.8:3:6:.03:.25",
      reverb: .6
    },
    endingPiano: {
      sound: "piano",
      volume: .3499,
      envelope: { attack: .005, release: 1.5 },
      eq: { lowCut: 90, highCut: 6500 },
      compression: "-24:3:6:.01:.12",
      reverb: .3
    }
  }
}
// The one hall all instruments share. tail = how long the reverb rings (roomsize, seconds), fade = how fast it builds (roomfade, seconds),
// tone and dark = the reverb's brightness at the start and at the end of the tail, in Hz.
const HALL = { tail: 4, fade: .1, tone: 8000, dark: 2500 }
// Subtle on purpose:
//   MIX.world.bass.reverb: bass stays almost dry on purpose
//   MIX.skyfall.bass.reverb: bass stays almost dry on purpose
//   MIX.extras.endingBass.reverb: bass stays almost dry on purpose
//   MIX.world.drums.eq.kick: gentle clean-up only; the kick sample needs little EQ
//   MIX.skyfall.drums.eq.kick: gentle clean-up only; the kick sample needs little EQ
//   MIX.world.drums.envelope.kick: one-shot drum sample: it ends before the envelope would cut it
//   MIX.world.drums.envelope.snare: one-shot drum sample: it ends before the envelope would cut it
//   MIX.world.drums.envelope.hat: one-shot drum sample: it ends before the envelope would cut it
//   MIX.skyfall.drums.envelope.kick: one-shot drum sample: it ends before the envelope would cut it
//   MIX.skyfall.drums.envelope.snare: one-shot drum sample: it ends before the envelope would cut it
//   MIX.skyfall.drums.envelope.hat: one-shot drum sample: it ends before the envelope would cut it
//   MIX.extras.crash.envelope: one-shot drum sample: it ends before the envelope would cut it
//   MIX.extras.tom.envelope: one-shot drum sample: it ends before the envelope would cut it
//   MIX.extras.endingBass.eq: single low C: almost no energy outside the cuts

// ---------- 6. EFFECT ALIASES ----------
// Plain names for Strudel's effect calls. Each one takes a part and returns it changed.
const dynamics    = (part, values) => part.velocity(values)
const envelope    = (part, e) => part.attack(e.attack).release(e.release)
const eq          = (part, q) => part.hpf(q.lowCut).lpf(q.highCut)
const compression = (part, c) => c ? part.compressor(c) : part
const reverb      = (part, amount) => part.room(amount)
// volume sits after the compressor, so it sets the final level and the compressor cannot undo it.
const volume      = (part, level) => part.postgain(level)
const hall        = song => song.roomsize(HALL.tail).roomfade(HALL.fade).roomlp(HALL.tone).roomdim(HALL.dark)
// For drums, a cut can be null (no cut on that side).
const eqDrum      = (part, q) => {
  if (!q) return part
  if (q.lowCut) part = part.hpf(q.lowCut)
  if (q.highCut) part = part.lpf(q.highCut)
  return part
}

// ---------- 7. INSTRUMENTS AND SECTIONS ----------
// ===== 7a. THE END OF THE WORLD: playWorld, playDrumsWorld and sectionWorld use MIX.world =====
// Lookup tables, so one name finds an instrument's notes and dynamics.
const NOTES_WORLD    = { bass: BASS_WORLD, piano: PIANO_WORLD, strings: STRINGS_WORLD, guitar: GUITAR_WORLD }
const DYNAMICS_WORLD = { bass: BASS_DYN_WORLD, piano: PIANO_DYN_WORLD, strings: STRINGS_DYN_WORLD, guitar: GUITAR_DYN_WORLD }

// playWorld('piano', 'verse2') = that instrument in that section, sent through its whole mix chain.
const playWorld = (name, part) => {
  const mix = MIX.world[name]
  let p = note(NOTES_WORLD[name][part]).s(mix.sound)
  p = dynamics(p, DYNAMICS_WORLD[name][part])
  p = envelope(p, mix.envelope)
  p = eq(p, mix.eq)
  p = compression(p, mix.compression)
  p = reverb(p, mix.reverb)
  return volume(p, mix.volume)
}

// playDrumsWorld('verse1') = the kick, snare and hat of that section. Each piece goes through its own mix chain.
// The bar lines mark when each piece hits. The sound named in MIX picks which sample plays.
const playDrumsWorld = part => {
  const mix = MIX.world.drums
  const piece = name => {
    let p = s(DRUMS_WORLD[part][name]).s(mix.sound[name])
    p = dynamics(p, DRUMS_DYN_WORLD[part][name])
    p = envelope(p, mix.envelope[name])
    p = eqDrum(p, mix.eq[name])
    p = compression(p, mix.compression[name])
    p = reverb(p, mix.reverb)
    return volume(p, mix.volume[name])
  }
  return stack(piece('kick'), piece('snare'), piece('hat'))
}

// A section = all the instruments playing the same part of the song.
const sectionWorld = part => stack(
  playWorld('bass', part),
  playWorld('piano', part),
  playWorld('strings', part),
  playWorld('guitar', part),
  playDrumsWorld(part)
)

// ===== 7b. SKYFALL chorus: the same functions, for MIX.skyfall (the WORLD band, see group 5) =====
// Lookup tables, so one name finds an instrument's notes and dynamics.
const NOTES_SKYFALL    = { bass: BASS_SKYFALL, piano: PIANO_SKYFALL, strings: STRINGS_SKYFALL, guitar: GUITAR_SKYFALL }
const DYNAMICS_SKYFALL = { bass: BASS_DYN_SKYFALL, piano: PIANO_DYN_SKYFALL, strings: STRINGS_DYN_SKYFALL, guitar: GUITAR_DYN_SKYFALL }

// playSkyfall('piano', 'chorus') = that instrument in that section, sent through its whole mix chain.
const playSkyfall = (name, part) => {
  const mix = MIX.skyfall[name]
  let p = note(NOTES_SKYFALL[name][part]).s(mix.sound)
  p = dynamics(p, DYNAMICS_SKYFALL[name][part])
  p = envelope(p, mix.envelope)
  p = eq(p, mix.eq)
  p = compression(p, mix.compression)
  p = reverb(p, mix.reverb)
  return volume(p, mix.volume)
}

// playDrumsSkyfall('chorus') = the kick, snare and hat of that section. Each piece goes through its own mix chain.
// The bar lines mark when each piece hits. The sound named in MIX picks which sample plays.
const playDrumsSkyfall = part => {
  const mix = MIX.skyfall.drums
  const piece = name => {
    let p = s(DRUMS_SKYFALL[part][name]).s(mix.sound[name])
    p = dynamics(p, DRUMS_DYN_SKYFALL[part][name])
    p = envelope(p, mix.envelope[name])
    p = eqDrum(p, mix.eq[name])
    p = compression(p, mix.compression[name])
    p = reverb(p, mix.reverb)
    return volume(p, mix.volume[name])
  }
  return stack(piece('kick'), piece('snare'), piece('hat'))
}

// A section = all the instruments playing the same part of the song.
const sectionSkyfall = part => stack(
  playSkyfall('bass', part),
  playSkyfall('piano', part),
  playSkyfall('strings', part),
  playSkyfall('guitar', part),
  playDrumsSkyfall(part)
)

// ===== 7c. EXTRAS =====
// chain(pattern, mix, strength) = a part sent through its whole mix chain, in the same order as play above.
const chain = (part, mix, strength) => {
  let p = dynamics(part.s(mix.sound), strength)
  p = envelope(p, mix.envelope)
  p = eq(p, mix.eq)
  p = compression(p, mix.compression)
  p = reverb(p, mix.reverb)
  return volume(p, mix.volume)
}
const crashHit = chain(s(EXTRAS.crash), MIX.extras.crash, EXTRAS_DYN.crash)
const tomHit = chain(s(EXTRAS.tom), MIX.extras.tom, EXTRAS_DYN.tom)
// The lift fill's two low toms (same sound and chain as the chorus tom, same natural length), on top of verse2. They sound in its last bar, the lift bar.
const liftTomAHit = chain(s(EXTRAS.liftTomA), MIX.extras.tom, EXTRAS_DYN.liftTomA)
const liftTomBHit = chain(s(EXTRAS.liftTomB), MIX.extras.tom, EXTRAS_DYN.liftTomB)
const verse2Lift = stack(sectionWorld('verse2'), liftTomAHit, liftTomBHit)
// The Skyfall chorus with its crash and tom on top. 8 bars.
const chorus = stack(sectionSkyfall('chorus'), crashHit, tomHit)
// The ending: a low C in the bass, a C minor chord in the strings and in the piano, held for 1 bar, then 1 empty bar.
const ending = stack(
  chain(note(EXTRAS.endingBass), MIX.extras.endingBass, EXTRAS_DYN.endingBass),
  chain(note(EXTRAS.endingStrings), MIX.extras.endingStrings, EXTRAS_DYN.endingStrings),
  chain(note(EXTRAS.endingPiano), MIX.extras.endingPiano, EXTRAS_DYN.endingPiano)
)

// ---------- 8. PLAY ----------
// This plays the list from group 2: each part name finds its pattern here.
// hall(...) puts the whole song in the shared reverb from group 5 (one hall for the whole file).
const PARTS = { intro: sectionWorld('intro'), verse1: sectionWorld('verse1'), verse2: verse2Lift, chorus, ending }
// A wrong part name in the list stops the song here with a clear message.
SONG.forEach(([bars, part]) => { if (!Object.keys(PARTS).includes(part)) throw new Error((typeof part === 'string' ? 'SONG has no part named ' + part + '.' : 'SONG has a part name in double quotes or backticks.') + ' The parts are ' + Object.keys(PARTS).join(', ') + '. Write each name in single quotes.') })
hall(arrange(...SONG.map(([bars, part]) => [bars, PARTS[part]])))
