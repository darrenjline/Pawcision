# Pawcision change log

Newest first. The version number also shows at the bottom of the app screen, so you can check that your phone has the latest version. If it doesn't, reload twice.

## 0.18.5 (30 Dec 2026)
- **Focus held during a race.** When a race starts, the camera's focus is held where it is (on the empty lane and the line), so a dog or a hand close to the camera can't make it refocus. It goes back to automatic focus when the race ends, so each race refocuses first. The status line says "Focus held." or, on a phone that doesn't allow it, "This phone won't let the app hold the focus", and then everything works as before.

## 0.18.4 (30 Dec 2026)
- **Tries for a wider picture on the unfolded Fold.** Phone cameras are 4:3, and the usual 16:9 picture is cut from that by trimming its short side, which on the opened Fold is the width. When the app gets a tall picture on a wide screen, it now asks the camera for 4:3 instead. It keeps that only if the new picture is really wider (it compares the two pictures to check) and still runs at 30 or more frames a second. Otherwise it goes back. If it works, the lines are moved to match and a message asks you to check them. It also tries again when you open the phone while the app is running (not during a race).

## 0.18.3 (30 Dec 2026)
- **Hint for a tall picture on a wide screen.** On the unfolded Fold held the normal way (hinge upright), the back camera's wide side runs top to bottom, the same as when folded, so the picture is tall and narrow in the middle of the wide screen. That's how the camera sits in the phone, and an app can't change it. The app now says so under the view: turn the phone a quarter turn (hinge across), or use it folded and on its side, for a wide picture.

## 0.18.2 (30 Dec 2026)
- **Slimmer race button and EJS panel** (about a third less tall), still easy to tap. The space goes to the camera view.

## 0.18.1 (30 Dec 2026)
- **Camera view fits the screen you're using.** The view is now sized from the actual screen height, minus the header, the status line and the race button or EJS panel, so the whole button shows without scrolling, folded or unfolded and either way round. Before, it assumed only a small strip was needed under the view, which on the unfolded Fold pushed most of the button off the bottom. On a short screen (phone on its side) the page scrolls to the view when a race starts.

## 0.18.0 (30 Dec 2026)
- **No race button while the EJS is in charge.** When linked, the Start/End race button is replaced by a panel: "Waiting for START on the EJS", "Recording", or a reminder to set the lines. The text under the camera says "Start and stop are controlled by the EJS." The button comes back if the link drops, for video tests, and without an EJS.
- Under the photos, **New race** says **Back to camera** while linked.

## 0.17.1 (30 Dec 2026)
- **Video tests save their photos automatically too**, the same as a live race. Turn off **Save automatically** under the photos if you don't want them.

## 0.17.0 (30 Dec 2026)
- **Photos save themselves.** When a race ends, its photos go straight to Downloads, and you can still swipe through them. The first time, Chrome asks about downloading multiple files: tap Allow. **Save automatically: on/off** is under the photos, and the phone remembers it.
- Photo names now include the seconds, so two races in the same minute can't share a name.

## 0.16.0 (30 Dec 2026)
- **Follows the EJS race.** Linked to an EJS (v2.4.8.64 or later), Pawcision starts on START as the lights begin, shows the photos on that lane's STOP, and goes back to the camera on RESET. **Last race's photos** brings the photos back until the next START. The race button still works by hand.
- **The screen stays on** while linked, so the phone can sit on a tripod.
- **Clearer link messages:** turn mobile data off, permission refused, and browser too old are now separate messages.
- Without an EJS, nothing changes.

## 0.15.0 (30 Dec 2026)
- **Connect to EJS (link test).** An optional button at the bottom links the phone to an EJS (v2.4.8.63 or later) for the Red or Blue lane, and the EJS Race Monitor shows that it is connected. No distances are sent yet. Needs Chrome on Android. Without it, Pawcision works exactly as before.

## 0.14.9 (20 Dec 2026)
- The diagnostic log now writes distances the same way as everywhere else (your m/ft choice, no space: 11in, 3½ft, 0.32m).

