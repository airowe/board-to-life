# Asset provenance

- hook, lesson, read, approve and approval-detail: recordings of the repository's actual local app through Puppeteer and Chrome, by source/record.mjs. The local app used the configured Meta reader, not the stub. Inputs were exclusively the tracked synthetic sample public/samples/ramp-ball-dominoes.png.
- processing-fast.mp4: the actual reading wait compressed by source/prepare.py; its full visible interval is labeled in the composition.
- drawing.png: repository-generated sample, scripts/draw-sample.mjs.
- check.png and reading-board.png: actual app reading screen and a crop of its board region.
- voice-*.wav: requested script, spoken locally by macOS Samantha; no cloned voice.
- bed.wav: original deterministic synthesized plucked-note bed, generated locally by source/prepare.py.
- gsap.min.js: installed HyperFrames vendor copy.
- Caption wipe adapted from installed caption-clip-wipe component. All assets resolve locally during rendering.
