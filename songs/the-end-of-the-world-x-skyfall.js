// @title The End of the World x Skyfall
// @by Linda Vivah
// @original Sienna Spiro's version & Adele
// @key B → Cm
// @bpm 68.669
// @added 2026-12-25
// @details Mashup

// The End of the World: written by Arthur Kent + Sylvia Dee, first sung by Skeeter Davis
// Skyfall: written by Adele + Paul Epworth

setcpm(68.669 / 4)

// lilac = the end of the world, gold = skyfall
function watch(song) {
  return song
    ._pianoroll({ width: 900, height: 300 })
}

let lilac = '#c9b6ff'
let gold = '#e6bd72'
let light = lilac

// light up each note as it plays
let glow = (x) => x.color(light)
  .markcss('color:#17131f; background:' + light)
let drums = (x) => glow(s(x))
let piano = (x) => glow(note(x).s('piano'))
let bass = (x) =>
  glow(note(x).s('gm_acoustic_bass'))
let guitar = (x) =>
  glow(note(x).s('gm_electric_guitar_clean'))
let strings = (x) =>
  glow(note(x).s('gm_string_ensemble_1'))

// the end of the world, B major

// intro: B F#/A# G#m F#
let intro = stack(
  drums(`<
    [bd ~ ~ sd ~ bd bd ~ ~ sd ~ ~]
    [bd ~ ~ sd ~ ~ bd ~ ~ sd ~ ~]>`),
  bass(`<
    [b1@5 b1 a#1@2 a#1 a#1 a#1@2]
    [g#1@6 f#1@6]>`),
  guitar(`<
    [[b2,d#3] b2@2 [b2,d#4] [d#4,f#4,b4]@2
     a#2 a#2 a#2 [a#2,c#4] a#3 d#3]
    [[g#2,b3] d#3@2 [g#2,b4]@2 [g#2,d#4]
     f#2 f#2 f#2 f#3 f#3 [f#3,e4]]>`),
  strings(`<
    [~ b2@2 b3@3 a#2 c#4
     [c#5,a#5]@2 [a#4,d#5]@2]
    [~ [g#3,b4] g#2 g#4@4 [f#3,c#4] f#4@4]>`),
  piano(`<
    [[b2,d#3] [b2,d#3,f#3] b2 d#3
     b4 f#4 [a#2,c#4] [a#2,f#4]@2
     [f#4,a#4] f#4 [c#4,f#4,a#4]]
    [[g#2,b3,d#4] g#3 [g#2,d#4,b4] [d#3,b4]
     ~ g#4 [f#2,a#3]@3 [f#2,a#4]@2 f#3]>`)
    ._pianoroll({ width: 900, height: 190 })
)

// verse, the sun line: B F#
let verse1 = stack(
  drums(`<
    [bd ~ ~ sd ~ ~ bd ~ ~ sd ~ ~]
    [bd ~ ~ sd ~ ~ bd ~ ~ sd ~ ~]>`),
  bass(`<
    [b1@3 b1@5 b1@3 ~]
    [f#1@11 ~]>`),
  guitar(`<
    [[b3,d#4] [b2,f#3,d#4]@3
     d#4@3 ~ [b2,d#4]@2 ~ ~]
    [[c#3,f#3] a#3 f#3 [a#3,f#4]
     [c#4,f#4]@2 ~ c#4 ~ ~ [a#3,c#4] ~]>`),
  strings(`<
    ~
    [~ ~ f#4 a#3@3 ~ ~ ~ ~ c#4@2]>`),
  piano(`<
    [d#3@2 [b2,f#3] [b2,f#3]
     [b2,d#4,f#4] [b2,d#4] [b3,f#4]
     [b1,d#4] [b2,f#4] b3 ~ d#4]
    [[c#3,f#3,a#3] f#2 f#3 [a#3,f#4]
     f#4 c#3 [f#3,a#3] [c#4,f#4]
     [a#3,f#4] [c#3,f#4,a#4] f#4 f#4]>`)
    ._pianoroll({ width: 900, height: 190 })
)

