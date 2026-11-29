# From two scans to an answer

> DRAFT, NOT PUBLISHED. Written as if the work were done. Every `[ ]` is a number or fact the real MVP has to produce.
> When all of them are filled in with measured values, this replaces the "Now building" box on thymos.ee and becomes post #1.

**Reality intelligence MVP · Thymos · [month year]**

## The problem

People scan spaces and then compare the scans by eye. A site manager flips between two 3D tours. A landlord holds move-in photos up against the room. Nobody gets a number back, so nobody can act on it.

## What I built

A GPU pipeline that takes two scans of the same space and answers three questions:

1. **What changed?**
2. **By how much?** Position, size and volume.
3. **What comes next?** Based on the measurements and the plan, not on guesswork.

| Step | What happens | Runs on |
|---|---|---|
| Capture | iPhone Pro LiDAR scan: photos, depth and camera poses | iPhone |
| Reconstruct | Gaussian Splatting with depth, floaters removed | RTX 5090, PyTorch + gsplat |
| Align | Both scans in one coordinate frame, using fixed markers | RTX 5090 |
| Compare | Change map and a list of changed objects | **My own CUDA kernel** |
| Answer | A plain-language report built from the measurements | LLM over my measurement functions |

## How I tested it

I scanned my own room three times:
- **A:** baseline.
- **A2:** nothing changed. This tests for false alarms.
- **B:** controlled changes.

I measured every change with a tape measure before running the system.

| # | Change | Truth | System said | Error |
|---|---|---|---|---|
| 1 | Chair moved | [80 cm] | [ ] | [ ] |
| 2 | Box added | [36 l] | [ ] | [ ] |
| 3 | Object removed | [ ] | [ ] | [ ] |
| 4 | Book added (detection limit) | [21×15×3 cm] | [ ] | [ ] |
| 5 | Poster on wall (appearance only) | appearance change | [ ] | [ ] |
| 6 | Lighting changed | no change | [ ] | [ ] |
| – | A vs A2 (nothing changed) | 0 changes | [ ] false alarms | – |

## Results

- **Accuracy:** found [ ] of [ ] real changes, with [ ] false alarms on the no-change scan.
- **Position error:** [ ] cm. **Volume error:** [ ] %.
- **Detection limit:** objects under [ ] cm were not detected.
- **My CUDA kernel:** the compare step went from [ ] s in PyTorch to [ ] s, a [ ]× speedup, with the same result (max difference [ ]).
- **End to end:** [ ] minutes from two scans to a report on one RTX 5090.

## What the report said

> [Paste the real generated report for scan A vs B here.]

## Limits

- iPhone LiDAR reaches about 5 m, so this run covers rooms, not whole sites.
- Alignment used fixed markers. Aligning without them is the next problem.
- [Anything else that broke or didn't work.]

## What's next

- The same pipeline on PortalCam scans of a real renovation or construction site.
- The same pipeline on an EU AI Factory (LUMI, AMD GPUs), benchmarked against the RTX 5090.

**Video:** [60-second demo link] · **Code:** [repo link]

---

## Done when

- [ ] Every `[ ]` above is filled in with a measured value.
- [ ] The demo video is recorded.
- [ ] A friend has read it and understood it without explanation.
- [ ] It replaces the "Now building" box (`services.building` in `locales/en.json` and `locales/et.json`) and gets a Work card.
