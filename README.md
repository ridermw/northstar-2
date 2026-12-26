# Northstar II: The Last Star

[Download the playable HTML](https://github.com/ridermw/northstar-2/raw/refs/heads/main/docs/Northstar.html) · [Watch the silent capture](https://github.com/ridermw/northstar-2/raw/refs/heads/main/docs/platform.mp4) · [Why this scene](docs/Direction.md) · [Browser sequence](docs/sequence.jpg)

Save the file and open it in a WebGL 2 browser. No server or network connection required. A train waits above the fjord on Christmas Eve. Ring the brass bell when you're ready.

![Actual browser view on the platform](docs/waiting.jpg)

Drag or use the arrow keys to lean. Escape recentres the view. Tap the bell or parcel, press Space, or use the button. **M** toggles the sound, **P** pauses and resumes. With reduced motion enabled, the scene starts still. After the train leaves, you can stay on the platform or reset with **Play again**.

This is a short interactive study of one location. The train, rails, platform, parcel, star, lamp and bell are modeled in 3D. The distant village is a painted view with animated light and water. The trees use cutouts and the passengers are illustrations. You can look around from the platform; you can't walk into town. [Art sources](public/art/README.md).

## Compare the alternatives

The [platform](docs/platform-concept.jpg), [signal box](docs/cabin-concept.jpg) and [mail carriage](docs/carriage-concept.jpg) are original **concept paintings**. The signal box put the train far from the viewer. The moving carriage would have made the destination hard to hold. The platform lets the visitor watch the train leave without moving. The screenshot above and [ending](docs/home.jpg) come from the running scene.

## Run from source

With Node 22.14 or newer:

```sh
npm ci
npm run dev
```

`npm test` checks the timeline. `npm run offline` checks the types, builds the static site into `dist/` and regenerates `docs/Northstar.html`. To repeat the browser checks with Chrome installed, run `npm run preview -- --port 5218` and use a second terminal:

```sh
node tools/play.mjs
URL=http://localhost:5218/ node tools/inspect.mjs -1 1.9 4.1 7.6 13.6 18 -1,390,844
```

Append `?t=4.1` to hold a pose in seconds after the bell, or `?t=-1` for the waiting pose. `?silent` hides controls and titles for an unguided visual test: select the bell or press Space. `?t=2&clay` and `?t=-1&relight` help separate shape and lighting problems. Still checks freeze ambient time independently of the story clock.

The silent MP4 uses 456 browser captures at 1280 × 720, stepped at 24 frames per second with the action triggered after one second. It shows the running graphics without labels. The separate real-time test of the offline HTML used headless Chrome on Apple M4 Pro Metal, 1440 × 810. Across 1,018 animation callbacks over 16.95 seconds it measured 60.00 callbacks per second and a 16.8 ms 95th percentile interval. This measures browser pacing on one machine. Touch checks used desktop emulation.
