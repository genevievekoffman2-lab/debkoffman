// headstones.ts
// Deb's painted headstones in the graveyard photo
// (src/assets/images/series/headstones/graveyard.jpg, 1200x798).
// Shown on /art/series/headstones by src/components/Graveyard.astro.
//
// box: the clickable area for each headstone, as PERCENTAGES of the photo,
//      so it stays on the headstone at any screen size.
// image: file name of the headstone's close-up, shown in the overlay
//        (in src/assets/images/series/headstones/, e.g. "boredom-headstone.jpg").
// text: the words on the headstone, for screen readers and as a caption.

export interface Headstone {
  id: string;
  text: string;
  box: { left: number; top: number; width: number; height: number };
  /** File name of the close-up in src/assets/images/series/headstones/. */
  image: string;
}

export const headstones: Headstone[] = [
  {
    id: "she-died-of-boredom",
    image: "boredom-headstone.jpg",
    text: "She died of boredom",
    box: { left: 4.8, top: 27.3, width: 9.5, height: 16.2 },
  },
  {
    id: "lady-pink-tulips",
    image: "lady-tulips-headstone.jpg",
    text: "Here lies a lady who painted pink tulips, loved peppermint patties and sang to the birds",
    box: { left: 14.4, top: 38.6, width: 22.2, height: 61.4 },
  },
  {
    id: "guy-saw-beautiful-things",
    image: "guywholaughed-headstone.jpg",
    text: "Here lies a guy who saw beautiful things, followed his heart, cherished ordinary moments, laughed at his own jokes",
    box: { left: 38.2, top: 33.8, width: 15.7, height: 36.1 },
  },
  {
    id: "lived-for-blessings",
    image: "blessings-headstone.jpg",
    text: "He lived for blessings in disguise",
    box: { left: 62.3, top: 25.1, width: 12.8, height: 28.2 },
  },
  {
    id: "she-lived-in-her-own-world",
    image: "own-world-headstone.jpeg",
    text: "She lived in her own world",
    box: { left: 82.8, top: 47.1, width: 17.2, height: 48.1 },
  },
];