// the sea line: G#m D#m
let verse2 = stack(
  drums(`<
    [bd ~ ~ sd ~ bd bd ~ ~ sd ~ ~]
    [bd ~ ~ sd ~ ~ bd ~ hh sd ~ bd]>`),
  bass(`<
    [g#1@11 ~]
    [d#2@11 ~]>`),
  guitar(`<
    [[g#3,b3,d#4] [g#3,b3,d#4]@2
     b3@2 d#4 b3@3 ~ g#3 ~]
    [[f#3,a#3] d#3@2 f#4
     [d#4,f#4] d#4 ~ ~ ~ ~ ~ ~]>`)
    ._pianoroll({ width: 900, height: 190 }),
  strings(`<
    [~ g#4 b3 b4@2 ~ ~ ~ ~ ~ b4@2]
    [~ ~ ~ a#4 a#3@2 ~ [f#4,d#5]@3 d#4 a#4]>`),
  piano(`<
    [[g#2,d#3] [d#3,g#3]@2 [g#3,b3,d#4]@2
     [g#3,d#4] b3 [g#3,d#4] d#4 ~ d#4 d#4]
    [[d#3,a#3,f#4] [d#3,f#4] f#4
     [d#3,a#4] [a#3,f#4]@2 [f#3,a#3]
     d#4 ~ a#4 [f#3,a#3] ~]>`)
)

// title line: E C#m D#m G#7
let verse3 = stack(
  drums(`<
    [bd ~ ~ sd ~ bd bd ~ ~ sd ~ ~]
    [bd ~ ~ sd ~ bd bd ~ ~ sd ~ ~]>`),
  bass(`<
    [~ e2@3 e2 d#2 c#2 c#2@4 ~]
    [d#2 d#2 ~ ~ ~ ~ g#1@6]>`),
  guitar(`<
    [[e2,g#3,b3] [e2,b3] e3 [b2,e3,g#3]@2
     [e3,b3] [g#3,c#4] [g#3,e4] c#4@2 ~ e4]
    [[d#3,a#3] [d#3,f#4] f#4@2 [d#3,f#4,a#4]
     [d#4,d5] [g#2,c4]@3 f#4 f#4 ~]>`),
  strings(`<
    [~ [e2,g#4]@2 c#5@3 c#2 c#3@2 g#4@2 ~]
    [~ [d#2,f#4]@2 a#4@3 [g#2,d#4]@2 c4@4]>`)
    ._pianoroll({ width: 900, height: 190 }),
  piano(`<
    [[e2,g#3] e2 g#4 b2 e4
     ~ c#2 c#2 e4 e4 ~ ~]
    [[d#2,f#4] f#4 f#4@3
     [d#2,f#4] g#2@4 [g#2,c4]@2]>`)
)

// goodbye line: C#m F# B G
// that G takes us to C minor, key change!
let lift = stack(
  drums(`<
    [bd ~ ~ sd ~ bd bd ~ ~ sd ~ ~]
    [[[bd,sd] ~ ~ [bd,sd,hh] ~ [bd,sd,hh]]
     [[bd,sd] ~ sd ~ sd sd ~ ~]]>`),
  bass(`<
    [c#2 c#2@4 ~ f#1@6]
    [[b1@5 ~] g1]>`),
  guitar(`<
    [[g#3,e4] e4@2 e4@2 e4 [c#4,f#4]
     e4 [b3,e4] [c#4,f#4] ~ ~]
    [[b2 [b3,d#4]@2 ~@3] [g2,d3]]>`),
  strings(`<
    [~ [g#3,c#4] c#3@4 [f#2,a#4] f#4 f#3@4]
    [[b2 [d#4,b4]@4 ~] [g4,b4]]>`)
    ._pianoroll({ width: 900, height: 190 }),
  piano(`<
    [c#2 [c#2,e4] c#3 ~ ~ ~ [f#2,a#3,c#4]@2
     [a#3,f#4] [f#4,a#4,c#5] ~ ~]
    [[~@3 d#5 ~@2] g2]>`)
)

// skyfall, C minor, 16 steps a bar now
light = gold