## 0.14.8 (20 Dec 2026)
- No space before the unit anywhere: **+3½ft**, **+0.32m**, **+11in**.

## 0.14.7 (20 Dec 2026)
- Inches are written with no space, for example **+11in**, so it doesn't read as the word "in".

## 0.14.6 (20 Dec 2026)
- The race status line now sits **above** the Start/End race button, right under the camera view, so it can be read without scrolling. During a race it also shows the last pass, for example "Race on. 2 changeovers measured. Last: Pass 2, Late +1 ft."

## 0.14.5 (20 Dec 2026)
- **Marks sit on the noses.** The photo is now the frame nearest the moment the outgoing nose breaks the line, and the red and amber marks are drawn where each nose was in that very frame, from the floor up to nose height. Before, the amber mark showed the measured spot even when the photo was a frame or two later, so it could sit on a shoulder (Daz, 22189).
- **Steadier crossing time.** The outgoing dog's crossing moment now comes from a straight line through all its sightings within 0.15 s, so one odd sighting can't pull it a frame early or late.
- Clip 22189: the grey dog's nose reaches the line at the near post while the black dog's nose is still about 1 ft back (late, at the edge of tight).

## 0.14.4 (20 Dec 2026)
- **Dropped balls ignored.** Anything at the front of a moving shape that stands less than about 12 cm tall is no longer taken as a nose. A ball rolling ahead of a dog going home had been read as a second dog, giving a false "Early" pass (Daz, 22161).

