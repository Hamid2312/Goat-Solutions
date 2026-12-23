# Goat Solutions website: the GOAT scene

This replaces every earlier instruction about the intro video. The video player looked like an embed, so it goes away completely. In its place comes a full-screen scene that the visitor plays by scrolling.

**What the visitor sees while scrolling:** "Greatest" fills the screen, then "Of", "All" and "Time". Each word leaves its first letter behind, and the letters join into GOAT. The round symbol appears in the dark, the goat walks into it, its eye lights up, and that light spreads until the whole logo is lit. Then the page scrolls on.

It is live vector code: no video file, no play button, no controls, no frame, no loading and nothing to download.

Change nothing else on the site. Do not deploy or push to the live branch. Hamid checks it first.

## 1. Remove

- The whole current "GOAT means Greatest Of All Time" section: heading, intro text, the four GOAT rows, the three cards and the video.
- The video component, its styles, `public/videos/`, and every "Watch our intro" text.
- Leave the original `videos` folder in the main folder alone. Those files are for social media. Keep it in `.vercelignore`.

## 2. Add the scene

The two code blocks in section 5 are the finished component. They contain the exact logo artwork, so **do not retype them**. Save this small script as `extract-goat.cjs` in the main folder, run `node extract-goat.cjs`, then delete the script. If the project keeps its components elsewhere, such as `src/components`, change `dir` first.

```js
const fs = require('fs');
const dir = 'components';
const text = fs.readFileSync('GOAT-SCENE-PROMPT.md', 'utf8').replace(/\r/g, '');
const fence = String.fromCharCode(96).repeat(3);
const block = (lang) => text.split(fence + lang + '\n')[1].split('\n' + fence)[0] + '\n';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + '/GoatScene.tsx', block('tsx'));
fs.writeFileSync(dir + '/GoatScene.module.css', block('css'));
console.log('GoatScene files written');
```

Then put `<GoatScene />` where the old section was, between Services and "How we work". It already has `id="why-us"`, so the menu link keeps working.

## 3. Rules for placing it

- It is full width, edge to edge. Put it outside any container that has a maximum width, padding, border or rounded corners.
- **It needs `position: sticky`.** No parent of the scene may have `overflow: hidden`, `overflow: auto` or `overflow-x: hidden`, including `main`, `body` and layout wrappers. Where such a rule only prevents sideways scrolling, change it to `overflow-x: clip`.
- No parent may have a `transform`, `filter` or `contain` style, and no scroll-reveal animation may wrap it.
- The white site header stays on top as it is now.
- Do not add a heading, button, icon, card, gradient or text to the scene. The empty dark space is what makes it look expensive.
- Do not change the timing or the colours. The only setting is `.track { height: 480vh }`: a larger number plays slower.

## 4. Check before you finish

1. Scroll slowly from Services to "How we work" at 1440, 1024, 768 and 390 px wide. The screen stays pinned, the words change, and nothing is cut off. If it scrolls past an empty dark area, `sticky` is broken by a parent: fix that parent.
2. Scroll back up. The scene plays in reverse without jumping.
3. The menu link "Why us" lands at the start of the scene.
4. No sideways scrolling at any width, and no errors in the console.
5. With reduced motion switched on, the finished logo shows at once and there is no long scroll.
6. Try it on a real phone. It must feel smooth.
7. Lint, type check and production build pass.

Then report to Hamid in simple Roman Urdu: screenshots of the word "Greatest", of the lit logo on desktop and phone, the result of each check, and the command and address to see it on his computer. Ask him before pushing it live.

## 5. Code

`GoatScene.tsx`

