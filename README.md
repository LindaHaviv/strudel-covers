<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <img src="assets/hero-light.svg" width="100%" alt="Strudel Covers by Linda Vivah. Instrumental song covers and mashups, coded in Strudel.">
  </picture>
</p>

<p align="center">
  <a href="https://lindavivah.com">lindavivah.com</a> · <a href="https://www.instagram.com/lindavivah/">Instagram</a> · <a href="https://www.youtube.com/@lindavivah">YouTube</a> · <a href="https://www.tiktok.com/@lindavivah">TikTok</a>
</p>

Instrumental song covers and mashups, coded in [Strudel](https://strudel.cc), a free, open source live coding environment for music that runs in your browser. 🎶

## Fresh tapes

<!-- shelf:start -->
<p align="center">
  <img src="assets/tapes/_plain.svg" width="31%" alt="Blank tape">
  <img src="assets/tapes/_first.svg" width="31%" alt="A sleepy tape: first tape coming soon">
  <img src="assets/tapes/_plain.svg" width="31%" alt="Blank tape">
</p>
<!-- shelf:end -->

## All tracks

<!-- tracks:start -->
No tracks yet. The first one is on its way. 📼
<!-- tracks:end -->

## How to play

<!-- play:start -->
The first tape is on its way. When it lands, one click will open its code in Strudel.
<!-- play:end -->

Every song here is also a file. You can copy its code and paste it into [strudel.cc](https://strudel.cc).

Change the notes, the instruments or the tempo and hear what happens.

<details>
<summary><b>Things to try</b> 🎛️</summary>

<br>

Change the code while the song plays, then press `ctrl` + `enter` to hear it. Press `ctrl` + `.` to stop. You cannot break my copy.

Change the tempo. A bigger number is faster.

```js
setcpm(30)   // before
setcpm(40)   // after
```

Swap a sound. Try `piano`, `triangle`, `square` or `sawtooth`.

```js
$: note("c4 e4 g4 e4").sound("piano")      // before
$: note("c4 e4 g4 e4").sound("sawtooth")   // after
```

Mute a part. Put an underscore in front of the `$`. Take it away to bring the part back.

```js
$: sound("bd*4")    // you hear the kick drum
_$: sound("bd*4")   // you do not
```

Change a note. The letter is the note. The number is how high it is.

```js
$: note("c4 e4 g4 e4")   // before
$: note("c4 e4 a4 e4")   // after
```

</details>

<details>
<summary><b>Add a song</b> (for me) 📼</summary>

<br>

Drop one file in the `songs` folder, like `songs/my-song.js`. Use small letters and dashes in the name. Put these tags at the top:

```js
// @title My Song
// @by Linda Vivah
// @original The Original Artist
// @key C major
// @bpm 120
// @added 2026-01-31
// @video https://www.youtube.com/watch?v=...
```

Push it to `main`. The tape and the track list build themselves.

- `@added` sets the order. The newest song goes first.
- `@video` and `@details` are optional. Any tag can be missing, and the page still builds.
- A file name that starts with `_` stays off the list.

</details>

<p align="center">
  <img src="assets/divider.svg" width="60%" alt="Equalizer bars">
</p>

## Credits

The Strudel code here is mine. The original songs belong to their artists, songwriters and publishers.
