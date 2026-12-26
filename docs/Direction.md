# What the train is waiting for

**Recommendation:** Make the next Northstar a set of small places connected by one delivery. Begin with a person at a station who can do something that matters to the other side of the fjord. Keep the train in view long enough to see the consequence. Test the connection before building another district.

## Where the first ride lost me

At [15 seconds](https://ridermw.github.io/northstar/?t=15&paused=1&hud=0), Northstar has a wonderful shot. You can make out the red spokes and the pool of light ahead of the engine. Above them, the star still shows you where you're going. At [18 seconds](https://ridermw.github.io/northstar/?t=18&paused=1&hud=0) the locomotive has left the picture. When the courier comes into clear view at [54 seconds](https://ridermw.github.io/northstar/?t=54&paused=1&hud=0), we have to imagine how the box got there. The station passes in the other camera mode. The handoff is tender. After it, the sleigh waits and the view retreats.

The [design brief](https://github.com/ridermw/northstar/wiki/World-Design) had a stronger question: how will the last parcel make it before takeoff? The [shipped scope](https://github.com/ridermw/northstar/wiki/Production-Plan) left most of that journey for later. The missing link is a plausible reason the ride feels less eventful than the work put into it would suggest.

The visual problem starts earlier. Put the [ridge painting](https://raw.githubusercontent.com/wiki/ridermw/northstar/images/concepts/02-b.jpg) beside the [browser frame](https://raw.githubusercontent.com/wiki/ridermw/northstar/images/progress/0c6514e/reveal.jpg). The star sits about 65% across both. Follow the water inland instead. In the painting, small rooflines, docks and banks overlap all the way to the tree. In the build, a transverse crossing and bare snow cut the journey short. The [canal ends at 56 metres](https://github.com/ridermw/northstar/blob/81f56d7/src/coast.ts) beside a 54-metre-radius clearing. The [layout](https://github.com/ridermw/northstar/blob/81f56d7/src/town/layout.ts) varies houses on recurring lots. Shrinking the houses preserved the spacing pattern. At [45 seconds](https://ridermw.github.io/northstar/?t=45&paused=1&hud=0), the 3,000 spectators outline the aisles with extraordinary clarity. From above they seem to have assembled to mark the camera route.

There is a secondary lighting hypothesis. The [opening measurements](https://github.com/ridermw/northstar/wiki/Development-Report) put average brightness within half a level on a 255-point scale. Yet in a small crop around the upper tree, warm pixels covered 5.96% in the reference and 3.23% in the build. For replication, resize both JPEGs to 768 by 435 with Lanczos, crop 80 by 125 from x=458 and y=20 or 30 respectively, count pixels with R>150 and R-B>45. Compression, crop and background matter. The [street lighting approximation](https://github.com/ridermw/northstar/blob/81f56d7/src/town/hearth.ts) varies glow by position and orientation. A passer-by cannot interrupt that pool of light. Adding warmth everywhere also lifts the competing peaks. A useful experiment is to move one object through light and watch what changes around it.

The [sprint](https://github.com/ridermw/northstar/wiki/Development-Report#review-notes) produced real improvements. It also scored the first frame against one painting, and the last rounds stayed around five out of ten. Matching production screenshots to local captures checked delivery. Changing the bend involved wheel clearance, train motion, framing and terrain. These are reasons to explore views early. They offer no controlled evidence that the framework, model or frame budget caused the result.

## What the gallery actually shows

On 26 December 2026 we sampled the first 15 [Most liked 3D scenes](https://astra-games.ycombinator.com/?kind=3d-scenes) while logged out. All offered video. Ten had a clip without a Play link; five offered a reachable demo. That describes presentation in this ranked sample only. [Cincinnati](https://github.com/JimGHTB12/cincinnati-1848) documents an offline sequence of 1,440 frames at 4K. [Tailfin](https://github.com/felixpy/tailfin) describes a browser simulator despite a clip-only listing. Neither a short prompt nor a clip tells us the total effort.

| Example | Evidence used | What carries attention |
|---|---|---|
| [The Whale That Carried Christmas](https://astra-games.ycombinator.com/g/the-whale-that-carried-christmas-wa) | Live guided tour | The mail airship crosses empty sky with you. Near the end an eye, then a broadside, changes what you understand about the ground. A strong guided ride can work. |
| [North Pole Sleigh Ride](https://astra-games.ycombinator.com/g/north-pole-sleigh-ride-k2) | Eight seconds of embedded footage | A brass rail, hand and lamp hold still against passing lights. A trunk, a sign and finally a gate occupy the same area in turn. The listed workshop arrival was outside the sample. |
| [Astra Bay Station](https://astra-games.ycombinator.com/g/astra-bay-station-hn) | Two live station visits | Stay on the platform, align the doors, press T. The same gate now frames passing windows, then houses. The visitor can wait while the scene changes. |
| [Skywing](https://astra-games.ycombinator.com/g/skywing-iy) | Live Grand Canyon flight | The winding river disappears when you bank and dive. Losing the postcard view is part of your own decision. |
| [Catalina](https://astra-games.ycombinator.com/g/santa-catalina-island-simulation-m7) | Gallery still | A dark open bay leaves room for fireworks and broken reflections. Distance can work when the event reads clearly. |

The [station maker's record](https://github.com/MinervaXTech/Astra_Train_Station/blob/9849d97aeba58cf743e3c80b5593dcd830cca162/series/README.md) distinguishes seven minutes to a first playable from the work that followed. The selected prompts move through eye height, turning, a shelter, the coast and later specific light adjustments. [Kudowa's maker](https://quesma.com/blog/i-talked-my-hometown-into-a-3d-game-with-an-old-echo-dot/) describes weeks of spare time and surveyed geography. A large world can work when individual streets get that much attention. Our small scope is a way to learn quickly.

## The experiment

The bell, seal and train occupy a single view. Wait indefinitely, then ring. A hinge opens, the star separates from its tag, crosses to the tree, changes the reflected light and releases the train. The empty track and open parcel stay. You can lean during the action. The moving train has to reveal something worth seeing in the same frame.

The view trades travel distance for near-field detail. A generated matte supplies the far landscape, including the village and tree. The water shader perturbs those pixels and modulates the reflection. The train, deck, bell and parcel are meshes. Snow and steam move separately. Lean too far and the flat layers would give themselves away. Walking beyond the platform would require new geometry and new sightlines. The brief proof does not establish that this technique scales to a town.

The [Josh Daws breakdown](https://x.com/JoshDaws/status/2136115293009150400) describes a face whose highlights stayed painted in place when it turned. His team transferred shape to a rig with working facial features and checked poses, relighting and plain gray surfaces. For this scene the moving parts are mechanical. The bell shell, tongue and cord have separate pivots. Driver rotation and rods share travel distance. The tag mark and flying mesh exchange visibility. Use `?t=2&clay` to inspect solid surfaces and `?t=-1&relight` to move a local light. The matte and window illustrations retain their own lighting. Before adding a face, test expression and material continuity beside this train, including halfway poses, under two lighting conditions. A stylized cast can work if it belongs to the same place.

## Decision after the proof

Show six new viewers the running scene without commentary, with sound off. Let them wait, act, and describe what left the parcel, where it went, and what changed. Ask which moment they would revisit. Then show the original engine pass and ask which world they would stay in and why. Alternate viewing order between participants. These are proposed checks, not audience results.

* If fewer than four trace the star and connect its arrival to the departure, change the timing, eye line or signal. Keep the map fixed.
* If the event reads but the scene still feels flat, compare the same sequence with a modeled near shore and moving reflections. Hold the camera and exposure constant.
* If viewers can retell it but have no desire to linger, try a choice that changes the destination before investing in more scenery.
* If the scene succeeds, build just the receiving end of the delivery next. See whether the same star and whistle can join two human-scale places. Decide on walking and the wider railway after that test.