```tsx
'use client';
import { useEffect, useRef } from 'react';
import styles from './GoatScene.module.css';

/* Logo shapes. Do not edit: they are the exact Goat Solutions artwork. */
const WORDS = [
  { x: 0.0, w: 103.01, rw: 469.0,
    letter: 'M51.6 -1.6C75.61 -1.6 95.79 14.79 101.55 37H77.24C72.67 26.83 62.91 19.8 51.6 19.8C35.91 19.8 23.2 33.32 23.2 50C23.2 66.68 35.91 80.2 51.6 80.2C58.77 80.2 65.32 77.38 70.31 72.72L52.1 54.5H103.01C101.87 67.69 95.76 79.47 86.57 87.95C86.39 88.11 86.21 88.27 86.03 88.43C76.9 96.62 64.83 101.6 51.6 101.6C23.1 101.6 0 78.5 0 50C0 21.5 23.1 -1.6 51.6 -1.6Z',
    rest: 'M0 100V30.57H21.86V100H0ZM21.86 61.86 12.71 54.71Q15.43 42.57 21.86 35.86Q28.29 29.14 39.72 29.14Q44.72 29.14 48.5 30.64Q52.29 32.14 55.14 35.29L42.14 51.71Q40.72 50.14 38.57 49.29Q36.43 48.43 33.72 48.43Q28.29 48.43 25.07 51.79Q21.86 55.14 21.86 61.86ZM93.29 101.57Q82 101.57 73.22 96.93Q64.43 92.29 59.43 84Q54.43 75.71 54.43 65.29Q54.43 54.86 59.36 46.64Q64.29 38.43 72.72 33.71Q81.14 29 91.72 29Q102 29 109.86 33.43Q117.72 37.86 122.22 45.71Q126.72 53.57 126.72 63.71Q126.72 65.57 126.5 67.64Q126.29 69.71 125.72 72.43L65.86 72.57V57.57L116.43 57.43L107 63.71Q106.86 57.71 105.14 53.79Q103.43 49.86 100.07 47.79Q96.72 45.71 91.86 45.71Q86.72 45.71 82.93 48.07Q79.14 50.43 77.07 54.71Q75 59 75 65.14Q75 71.29 77.22 75.64Q79.43 80 83.5 82.36Q87.57 84.71 93.14 84.71Q98.29 84.71 102.43 82.93Q106.57 81.14 109.72 77.57L121.72 89.57Q116.57 95.57 109.29 98.57Q102 101.57 93.29 101.57ZM166.29 101.43Q156.72 101.43 149.22 96.71Q141.72 92 137.36 83.86Q133 75.71 133 65.29Q133 54.86 137.36 46.71Q141.72 38.57 149.22 33.86Q156.72 29.14 166.29 29.14Q173.29 29.14 178.93 31.86Q184.57 34.57 188.14 39.36Q191.72 44.14 192.14 50.29V80.29Q191.72 86.43 188.22 91.21Q184.72 96 179 98.71Q173.29 101.43 166.29 101.43ZM170.72 81.71Q177.72 81.71 182 77.07Q186.29 72.43 186.29 65.29Q186.29 60.43 184.36 56.71Q182.43 53 178.93 50.93Q175.43 48.86 170.86 48.86Q166.29 48.86 162.79 50.93Q159.29 53 157.22 56.71Q155.14 60.43 155.14 65.29Q155.14 70 157.14 73.71Q159.14 77.43 162.72 79.57Q166.29 81.71 170.72 81.71ZM185.43 100V81.29L188.72 64.43L185.43 47.57V30.57H206.86V100H185.43ZM232.14 100V1.86H254V100H232.14ZM216.43 49.14V30.57H269.71V49.14H216.43ZM312.14 101.57Q300.86 101.57 292.07 96.93Q283.29 92.29 278.29 84Q273.29 75.71 273.29 65.29Q273.29 54.86 278.21 46.64Q283.14 38.43 291.57 33.71Q300 29 310.57 29Q320.86 29 328.71 33.43Q336.57 37.86 341.07 45.71Q345.57 53.57 345.57 63.71Q345.57 65.57 345.36 67.64Q345.14 69.71 344.57 72.43L284.71 72.57V57.57L335.29 57.43L325.86 63.71Q325.71 57.71 324 53.79Q322.29 49.86 318.93 47.79Q315.57 45.71 310.71 45.71Q305.57 45.71 301.79 48.07Q298 50.43 295.93 54.71Q293.86 59 293.86 65.14Q293.86 71.29 296.07 75.64Q298.29 80 302.36 82.36Q306.43 84.71 312 84.71Q317.14 84.71 321.29 82.93Q325.43 81.14 328.57 77.57L340.57 89.57Q335.43 95.57 328.14 98.57Q320.86 101.57 312.14 101.57ZM381.43 101.71Q375.29 101.71 369.36 100.14Q363.43 98.57 358.36 95.64Q353.29 92.71 349.71 88.86L362.14 76.29Q365.57 80 370.29 82.07Q375 84.14 380.57 84.14Q384.43 84.14 386.5 83Q388.57 81.86 388.57 79.86Q388.57 77.29 386.07 75.93Q383.57 74.57 379.71 73.5Q375.86 72.43 371.57 71.14Q367.29 69.86 363.43 67.57Q359.57 65.29 357.14 61.21Q354.71 57.14 354.71 50.86Q354.71 44.14 358.14 39.21Q361.57 34.29 367.86 31.43Q374.14 28.57 382.57 28.57Q391.43 28.57 398.93 31.64Q406.43 34.71 411.14 40.71L398.71 53.29Q395.43 49.43 391.36 47.86Q387.29 46.29 383.43 46.29Q379.71 46.29 377.86 47.36Q376 48.43 376 50.43Q376 52.57 378.43 53.86Q380.86 55.14 384.71 56.14Q388.57 57.14 392.86 58.57Q397.14 60 401 62.43Q404.86 64.86 407.29 68.93Q409.71 73 409.71 79.57Q409.71 89.71 402.07 95.71Q394.43 101.71 381.43 101.71ZM431.43 100V1.86H453.29V100H431.43ZM415.71 49.14V30.57H469V49.14H415.71Z' },
  { x: 112.2, w: 103.2, rw: 67.86,
    letter: 'M163.8 101.6C135.3 101.6 112.2 78.5 112.2 50C112.2 21.5 135.3 -1.6 163.8 -1.6C192.3 -1.6 215.4 21.5 215.4 50C215.4 78.5 192.3 101.6 163.8 101.6ZM163.8 80.2C179.49 80.2 192.2 66.68 192.2 50C192.2 33.32 179.49 19.8 163.8 19.8C148.12 19.8 135.4 33.32 135.4 50C135.4 66.68 148.12 80.2 163.8 80.2Z',
    rest: 'M15.29 100V24.57Q15.29 16.14 19.07 9.36Q22.86 2.57 29.71 -1.36Q36.57 -5.29 46 -5.29Q53.14 -5.29 58.5 -2.93Q63.86 -.57 67.86 3.57L54.14 17.29Q52.71 15.86 50.93 15.07Q49.14 14.29 46.71 14.29Q42.28 14.29 39.71 16.86Q37.14 19.43 37.14 23.86V100H15.29ZM0 49.14V30.57H57.14V49.14H0Z' },
  { x: 215.4, w: 106.0, rw: 59.14,
    letter: 'M281.15 0 321.4 100H296L289.04 82.2H247.76L240.8 100H215.4L255.65 0H281.15ZM255.09 64H281.71L268.4 30.93L255.09 64Z',
    rest: 'M0 100V-3.71H21.86V100H0ZM37.29 100V-3.71H59.14V100H37.29Z' },
  { x: 309.4, w: 86.0, rw: 230.57,
    letter: 'M395.4 0V21H364V100H340.8V21H309.4V0H395.4Z',
    rest: 'M0.86 100V30.57H22.71V100H0.86ZM11.86 21Q6.71 21 3.36 17.5Q0 14 0 9Q0 3.86 3.36 0.43Q6.71 -3 11.86 -3Q17 -3 20.29 0.43Q23.57 3.86 23.57 9Q23.57 14 20.29 17.5Q17 21 11.86 21ZM38.14 100V30.57H60V100H38.14ZM82.57 100V59.43Q82.57 54.14 79.36 51.21Q76.14 48.29 71.43 48.29Q68.14 48.29 65.57 49.64Q63 51 61.5 53.43Q60 55.86 60 59.43L51.57 55.71Q51.57 47.43 55.14 41.5Q58.71 35.57 64.86 32.36Q71 29.14 78.71 29.14Q86 29.14 91.79 32.43Q97.57 35.71 101 41.57Q104.43 47.43 104.43 55.57V100H82.57ZM127 100V59.43Q127 54.14 123.79 51.21Q120.57 48.29 115.86 48.29Q112.57 48.29 110 49.64Q107.43 51 105.93 53.43Q104.43 55.86 104.43 59.43L91.86 57.71Q92.14 48.86 96.07 42.5Q100 36.14 106.5 32.64Q113 29.14 121.14 29.14Q129.14 29.14 135.36 32.5Q141.57 35.86 145.21 42.07Q148.86 48.29 148.86 57V100H127ZM197.14 101.57Q185.86 101.57 177.07 96.93Q168.29 92.29 163.29 84Q158.29 75.71 158.29 65.29Q158.29 54.86 163.21 46.64Q168.14 38.43 176.57 33.71Q185 29 195.57 29Q205.86 29 213.71 33.43Q221.57 37.86 226.07 45.71Q230.57 53.57 230.57 63.71Q230.57 65.57 230.36 67.64Q230.14 69.71 229.57 72.43L169.71 72.57V57.57L220.29 57.43L210.86 63.71Q210.71 57.71 209 53.79Q207.29 49.86 203.93 47.79Q200.57 45.71 195.71 45.71Q190.57 45.71 186.79 48.07Q183 50.43 180.93 54.71Q178.86 59 178.86 65.14Q178.86 71.29 181.07 75.64Q183.29 80 187.36 82.36Q191.43 84.71 197 84.71Q202.14 84.71 206.29 82.93Q210.43 81.14 213.57 77.57L225.57 89.57Q220.43 95.57 213.14 98.57Q205.86 101.57 197.14 101.57Z' },
];
const SOLUTIONS = 'M64.05 164.61Q59.78 164.61 56.09 163.06Q52.4 161.5 49.65 158.76Q46.91 156.01 45.35 152.32Q43.8 148.63 43.8 144.42Q43.8 140.2 45.33 136.57Q46.85 132.93 49.6 130.19Q52.34 127.44 56.01 125.92Q59.67 124.39 63.94 124.39Q68.27 124.39 71.93 125.92Q75.59 127.44 78.33 130.19Q81.08 132.93 82.64 136.59Q84.19 140.26 84.19 144.47Q84.19 148.69 82.64 152.35Q81.08 156.01 78.33 158.76Q75.59 161.5 71.95 163.06Q68.32 164.61 64.05 164.61ZM281.95 164.61Q277.67 164.61 273.99 163.06Q270.3 161.5 267.55 158.76Q264.8 156.01 263.25 152.32Q261.7 148.63 261.7 144.42Q261.7 140.2 263.22 136.57Q264.75 132.93 267.49 130.19Q270.24 127.44 273.9 125.92Q277.56 124.39 281.83 124.39Q286.16 124.39 289.82 125.92Q293.49 127.44 296.23 130.19Q298.98 132.93 300.53 136.59Q302.08 140.26 302.08 144.47Q302.08 148.69 300.53 152.35Q298.98 156.01 296.23 158.76Q293.49 161.5 289.85 163.06Q286.22 164.61 281.95 164.61ZM319.14 164V125H324.42L343.94 150.29V125H351.54V164H346.11L326.69 138.86V164H319.14ZM157.2 164.56Q152.59 164.56 149.02 162.53Q145.44 160.5 143.39 156.95Q141.33 153.4 141.33 148.91V125H148.88V149.13Q148.88 151.74 149.96 153.63Q151.04 155.51 152.96 156.54Q154.87 157.56 157.2 157.56Q159.59 157.56 161.42 156.54Q163.25 155.51 164.33 153.63Q165.41 151.74 165.41 149.19V125H173.01V148.97Q173.01 153.46 170.96 156.98Q168.91 160.5 165.38 162.53Q161.86 164.56 157.2 164.56ZM381.09 164.56Q376.37 164.56 373.01 162.95Q369.66 161.34 366.94 158.12L371.93 153.13Q373.65 155.4 375.93 156.65Q378.2 157.9 381.48 157.9Q384.42 157.9 386.16 156.73Q387.91 155.57 387.91 153.51Q387.91 151.74 386.91 150.63Q385.91 149.52 384.28 148.74Q382.64 147.97 380.67 147.33Q378.7 146.69 376.73 145.86Q374.76 145.03 373.13 143.78Q371.49 142.53 370.49 140.56Q369.49 138.59 369.49 135.6Q369.49 132.05 371.21 129.55Q372.93 127.05 375.93 125.72Q378.92 124.39 382.7 124.39Q386.69 124.39 389.91 125.89Q393.12 127.39 395.18 129.77L390.19 134.76Q388.46 132.88 386.66 131.99Q384.86 131.1 382.58 131.1Q379.98 131.1 378.48 132.1Q376.98 133.1 376.98 134.99Q376.98 136.59 377.98 137.59Q378.98 138.59 380.62 139.31Q382.25 140.03 384.22 140.7Q386.19 141.37 388.16 142.2Q390.13 143.03 391.77 144.36Q393.4 145.69 394.4 147.77Q395.4 149.85 395.4 152.91Q395.4 158.34 391.57 161.45Q387.74 164.56 381.09 164.56ZM14.15 164.56Q9.43 164.56 6.08 162.95Q2.72 161.34 0 158.12L4.99 153.13Q6.71 155.4 8.99 156.65Q11.26 157.9 14.54 157.9Q17.48 157.9 19.22 156.73Q20.97 155.57 20.97 153.51Q20.97 151.74 19.97 150.63Q18.97 149.52 17.34 148.74Q15.7 147.97 13.73 147.33Q11.76 146.69 9.79 145.86Q7.82 145.03 6.19 143.78Q4.55 142.53 3.55 140.56Q2.55 138.59 2.55 135.6Q2.55 132.05 4.27 129.55Q5.99 127.05 8.99 125.72Q11.98 124.39 15.76 124.39Q19.75 124.39 22.97 125.89Q26.18 127.39 28.24 129.77L23.25 134.76Q21.52 132.88 19.72 131.99Q17.92 131.1 15.64 131.1Q13.04 131.1 11.54 132.1Q10.04 133.1 10.04 134.99Q10.04 136.59 11.04 137.59Q12.04 138.59 13.68 139.31Q15.31 140.03 17.28 140.7Q19.25 141.37 21.22 142.2Q23.19 143.03 24.83 144.36Q26.46 145.69 27.46 147.77Q28.46 149.85 28.46 152.91Q28.46 158.34 24.63 161.45Q20.8 164.56 14.15 164.56ZM281.83 157.56Q285.61 157.56 288.38 155.9Q291.15 154.24 292.74 151.3Q294.32 148.36 294.32 144.42Q294.32 141.53 293.43 139.15Q292.54 136.76 290.88 135.01Q289.21 133.27 286.94 132.32Q284.66 131.38 281.83 131.38Q278.17 131.38 275.37 133.02Q272.57 134.65 270.99 137.59Q269.41 140.53 269.41 144.42Q269.41 147.36 270.32 149.8Q271.24 152.24 272.88 153.96Q274.51 155.68 276.81 156.62Q279.12 157.56 281.83 157.56ZM63.94 157.56Q67.71 157.56 70.48 155.9Q73.26 154.24 74.84 151.3Q76.42 148.36 76.42 144.42Q76.42 141.53 75.53 139.15Q74.65 136.76 72.98 135.01Q71.32 133.27 69.04 132.32Q66.77 131.38 63.94 131.38Q60.28 131.38 57.48 133.02Q54.67 134.65 53.09 137.59Q51.51 140.53 51.51 144.42Q51.51 147.36 52.43 149.8Q53.34 152.24 54.98 153.96Q56.62 155.68 58.92 156.62Q61.22 157.56 63.94 157.56ZM200.78 164V131.71H188.35V125H220.81V131.71H208.38V164H200.78ZM101.25 164V125H108.79V157.29H126.66V164H101.25ZM237.09 164V125H244.63V164H237.09Z';
const GOAT = 'M40.31 -25H340V12H32.52C23.84 12 15.48 15.32 9.17 21.28L-18.5 47.42C-24.89 59.25 -22.41 73.92 -12.5 83C-26.67 80.27 -38.82 71.52 -45.95 59.23L-31.16 42.07L-34.44 39.13L-49.63 55.36C-50.64 55.46 -51.69 55.3 -52.66 54.87L-62.55 50.44C-68.06 47.98 -70.56 41.54 -68.15 36.01L-33.55 -43.49C-31.79 -47.53 -27.36 -49.7 -23.09 -48.62L2.32 -42.17C2.77 -42.06 3.2 -41.87 3.58 -41.6L17.82 -31.92C24.45 -27.41 32.29 -25 40.31 -25ZM3.69 -48.02 -29.23 -56.37C-19.38 -69.5 -3.68 -78 14 -78C39.42 -78 60.74 -60.43 66.48 -36.77C58.88 -48.92 45.38 -57 30 -57C20.09 -57 10.96 -53.65 3.69 -48.02ZM27.32 -9.18C38.64 -5.75 50.91 -8.24 60 -15.8C39.85 -14.65 19.94 -20.68 3.8 -32.8C7.17 -21.47 16.01 -12.6 27.32 -9.18ZM-26 -29.3C-27.79 -20.42 -31.52 -16.42 -39.8 -14.5C-31.52 -12.58 -27.79 -8.58 -26 0.3C-24.21 -8.58 -20.48 -12.58 -12.2 -14.5C-20.48 -16.42 -24.21 -20.42 -26 -29.3Z';
const SPARK = 'M-26 -29.3C-24.21 -20.42 -20.48 -16.42 -12.2 -14.5C-20.48 -12.58 -24.21 -8.58 -26 0.3C-27.79 -8.58 -31.52 -12.58 -39.8 -14.5C-31.52 -16.42 -27.79 -20.42 -26 -29.3Z';
const TEXT_W = 395.4; // width of GOAT and SOLUTIONS at letter height 100
const EYE = { x: -26, y: -14.5 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const part = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const smooth = (n: number) => n * n * n * (n * (6 * n - 15) + 10);
const settle = (n: number) => 1 - (1 - n) ** 4;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function GoatScene() {
  const track = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = track.current!;
    const svg = svgRef.current!;
    const $ = (name: string) => svg.querySelector<SVGElement>(`[data-g="${name}"]`)!;
    const letters = WORDS.map((_, i) => $(`letter${i}`));
    const colour = WORDS.map((_, i) => $(`colour${i}`));
    const rests = WORDS.map((_, i) => $(`rest${i}`));
    const [solutions, disc, goat, eye, flare, glow, textLight, discLight] = [
      'solutions', 'disc', 'goat', 'eye', 'flare', 'glow', 'textLight', 'discLight',
    ].map($);
    const line = root.querySelector<HTMLElement>('[data-line]')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    let W = 1;
    let H = 1;
    let now = 0;
    let frame = 0;
    let first = true;

    const target = () => {
      if (still.matches) return 1;
      const box = root.getBoundingClientRect();
      return clamp(-box.top / Math.max(1, box.height - H));
    };

    const place = (el: SVGElement, x: number, y: number, s: number, o = 1) => {
      el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`);
      el.style.opacity = o.toFixed(3);
    };

    const draw = (p: number) => {
      // Final logo: side by side on wide screens, stacked on tall ones.
      const wide = W / H > 1.05;
      const s = wide ? Math.min((W * 0.66) / 639.4, (H * 0.36) / 200) : Math.min((W * 0.7) / 395.4, (H * 0.5) / 454);
      const r = (wide ? 1 : 1.25) * s; // scale of the round symbol
      const left = (W - (wide ? 639.4 : 395.4) * s) / 2;
      const top = H * (wide ? 0.43 : 0.42) - ((wide ? 200 : 454) * s) / 2;
      const cx = wide ? left + 100 * s : W / 2;
      const cy = top + 100 * r;
      const tx = wide ? left + 244 * s : left;
      const ty = wide ? top + 18 * s : top + 290 * s;
      const join = smooth(part(p, 0.6, 0.72));
      const slot = Math.min(W * 0.26, 170) / TEXT_W;

      WORDS.forEach((word, i) => {
        const q = (p - i * 0.15) / 0.15;
        const enter = i === 0 ? 1 : settle(part(q, -0.12, 0.32));
        const leave = smooth(part(q, 0.55, 1));
        const total = word.w + 9 + word.rw;
        const k = Math.min((W * 0.88) / total, (H * 0.4) / 100) * mix(1.05, 1, enter);
        const x = (W - total * k) / 2;
        const y = H * 0.47 - 50 * k + (1 - enter) * H * 0.16;
        place(rests[i], x + (word.w + 9) * k + leave * W * 0.04, y, k, enter * (1 - part(leave, 0, 0.55)));
        const sx = mix(x - word.x * k, (W - TEXT_W * slot) / 2, leave);
        const sy = mix(y, H * 0.88 - 50 * slot, leave);
        const sk = mix(k, slot, leave);
        place(letters[i], mix(sx, tx, join), mix(sy, ty, join), mix(sk, s, join), enter);
        colour[i].style.opacity = (1 - part(join, 0.45, 1)).toFixed(3);
      });

      place(solutions, tx, ty + (1 - settle(part(p, 0.7, 0.78))) * 22 * s, s, part(p, 0.7, 0.77));
      const pop = settle(part(p, 0.63, 0.73));
      place(disc, cx, cy, r * mix(0.7, 1, pop), part(p, 0.63, 0.68));
      goat.setAttribute('transform', `translate(${((1 - settle(part(p, 0.66, 0.79))) * 215).toFixed(2)} 0)`);

      // The eye lights up first, then its light spreads over the whole logo.
      const lit = part(p, 0.79, 0.84);
      const e = lit === 0 ? 0 : 1 + 0.5 * Math.sin(lit * Math.PI);
      eye.setAttribute('transform', `translate(${EYE.x} ${EYE.y}) scale(${(e * settle(lit)).toFixed(3)}) translate(${-EYE.x} ${-EYE.y})`);
      const ex = cx + EYE.x * r;
      const ey = cy + EYE.y * r;
      const spread = smooth(part(p, 0.81, 0.93));
      const reach = lit === 0 ? 0.01 : 6 * lit + spread * Math.hypot(W, H) * 1.25;
      textLight.setAttribute('cx', String((ex - tx) / s));
      textLight.setAttribute('cy', String((ey - ty) / s));
      textLight.setAttribute('r', String(reach / s));
      discLight.setAttribute('r', String(reach / r));
      const flash = Math.sin(part(p, 0.79, 0.9) * Math.PI);
      place(flare, ex, ey, (Math.min(W, 1100) / 200) * mix(0.3, 1, flash), flash * 0.9);
      place(glow, ex, ey, Math.max(W, H) * mix(0.25, 0.75, spread), Math.max(flash, spread * 0.45));

      root.style.setProperty('--fade', spread.toFixed(3));
      const say = smooth(part(p, 0.9, 0.97));
      line.style.opacity = say.toFixed(3);
      line.style.transform = `translateY(${((1 - say) * 24).toFixed(1)}px)`;
    };

    const tick = () => {
      frame = 0;
      const to = target();
      now = first || still.matches ? to : now + (to - now) * 0.14; // soft, weighted movement
      first = false;
      if (Math.abs(to - now) < 0.0004) now = to;
      draw(now);
      if (now !== to) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const measure = () => {
      W = svg.clientWidth || 1;
      H = svg.clientHeight || 1;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      first = true;
      wake();
    };

    const size = new ResizeObserver(measure);
    size.observe(svg);
    window.addEventListener('scroll', wake, { passive: true });
    still.addEventListener('change', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener('scroll', wake);
      still.removeEventListener('change', measure);
    };
  }, []);

  return (
    <section id="why-us" className={styles.scene} aria-labelledby="goat-title">
      <div ref={track} className={styles.track}>
      <div className={styles.stage}>
        <h2 id="goat-title" className={styles.hidden}>GOAT means Greatest Of All Time</h2>
        <svg ref={svgRef} className={styles.art} aria-hidden="true">
          <defs>
            <radialGradient data-g="textLight" id="gs-text" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">
              <stop offset="0.72" stopColor="#ffffff" />
              <stop offset="1" stopColor="#33404b" />
            </radialGradient>
            <radialGradient data-g="discLight" id="gs-disc" gradientUnits="userSpaceOnUse" cx={EYE.x} cy={EYE.y} r="1">
              <stop offset="0.62" stopColor="#fa4616" />
              <stop offset="0.8" stopColor="#ff8a63" />
              <stop offset="1" stopColor="#5a2214" />
            </radialGradient>
            <linearGradient id="gs-word" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#aab4bd" />
            </linearGradient>
            <radialGradient id="gs-glow">
              <stop offset="0" stopColor="#fa4616" stopOpacity="0.3" />
              <stop offset="0.45" stopColor="#fa4616" stopOpacity="0.07" />
              <stop offset="1" stopColor="#fa4616" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gs-ray">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="gs-mask" maskUnits="userSpaceOnUse" x="-102" y="-102" width="204" height="204">
              <circle r="100" fill="#fff" />
              <g data-g="goat">
                <path d={GOAT} fill="#000" />
                <circle cx={EYE.x} cy={EYE.y} r="16.5" fill="#000" />
              </g>
              <path data-g="eye" d={SPARK} fill="#fff" />
            </mask>
          </defs>
          <g data-g="glow" style={{ opacity: 0 }}><circle r="1" fill="url(#gs-glow)" /></g>
          {WORDS.map((word, i) => (
            <g key={`r${i}`} data-g={`rest${i}`} style={{ opacity: 0 }}><path d={word.rest} fill="url(#gs-word)" /></g>
          ))}
          <g data-g="disc" style={{ opacity: 0 }}>
            <g mask="url(#gs-mask)"><circle r="100" fill="url(#gs-disc)" /></g>
          </g>
          <g data-g="solutions" style={{ opacity: 0 }}><path d={SOLUTIONS} fill="url(#gs-text)" /></g>
          {WORDS.map((word, i) => (
            <g key={`l${i}`} data-g={`letter${i}`} style={{ opacity: 0 }}>
              <path d={word.letter} fill="url(#gs-text)" />
              <path data-g={`colour${i}`} d={word.letter} fill="#fa4616" />
            </g>
          ))}
          <g data-g="flare" style={{ opacity: 0 }}>
            <rect x="-100" y="-0.35" width="200" height="0.7" fill="url(#gs-ray)" />
            <g transform="rotate(90) scale(0.4 1)"><rect x="-100" y="-0.35" width="200" height="0.7" fill="url(#gs-ray)" /></g>
          </g>
        </svg>
        <p data-line className={styles.line}>The standard we want for your business.</p>
      </div>
      </div>
      <ul className={styles.points}>
        <li><h3>One team.</h3><p>Development, AI, design and marketing work together, so you explain your idea once.</p></li>
        <li><h3>Clear from the start.</h3><p>You know the scope, the price and the timeline before work begins.</p></li>
        <li><h3>With you after launch.</h3><p>We fix, improve and grow what we build.</p></li>
      </ul>
    </section>
  );
}
```

`GoatScene.module.css`

```css
.scene { position: relative; background: #0b1116; color: #fff; }
.stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
/* scroll distance of the scene: the taller, the slower it plays */
.track { height: 480vh; }
.art { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
/* lets the light fade out before the next block */
.stage::after { content: ''; position: absolute; inset: auto 0 0; height: 30%; background: linear-gradient(rgb(11 17 22 / 0), #0b1116); pointer-events: none; opacity: var(--fade, 0); }
.line {
  z-index: 1;
  position: absolute; left: 50%; bottom: 15%; translate: -50% 0; width: min(88%, 900px); margin: 0;
  text-align: center; text-wrap: balance; font-weight: 500; font-size: clamp(22px, 2.6vw, 40px); line-height: 1.2; letter-spacing: -0.01em;
  opacity: 0;
}
.points {
  position: relative; list-style: none; padding: 24px clamp(20px, 6vw, 96px) clamp(80px, 11vw, 160px); margin: 0 auto; max-width: 1440px;
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(28px, 4vw, 72px);
}
.points li { border-top: 1px solid rgb(255 255 255 / 0.2); padding-top: 28px; }
.points h3 { margin: 0 0 12px; font-size: clamp(22px, 2vw, 30px); font-weight: 600; line-height: 1.15; }
.points p { margin: 0; font-size: 17px; line-height: 1.55; color: #aeb8c1; max-width: 34ch; }
.hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 767px) {
  .points { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .line { bottom: 17%; }
}
@media (prefers-reduced-motion: reduce) {
  .track { height: auto; }
}
```
