# Pawcision

**Crossover monitor for flyball, by Sirius Racing Technologies.**

Pawcision is a phone web app for the team member standing at the start line. It watches the line through the phone camera and spots each changeover by itself. For every pass it measures where the incoming dog's nose is at the moment the outgoing dog's nose crosses the start line, then keeps a photo of that moment with the distance written on it.

- **Minus (red):** early. The incoming dog crossed the line before the outgoing dog got home.
- **Small plus (green):** a tight pass, within 0.3 m late.
- **Bigger plus (amber):** late.

The **incoming** dog is the one coming from the run-back into the lane, heading out to the boxes. The **outgoing** dog is the one finishing its leg and coming home into the run-back.

Distances are shown in metres or feet (m / ft switch at the top). In feet, results are rounded to the nearest quarter foot (3½ ft), and anything under 1 ft is shown in inches.

Open it at **https://darrenjline.github.io/Pawcision/**

What's changed in each version: see the [change log](CHANGELOG.md).

## Installing on a phone

1. Open the link above in Chrome (Android) or Safari (iPhone).
2. Android: tap ⋮ then **Install app** / **Add to home screen**. iPhone: tap Share then **Add to Home Screen**.
3. Open Pawcision from the home screen. It runs full screen, and works with no signal once it has been opened once.

If an update doesn't show, reload the page twice. If the home-screen icon or colours look old, remove the app from the home screen and add it again.

## Using it at the gate

1. **Set up the phone.** Stand side-on to the start line, hold or mount the phone still, and open the app. The camera starts by itself.
2. **Check the lines.** The yellow line is the start line (the app tries to find it on its own). The white line is the 5 ft line inside the run-back area. Drag each line's ends to match the markings on the floor; perspective means they are often slightly slanted. Drag the middle circle to move a whole line. The app remembers both lines for next time. The labels **RUN-BACK** and **BOXES** in the top corners show which side the app thinks is which, and swap over automatically when the 5 ft line is on the other side. The 5 ft line's side is always taken as the run-back, and that's how the app tells the incoming dog from the outgoing one, so make sure the labels match the lane. The 5 ft line can be on either side, depending on which lane you're racing in.
3. **Lock the lines.** Once both lines are in place, press **Lock start line** and **Lock 5 ft line**. Locked lines lose their handles, so they can't be knocked by accident, and they follow the floor if the phone moves a little. Press Unlock to adjust a line again. Locking works best when the picture has some detail in it (floor markings, mats, barriers). Big movements, or turning the phone, mean checking and locking the lines again.
4. **Photo sharpness.** On phones that allow it, pick a faster setting so fast dogs aren't blurred. Sharper photos need more light, so indoors they will look darker.
5. **Start race.** Press it just before the first dog goes. Each changeover is spotted and measured automatically.
6. **End race.** The race results appear: swipe left and right through one photo per pass. Each photo is the moment the outgoing dog's nose crosses the start line. Short solid yellow uprights at each dog show the start line raised to nose height (the "beam" the nose has to break).
7. **The photos save themselves** (with distances) when the race ends. On Android they go to Downloads, which shows in the Gallery app as a "Downloads" album. The first time, Chrome asks about downloading multiple files: tap **Allow**. In Chrome's Settings, under Downloads, turn off "Ask where to save files". Use **Save automatically** under the photos to turn this off, or **Save images** to save a set yourself.
8. **New race** goes back to the camera, ready for the next heat.

## Linking to an EJS (optional)

You don't need an EJS to use Pawcision. If you have one (v2.4.8.64 or later), an Android phone with up-to-date Chrome can link to it:

1. Open Pawcision once with internet, so the phone has the latest version.
2. Turn mobile data off and join the EJS Wi-Fi. If Android says there is no internet, choose to stay connected. With mobile data on, the phone may look for the EJS over the mobile network and not find it.
3. Open Pawcision, tap **Connect to EJS**, and pick the lane the phone is watching.
4. If Chrome asks about devices on your local network, tap **Allow**.

The Race Monitor's System health then shows Pawcision as connected. Set and lock the lines as usual. From then on, START begins the recording, that lane's STOP shows the photos, and RESET goes back to the camera. The race button is hidden while linked, and comes back if the link drops. Photos are saved to the phone automatically. No distances are sent yet.

## Good to know

- **Both dogs must be in view:** a pass is recorded only when the outgoing dog is seen crossing the start line and the incoming dog is in the picture at that moment.
- Every crossover is captured until End race is pressed, including extra ones when faulted dogs are re-run. Passes are numbered 1, 2, 3, 4, 5… The final outgoing dog has no next dog, so it has no crossover.
- **No video is kept.** Only the last 1.5 seconds of frames are held in memory while racing, plus one photo per pass.
- **Everything runs on the phone.** No pictures are uploaded anywhere.
- **How a crossover is measured (since 0.14.0):** there is no dog recognition. Anything moving across the start line is a dog. The app compares each frame with the empty scene, follows each moving front, and works out which way it is heading: towards the run-back is the outgoing dog's nose, towards the boxes is the incoming dog's nose. When the outgoing nose breaks the start line (raised to nose height along the posts' lean), the incoming nose's distance from the line is the result.
- **The 5 ft line sets the scale.** The gap between the start line and the 5 ft line is what turns pixels into metres, so place it carefully.
- **Zoom:** the camera always opens at its widest. A "Zoom out" slider only appears on phones that let a web page go wider than 1×. Some phones, such as the Galaxy Fold, keep their ultra-wide lens for their own camera app, so a web app can't use it.
- **Switch lens** appears only when the phone offers more than one back camera to the browser.
- Not yet tuned on real flyball footage, so treat the numbers as a guide until it has been checked against a few real races.

## Testing with a saved video (temporary)

**Test with a video** plays a saved race video through the same steps as the live camera. Use it to check why a crossover was or wasn't picked up; the results show as photos, just like a live race. Tap the version number at the bottom to show or hide a diagnostic log, with a Copy log button. Set the lines on the first frame, choose a speed, and press Start race. Press **Back to live camera** when you're finished.

## Files

- `CHANGELOG.md`: what changed in each version.
- `index.html`: the whole app (layout, camera, line tools, changeover detection, measuring, gallery).
- `sw.js`: keeps the app on the phone for offline use. The cache name is bumped with each release.
- `pawcision.webmanifest`, `pawcision-star-*.png`: install settings and app icon.
- `sirius-logo*.png`: Sirius Racing Technologies logo.