// title line: Cm Cm/Bb Ab Ab/G
let sky1 = stack(
  drums(`
    [bd ~ ~ bd sd ~ ~ ~
     bd ~ bd ~ sd ~ ~ ~]`),
  drums("[hh ~ hh ~ hh ~ hh ~]*2"),
  bass(`<
    [c2 c2@5 c2 c2 bb1 c2@2
     ~ bb1 bb1 bb1 bb1]
    [ab1 ab1@6 ~ g1@5 g1 g1 ~]>`),
  guitar(`<
    [~@5 c5 [c3,g3]@2 ~@6 g3 eb4]
    [[ab3,eb4] [ab3,eb4] ab3
     eb4 [ab3,eb4] ab2 ~@10]>`),
  piano(`<
    [[c3,c4,eb4,g4]@2 eb4@2 g4@2 c4@2
     [bb2,c4,eb4,g4]@2 eb4@2 g4@2 c4@2]
    [[ab2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2
     [g2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2]>`)
    ._pianoroll({ width: 900, height: 190 })
)

// stand tall: Fm7 Fm/Eb Dm7b5 G7
let sky2 = stack(
  drums(`
    [bd ~ ~ bd sd ~ ~ ~
     bd ~ bd ~ sd ~ ~ ~]`),
  drums("[hh ~ hh ~ hh ~ hh ~]*2"),
  bass(`<
    [f2@8 eb2@8]
    [d2 d2 d2 ~@2 ab1 d2 ~ g1 g1@4 ~@3]>`),
  guitar(`<
    [f2 [f3,eb4] f2 ~@3 [f3,c4]@2
     ~ [f2,c4]@2 ~@2 eb3@2 ~]
    [d3 d3 d3 d3 ~@4 [g2,d3] [g2,d3] ~@6]>`),
  piano(`<
    [[f2,c4,eb4,f4,ab4]@2 eb4@2 f4@2 ab4@2
     [eb2,c4,f4,ab4]@2 f4@2 ab4@2 c4@2]
    [[d2,c4,d4,f4,ab4]@2 d4@2 f4@2 ab4@2
     [g2,b3,d4,f4,g4]@2 d4@2 f4@2 g4@2]>`)
    ._pianoroll({ width: 900, height: 190 })
)

// title line again, busier guitar
let sky3 = stack(
  drums(`
    [bd ~ ~ bd sd ~ ~ ~
     bd ~ bd ~ sd ~ ~ ~]`),
  drums("[hh ~ hh ~ hh ~ hh ~]*2"),
  bass(`<
    [c2 c2 c2@2 c2@2 ~@2
     bb1@2 c2 ~@2 bb1 bb1 ~]
    [ab1 ab1@6 ~ g1@5 g1 g1 ~]>`)
    ._pianoroll({ width: 900, height: 190 }),
  guitar(`<
    [~ [c3,eb4] c3 [c3,g4] c3
     [c4,eb4] [c3,g3,eb4] ~@9]
    [~ ab2 ab2 [ab2,eb4] eb4 ab2 ab4 ~@9]>`),
  piano(`<
    [[c3,c4,eb4,g4]@2 eb4@2 g4@2 c4@2
     [bb2,c4,eb4,g4]@2 eb4@2 g4@2 c4@2]
    [[ab2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2
     [g2,c4,eb4,ab4]@2 eb4@2 ab4@2 c4@2]>`)
)

// stand tall again, F major this time
let sky4 = stack(
  drums(`
    [bd ~ ~ bd sd ~ ~ ~
     bd ~ bd ~ sd ~ ~ ~]`),
  drums("[hh ~ hh ~ hh ~ hh ~]*2"),
  bass(`<
    [f2@8 eb2@4 eb2 eb2@2 ~]
    [d2 d2 d2 d2 d2 d2 ~@2 g1@5 g1@2 ~]>`),
  guitar(`<
    [f3 [f2,c3] c4@2 c3 c4 [c4,f4] ~@9]
    [[d3,a3] a3 [a4,c5] [a3,c5]
     c4 ~@5 [g2,d3]@2 ~@4]>`),
  piano(`<
    [[f2,c4,f4,a4]@2 f4@2 a4@2 c4@2
     [eb2,c4,eb4,f4,a4]@2 eb4@2 f4@2 a4@2]
    [[d2,c4,eb4,f#4,a4]@2 eb4@2 f#4@2 a4@2
     [g2,b3,d4,f4,g4]@2 d4@2 f4@2 g4@2]>`)
    ._pianoroll({ width: 900, height: 190 })
)

