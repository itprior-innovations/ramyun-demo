// RAMYUN - tunable hero frame-sequence config (engine approach shared with NOCTIS)
const CONFIG = {
  frames: {
    hero: { count: 150, path: 'assets/frames/hero/frame_%04d.webp', mobilePath: 'assets/frames/hero-mobile/frame_%04d.webp' }
  },
  heroHeight: { desktop: '520vh', mobile: '460vh' },
  ease: 0.15,                 // frame easing per animation frame (NOCTIS uses 0.15)
  bg: '#0b0706',              // must equal the frame background colour
  // text beats as progress ranges, matching the order the parts land
  beats: [
    { from: 0.00, to: 0.30 },  // bowl + broth
    { from: 0.30, to: 0.47 },  // noodle + chashu
    { from: 0.47, to: 0.68 },  // egg + scallion
    { from: 0.68, to: 1.00 }   // nori + finish
  ]
};