## 0.14.3 (20 Dec 2026)
- **Fixed: photo from the wrong moment.** After a pass was measured, its frames were handed back for reuse while some were still in the 1.5 s memory, so a later pass could show a picture from a different moment (Daz's 22161 pass 2: markers where no dog was). The measurement itself wasn't affected: on that pass the outgoing dog reached the line with the incoming nose about 2½ ft back, which matches the video.
- Checked 22161's two unrecorded moments (about 15 s and 20 s): each has one dog running home with no incoming dog in the picture, so nothing is recorded, as intended.

## 0.14.2 (20 Dec 2026)
- **About twice as many frames a second.** Each frame of the video (often 4K) is now shrunk only once, and the small copies used for movement come from that, instead of shrinking the full 4K picture three times. On the test machine this went from about 24 to about 45 frames a second at normal speed, and clips 22138 and 22139 now give the same +0.35 m at normal speed as with every frame.

## 0.14.1 (20 Dec 2026)
- **Feet without decimals.** Distances in feet are rounded to the nearest quarter: 3 ft, 3¼ ft, 3½ ft, 3¾ ft. Under 1 ft is still shown in inches. (The old "3.6 ft" meant 3 and 6 tenths of a foot, about 3 ft 7 in, not 3 ft 6 in.)
- Movement tracking no longer mistakes two moving things joining up for a nose jumping forward. On the 22159 recording this had turned a near nose-to-nose pass into "late".

## 0.14.0 (20 Dec 2026)
- **No more dog recognition (Daz's call: anything moving across the start line is a dog).** The app now works only from movement. Each frame is compared with the empty scene; each moving front is followed, and its direction says which dog it is: heading for the run-back = outgoing nose, heading for the boxes = incoming nose. The pass is measured where the incoming nose is at the moment the outgoing nose breaks the start line (the line raised to nose height along the posts' lean). If the near post hides the outgoing nose right at the line, its crossing is worked out from just before and after (within 0.15 s), as before.
- Much lighter on the phone: the detector (about 5 MB) is no longer downloaded or run, so many more frames a second get looked at.
- Results on Daz's clips at normal speed: 22138/22139 about +0.35 m late; 22170 about +1.7 m late; the 22159 screen recording now records **both** crossings (about +1.6 m late, and a near nose-to-nose pass).
- Photo marks: a red upright where the outgoing nose meets the line, an amber upright at the incoming nose.
- If the picture near the line stays changed for over 3 seconds (light change, phone nudged, people standing there), the app learns the empty scene again rather than checking over and over.
- "Test with a video" has a new speed, "Every frame (slower than real time)", which shows what the measuring does with a full 60 frames a second. The log also shows how many frames a second the phone managed.

## 0.13.4 (20 Dec 2026)
- **Safer frame grab.** In 0.13.2 frames were grabbed a new way to save time. On Daz's phone that seems to have produced pictures the dog finder couldn't use (clip 22170: dogs found in 0 of 30 frames). Frames are now copied the same tried way as before, but each into its own small picture, which is still cheaper than before.
- **Photo moment:** the photo is the first frame taken after the outgoing dog's nose crosses, so its nose is just over the line rather than just short of it.
- **Fence on the photo:** a short solid yellow upright is drawn at each dog, from the start line at its feet up to nose height. That's the "beam" each nose has to break, and it shows why a dog high above the floor line can already be over (or still short of) the line.
- **Inches:** with feet selected, any result under 1 ft is shown in whole inches (for example +7 in).
- **Copy log** button next to the hidden diagnostic log (tap the version number to show it).

## 0.13.3 (20 Dec 2026)
- "Test with a video" now plays at normal speed by default (it was half speed).

## 0.13.2 (20 Dec 2026)
- **Fewer missed crossovers.** Daz's 3-second clip stopped recording in 0.13.1. That wasn't caused by the photo change: the same clip recorded on some runs and not others, because a busy phone skipped too many frames while racing. Frames are now grabbed in a much cheaper way, so fewer are skipped. On the test machine the clip now records 4 runs out of 5 (it was about 1 in 3).
- When frames are skipped, the "outgoing dog hidden by the post" allowance (0.15 s) now also covers the gap between frames.
- Hidden diagnostic log: in "Test with a video", tap the version number at the bottom of the screen to show or hide the log.

## 0.13.1 (20 Dec 2026)
- **Photo taken at the right moment.** The photo is now the frame where the outgoing dog's nose breaks the start line (fence), the same moment the distance is measured at. Before, it used the nearest frame where the detector had found both dogs, which with the outgoing dog hidden by the post could be a split second later, after the incoming dog had already gone over the line. The outgoing dog may be partly behind the post in the photo.
- The diagnostic text no longer shows in "Test with a video". Only the race photos are shown.

## 0.13.0 (20 Dec 2026)
- **Virtual fence (Daz's idea).** The start line is projected straight up into a fence, using the lean of the posts. The phone looks down at an angle, so upright posts lean in the picture, and the app now measures that lean from the posts automatically. Faint yellow uprights on the start line show the fence. Each dog's nose is judged against the fence rather than the floor line.
- **Outgoing dog hidden by the post:** filmed from the side, the near post hides the outgoing dog's nose right at the line. The app now works out its crossing from where it's seen just before and just after the post (within 0.15 seconds), the way you would when scrubbing the video. Those passes are marked "outgoing dog hidden at the line".
- Both of Daz's clips (22138, 22139) now record a pass at normal speed, both about +0.28 m (late, just inside "tight").

## 0.12.5 (20 Dec 2026)
- No more guessing: a pass is recorded only when the outgoing dog is actually detected at the start line, within 0.06 seconds of its nose crossing. The incoming dog must be detected within 0.1 seconds of that moment.
- The photo is always a frame where both dogs were found, as close as possible to the outgoing dog's crossing.
- Dogs are looked for twice in each frame: once in the whole picture, and once in a square around the start line, where they appear bigger to the detector.

## 0.12.4 (20 Dec 2026)
- A pass is only recorded when the outgoing dog is seen crossing the start line **and** the incoming dog is in the picture at that moment. Nothing is recorded when only one dog is in view.
- Removed the "incoming dog out of view" estimates added in 0.10.0 and 0.10.2, because they produced false passes (such as +6.7 ft with only one dog in shot).

## 0.12.3 (20 Dec 2026)
- More accurate with slanted lines: each dog is now compared with the start line at the row of its feet, which is on the floor directly under the dog, instead of the middle of the dog. A nose is up in the air, so from a raised camera angle it appears higher in the picture than the floor spot below it.

## 0.12.2 (20 Dec 2026)
- Fixed the photo caption showing "Pass 1 · Pass 1".
- The video test log now also shows the exact moment each dog's nose reached the line.

## 0.12.1 (20 Dec 2026)
Fixes from Daz's first real race clip, which recorded no crossovers:
- **The main cause:** the dog detector was finding the dogs, but because they're blurred at full speed it often called them a cat, bear or bird, and the app only accepted "dog". Any animal now counts (people still don't, so handlers are ignored). Overlapping boxes for the same dog are merged.
- When the quick look doesn't follow both dogs, the app now checks every frame before giving up.
- Tracking gave up too soon on high frame rate video. A dog's path can now be extended up to 0.3 seconds to the line, measured in time rather than frames.
- The test log also shows the result of the closer look.

## 0.12.0 (20 Dec 2026), temporary diagnostics
- New **Test with a video** button (temporary, for finding out why real crossovers were missed). Pick a saved video, set the lines on its first frame, and press Start race. The video plays through exactly the same steps as the live camera, at normal, half or quarter speed. Race results and photos work as usual, and End race happens by itself when the video finishes.
- A log under the video shows what the app saw: how much movement there was at the line each second, when it checked for dogs, how many dogs the detector found, and whether a crossover was recorded or why not.
- **Back to live camera** returns to normal use.

## 0.11.0 (18 Dec 2026)
- New **Lock start line** and **Lock 5 ft line** buttons. When a line is locked its drag handles disappear and the button changes to Unlock. Press Unlock to get the handles back.
- Locked lines stay on the floor markings if the phone moves a little. The app remembers detailed spots in the picture at the moment of locking, finds where they've moved to several times a second, and shifts the locked lines by the same amount. Dogs running across some of the spots don't throw it off.
- Lines are unlocked automatically if the camera view changes (phone turned, or lens switched), with a message asking you to check and lock them again.

## 0.10.4 (16 Dec 2026, 22:25)
- The **RUN-BACK** and **BOXES** labels now sit in the top corners of the camera view and swap sides automatically to match where the 5 ft line is. They turn red if the lines need fixing.
- The "Start line" and "5 ft line" names moved to the bottom of each line, so they don't cover the corner labels.

## 0.10.3 (16 Dec 2026, 22:15)
- Passes are simply numbered (Pass 1, 2, 3, 4, 5…) instead of "Dog 1 → 2" labels, because a faulted dog's re-run adds extra crossovers. There's no limit on how many crossovers a race can have: the app keeps capturing until End race.

## 0.10.2 (16 Dec 2026, 22:20)
- Every dog crossing the start line on its way home into the run-back is a crossover moment, the first dog's included. Each gives a photo, plus the incoming dog's distance at that moment. The last dog has no incoming dog after it, so it has no crossover.
- New: **very late passes** are no longer missed either. If the outgoing dog gets home while the incoming dog is still out of shot in the run-back, the app keeps the photo. When the incoming dog crosses within 2.5 seconds, the pass is recorded as Late, estimated from the incoming dog's speed and marked "incoming dog out of view".

## 0.10.1 (16 Dec 2026, 22:10)
- The first dog's start is no longer skipped. The app keeps capturing every crossover, with a photo and distance, until End race is pressed.
- How a very early pass is spotted: an incoming dog crossing alone is remembered for 2.5 seconds. If an outgoing dog comes home in that time, it's recorded as a very early pass. A dog's leg takes much longer than that, so the first dog's start never pairs up with its own return.
- The final outgoing dog has no next dog, so it simply has no crossover.

## 0.10.0 (16 Dec 2026, 22:20)
- **Very early passes are no longer missed.** The app now follows every crossing of the start line during a race. If an incoming dog crosses while the outgoing dog is still out of shot, the app remembers it. When the outgoing dog then comes home, the pass is recorded as Early, estimated from the incoming dog's speed and the time between the two crossings, and marked "incoming dog out of view".
- The first dog's start and the last dog's finish were ignored (changed in 0.10.1).
- Tested in both lane directions.

## 0.9.2 (16 Dec 2026, 22:05)
- **Measurement fixed to match flyball terms.** The incoming dog comes from the run-back into the lane, and the outgoing dog is coming home. Each pass now measures where the incoming dog's nose is at the moment the outgoing dog's nose crosses the start line. Early (minus) means the incoming dog was already over the line. Late (plus) means it was still in the run-back. Before this, the app measured the returning dog's position instead.
- The photo is now taken at the moment the outgoing (returning) dog crosses the line.
- Moving the 5 ft line to the other side of the start line no longer gives a warning, because that's normal when racing in the other lane.

## 0.9.1 (16 Dec 2026, 21:55)
- The camera view now labels each side of the start line: **RUN-BACK** on the 5 ft line's side and **COURSE (boxes)** on the other. The app uses this to tell the incoming dog from the outgoing one, so check that the labels match the lane.
- Warning if the 5 ft line crosses the start line or sits too close to it. Start race won't begin until it's fixed.
- Warning if the 5 ft line is moved to the other side of the start line (removed again in 0.9.2).

## 0.9.0 (16 Dec 2026, 21:40)
- Race results: swipe left and right between photos. A "Photo 2 of 3" line shows where you are. Previous and Next buttons removed.
- New **Save images** button saves every photo of the race, with distances, to the phone. On Android they go to the Gallery's Downloads album.
- The Photo sharpness hint now hides during a race.
- README brought up to date, this change log added, and the version number shown in the app.

## 0.8.0 (16 Dec 2026, 21:10 to 21:30)
- The camera starts by itself when the app opens. A "Try the camera again" button only appears if it can't start.
- Both lines appear straight away: the start line is found automatically and the 5 ft line is placed next to it, ready to drag. The Find start line and Add/Remove 5 ft line buttons are gone.
- Zoom: the camera always opens at its widest. The slider is gone, and a "Zoom out" slider only appears on phones that can go wider than 1×.
- "Motion blur" renamed to **Photo sharpness**, with a hint that sharper photos need more light.
- Camera information line removed.

## 0.7.0 (16 Dec 2026, 20:30 to 21:05)
- Sirius Racing Technologies branding in the header.
- Colours match the EJS Race Monitor: dark navy with green, red, blue and amber.
- New app icon: the Sirius star on navy.
- Dark status bar area when installed, instead of a white strip.
- Camera controls lined up neatly.
- Header subtitle temporarily "Shit Cross Recorder".

## 0.6.0 (16 Dec 2026, 20:15)
- Sharper pass photos: a faster shutter on phones that allow it, higher resolution capture, and the least blurred frame is picked for each photo.

## 0.5.0 (16 Dec 2026, 19:55 to 20:10)
- Camera zoom control and Switch lens button.
- Front cameras that phones wrongly list as back lenses are skipped.

## 0.4.0 (16 Dec 2026, 19:40 to 19:50)
- Start and 5 ft lines can be slanted to match perspective: drag the ends, or the middle to move the whole line.
- Full screen button.
- App stripped down to the live race flow: Stop camera, Draw start line and More options removed.

## 0.3.0 (16 Dec 2026, 18:20 to 18:40)
- Race flow: **Start race** and **End race**. Each changeover is spotted automatically, measured (minus is early, plus is late) and photographed. End race shows the photos, and New race goes back to the camera.
- No video is kept, only one photo per pass.
- Clearer messages when the camera can't start.

## 0.2.0 (16 Dec 2026, 18:10)
- Camera-first screen that fills the frame when the phone is turned.

## 0.1.0 (16 Dec 2026, 17:00)
- First version on GitHub Pages: live camera, on-phone dog detector, start line and 5 ft line, works offline.