// last chord
let ending = stack(
  piano("<[c3,c4,eb4,g4] ~>"),
  bass("<c2 ~>"),
  strings("<[c3,eb3,g3,c4] ~>"),
)

// strings, all through skyfall
let skyStrings = stack(
  strings(`[
    eb4 bb3 eb4 ab3@2 eb4 d4@2
    eb4 bb3 eb4 ab3 a3 eb4 c4 b3
  ]/8`),
  strings(`[
    c4 g3 c4 eb3 f3 ab3@2 b3
    c4 g3 c4 eb3 f3 a3@2 g3
  ]/8`),
  strings(`[
    c3 eb3 c3 ~ eb3 c3@2 g3
    c3 eb3 c3 ~ ~ c3 d3@2
  ]/8`),
)

// put it together: [bars, section]
let song = arrange(
  [2, intro],
  [2, verse1], [2, verse2],
  [2, verse3], [2, lift],
  [8, stack(
    arrange([2, sky1], [2, sky2], [2, sky3], [2, sky4]),
    skyStrings,
  )],
)

// the mix: volume per bar, then the sound
let only = (sound, x = song) =>
  x.filterValues((v) => v.s === sound)

let mix = stack(
  only('piano')
    .velocity(`<
      [.96 .39 .68 .62] [.48 .11 .53 .90]
      [.46 .47 .50 .49] [.99 1 .59 .92]
      [.97 .65 .43 .35] [.64 .97 .46 .86]
      [.61 .42 .14 .10] [.23 .10 .10 .10]
      [.10 .10 .12 .10] [[.1 .18] .5] [.41 .32 .41 .32]
      [.41 .32 .41 .32] [.41 .32 .41 .32]
      [.41 .32 .41 .32] [.41 .32 .41 .32]
      [.41 .32 .41 .32] [.41 .32 .41 .32]
      [.41 .32 .41 .32]
    >`)
    .attack(.005).release(.45)
    .hpf(90).lpf(6500)
    .compressor("-24.8:3:6:.01:.12")
    .room(.3)
    .postgain("<.452@10 .5@8>"),
  only('gm_acoustic_bass')
    .velocity(`<
      .88 .91 .61 .62 .57 .61 .72 .89 .86 [1 1] .85 .93
      .82 .73 .93 1 .82 .77
    >`)
    .attack(.01).release(.25)
    .hpf(30).lpf(1200)
    .compressor("-19.7:3:6:.01:.12")
    .room(.08)
    .postgain("<.532@10 .699@8>"),
  only('gm_electric_guitar_clean')
    .velocity(`<
      .59 1 .77 .26 .33 .52 .94 .22 .22 [1 1] .28 .56
      .74 .98 .97 .84 .91 1
    >`)
    .attack(.01).release(.5)
    .hpf(120).lpf(3500)
    .compressor("-24.7:3:6:.01:.12")
    .room(.35)
    .postgain("<.074@10 .082@8>"),
  only('gm_string_ensemble_1')
    .velocity(`<
      .57 .49 .27 .27 .27 .27 .39 .72 .66 [.78 .78] .81
      .81 .81 .81 .83 .85 .87 .9
    >`)
    .attack(.25).release(.9)
    .hpf(180).lpf(5000)
    .compressor("-26.2:3:6:.03:.25")
    .room(.55)
    .postgain("<.108@10 .215@8>"),
  only('bd')
    .velocity(`<
      [.92 0 0 0 0 .67 .91 0 0 0 0 0]
      [.84 0 0 0 0 0 .94 0 0 0 0 0]
      [.86 0 0 0 0 0 .83 0 0 0 0 0]
      [.83 0 0 0 0 0 .85 0 0 0 0 0]
      [.80 0 0 0 0 .68 .85 0 0 0 0 0]
      [.93 0 0 0 0 0 .84 0 0 0 0 .84]
      [1 0 0 0 0 .76 .79 0 0 0 0 0]
      [.91 0 0 0 0 .76 .88 0 0 0 0 0]
      [.93 0 0 0 0 .80 .90 0 0 0 0 0]
      [[.93 0 0 .73 0 1] [.7 0 0 0 0 0 0 0]] .84 .84 .84
      .84 .84 .84 .84 .84
    >`)
    .attack(.001).release(.2)
    .hpf(30).lpf(5000)
    .compressor("-4.7:3:6:.005:.12")
    .room(.2)
    .postgain("<.21@10 .367@8>"),
  only('sd')
    .velocity(`<
      [0 0 0 .81 0 0 0 0 0 .69 0 0]
      [0 0 0 .78 0 0 0 0 0 .59 0 0]
      [0 0 0 .73 0 0 0 0 0 .86 0 0]
      [0 0 0 .60 0 0 0 0 0 .92 0 0]
      [0 0 0 .75 0 0 0 0 0 .77 0 0]
      [0 0 0 .72 0 0 0 0 0 .81 0 0]
      [0 0 0 .73 0 0 0 0 0 .66 0 0]
      [0 0 0 .74 0 0 0 0 0 .73 0 0]
      [0 0 0 .64 0 0 0 0 0 .72 0 0]
      [[.82 0 0 .98 0 .86] [.5 0 .6 0 .75 .85 0 0]] .74
      .74 .74 .74 .74 .74 .74 .74
    >`)
    .attack(.001).release(.25)
    .hpf(100).lpf(8000)
    .compressor("-5.7:3:6:.005:.12")
    .room(.2)
    .postgain("<.127@10 .199@8>"),
  only('hh')
    .velocity(`<
      1 1 ~ ~ ~ [0 0 0 0 0 0 0 0 .83 0 0 0] ~ ~ ~
      [[0 0 0 .97 0 .67] 0] [1 .93]*4 [1 .93]*4
      [1 .93]*4 [1 .93]*4 [1 .93]*4 [1 .93]*4 [1 .93]*4
      [1 .93]*4
    >`)
    .attack(.001).release(.08)
    .hpf(800).lpf(10000)
    .compressor("-15.8:3:6:.005:.12")
    .room(.2)
    .postgain("<.092@10 .081@8>"),
)

let tom = (x) => s(x)
  .attack(.001).release(.4)
  .hpf(60).lpf(6000)
  .compressor("-17.7:3:6:.005:.12")
  .room(.25).postgain(.339)

let crash = s("<cr@2 ~ ~ ~ ~ ~ ~>").velocity(.9)
  .attack(.001).release(1.5)
  .hpf(300).lpf(12000)
  .compressor("-34.4:3:6:.005:.12")
  .room(.35).postgain(.535)

// tom fills + chorus crash
let extras = arrange(
  [6, silence],
  [4, stack(
    tom("[~@62 lt@4 ~@14]/5").velocity(.85),
    tom("[~@63 lt@4 ~@13]/5").velocity(.9),
  )],
  [8, stack(
    crash,
    tom("[~@127 lt@4 ~@13]/9").velocity(.83),
  )],
)

let endMix = stack(
  only('piano', ending).velocity(.9)
    .attack(.005).release(1.5)
    .hpf(90).lpf(6500)
    .compressor("-24:3:6:.01:.12")
    .room(.3).postgain(.35),
  only('gm_acoustic_bass', ending).velocity(.9)
    .attack(.01).release(1.5)
    .hpf(30).lpf(1200)
    .compressor("-21.8:3:6:.01:.12")
    .room(.08).postgain(.412),
  only('gm_string_ensemble_1', ending).velocity(.9)
    .attack(.25).release(2.5)
    .hpf(180).lpf(5000)
    .compressor("-17.8:3:6:.03:.25")
    .room(.6).postgain(.151),
)

// swap stack(mix, extras) for only('piano')
// to hear just the piano
watch(arrange([18, stack(mix, extras)], [2, endMix]))
  .roomsize(4).roomfade(.1)
  .roomlp(8000).roomdim(2500)
