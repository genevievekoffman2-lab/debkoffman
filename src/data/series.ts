// series.ts
// The list of Deb's cartoon series. This one list drives:
//   - the grid on /art/series
//   - one page per series at /art/series/<slug>
// To add a series, add an entry here. The order here is the order on the site.
//
// To add an image later:
//   1. put the file in src/assets/images/series/, e.g. headstones.jpg
//   2. import it at the top:  import headstonesImg from '../assets/images/series/headstones.jpg';
//   3. set it on the entry:   image: headstonesImg,

import type { ImageMetadata } from 'astro';
import type { InstallationBubble } from './installations'; // same bubble shape as installations
import headstoneImg from '../assets/images/series/lady-tulips.png';
import courageImg from '../assets/images/series/courage-bcard.jpg';
import breastImg from '../assets/images/series/breasts-arms-800.jpg';
import { sittingBuddhasPhotos } from './galleries/sitting-buddhas';
import sittingBuddhasExhibitImg from '../assets/images/series/sitting-buddhas/sittingbuddhas-exhibit.jpg';
import sittingBuddhasCardImg from '../assets/images/series/sitting-buddhas/all.jpg';
import oneWayCoverImg from '../assets/images/series/one-way-or-another/one-way-cover.jpg';
import oneWayDebbieImg from '../assets/images/series/one-way-or-another/one-way-deb.jpg';
import noOneWayImg from '../assets/images/series/one-way-or-another/no-one-way.jpg';
import wheelCoverImg from '../assets/images/series/wheel/wheel-blue.jpg';
import yellowWheelImg from '../assets/images/series/wheel/wheel-yellow.jpg';
import momentsCover from '../assets/images/series/just-a-moment/moments-cover.jpg';
import ronnieMomentsImg from '../assets/images/series/just-a-moment/moments-ronnie-400.jpg';
import reneeMomentsImg from '../assets/images/series/just-a-moment/moments-renee-400.jpg';
import larryMomentsImg from '../assets/images/series/just-a-moment/moments-larry-400.jpg';
import collectedMomentsPrintImg from '../assets/images/products/prints/collected-moments.jpg';
import headstonesPrintImg from '../assets/images/series/headstones/headstones-print.jpg'; // same image as the print-headstones product
import stareItsNiceCoverImg from '../assets/images/products/books/dontstareCover.jpg'; // same image as the stare-its-nice book product
import stackedBoxes from '../assets/images/series/food-for-soul/stacked-boxes.jpg';

/** One photo in a series' photo grid (PhotoGrid). */
export interface GalleryPhoto {
	/** The image, imported from src/assets/images/. */
	src: ImageMetadata;
	/** Describes the photo for screen readers. Required: say what's in it. */
	alt: string;
}

export interface Series {
	/** URL-friendly id: lowercase, words joined by dashes. Becomes /art/series/<slug>. */
	slug: string;
	/** The name shown on the site. */
	title: string;
	/** A short description of the series: one string, or an array of strings (one per paragraph). */
	description: string | string[];
	/** Cover image, imported from src/assets/images/series/. Optional. */
	image?: ImageMetadata;
	/** Describes the image for screen readers. Leave empty if the title says it all. */
	imageAlt?: string;
	/** Photos for the full-width grid on this series' page. Optional: without it, the
	 *  page shows a "[Pieces in this series go here]" placeholder. Keep each series'
	 *  list in its own file in src/data/galleries/. */
	photos?: GalleryPhoto[];
	/** Photo shown to the right of the description, uncropped, no taller than about
	 *  4 lines of text. The row spans the full screen width. Optional: without it,
	 *  the description is centered on its own. */
	introImage?: ImageMetadata;
	/** Describes the intro photo for screen readers. */
	introImageAlt?: string;
	/** Optional floating "art bubble" in the bottom-right corner of the series' page
	 *  (see src/components/ArtBubble.astro). Same fields as an installation's bubble:
	 *  { bubbleImage, cardImage, text, href }. */
	bubble?: InstallationBubble;
	/** Optional list of product ids (from src/data/products.ts), in the order to
	 *  show them. Shown as "Find these in the shop" text links on the series'
	 *  page (for now, only on Food for the Soul). A wrong id stops the build. */
	relatedProducts?: string[];
	/** Optional YouTube video, shown below the description (see
	 *  src/components/YouTubeEmbed.astro). youtubeId is the part after "v=" in the
	 *  YouTube link; title describes the video for screen readers. */
	video?: { youtubeId: string; title: string };
}

export const series: Series[] = [
	{
		slug: 'headstones',
		title: 'Headstones',
		description: 'I have often thought about death and how I want to live my life.   What really matters?  What nourishes my heart and soul?  This series made me laugh, and some of the headstones touched my heart.  They are made of cardboard, and the ones placed in the graveyard are photoshopped in.',
		image: headstoneImg,
		bubble: {
			bubbleImage: headstonesPrintImg,
			cardImage: headstonesPrintImg,
			text: 'Order the Headstones print',
			href: '/shop/prints#print-headstones',
		},
	},
	{
		slug: 'food-for-the-soul',
		title: 'Food for the Soul',
		description: [
			'I often see the world…people, places, situations, filled with anger, violence, resentment, fear.  I noticed that as I was seeing and hearing these qualities I was influenced by them, and becoming angry, resentful, afraid.',
			'I was feeling more and more depressed with this view and thought “wow, this isn’t working”, so my artist self kicked in…',
			'I wondered what the world be like if it were filled with joy and love and kindness and patience.',
			'I imagined that as I observed these qualities, I would be nourished by them.   And as I was nourished by them, I would become more joyful, loving, kind and patient.',
			'The practice of filling my life, body and mind with what feeds my soul seems a useful and good thing for me and for the world I live in.',
			'I can fill myself with anger, worry, fear, judgments or I can choose humor, humility, respect, love. What I fill my mind, my body, my life with is my choice.',
			'There are several prints that offer instant joy and clarity!'
		],
		image: stackedBoxes,
		relatedProducts: [
			'print-instant-clarity',
			'print-instant-compassion',
			'print-instant-joy',
			'print-instant-courage',
			'print-food-for-the-soul',
		],
	},
	{
		slug: 'wheel',
		title: 'Wheel',
		description: [
			'I always have a choice.',
			'Made of plywood and acrylic paint, really spins!  Approx 2’x2’ish - more details coming soon'
		],
		image: wheelCoverImg,
		photos: [
			{
				src: yellowWheelImg,
				alt: 'yellow wheel',
			},
			{
				src: wheelCoverImg,
				alt: 'blue wheel',
			},
		]
	},
	{
		slug: 'sitting-buddhas',
		title: 'Sitting Buddhas',
		description: 'This cardboard installation of sitting buddhas speaks to my need to remember that I can simply sit with my feelings.  Hold them, be with them, not judge them.  They are all equal, no one better or worse.  Just different.  All worth experiencing.',
		photos: sittingBuddhasPhotos,
		image: sittingBuddhasCardImg,
		imageAlt: 'Painted cardboard sitting buddha holding several feeling signs at once: Anger, Love, and Comfort',
		introImage: sittingBuddhasExhibitImg,
		introImageAlt: 'Four Sitting Buddha paintings hanging in a gallery, holding signs that read "Desire," "Love," "Pain," and "Doubt"',
	},
	{
		slug: 'one-way-or-another',
		title: 'One Way or Another',
		description: [
			'There are so many ways to respond to life…to thoughts, behaviors, feelings, words.',
			'Why do we choose just one way?  And which way should we choose???   The right way? The best way? A different way? The easy way?  A difficult way?  My mother’s way?  My way?  Your way?  No way?',
			'This cardboard installation can be arranged and rearranged in any number of ways!',
		],
		photos: [
			{
				src: oneWayDebbieImg,
				alt: 'Deb with her One way or another exhibit',
			},
			{
				src: noOneWayImg,
				alt: 'No one way image',
			},
		],
		image: oneWayCoverImg,
	},
	{
		slug: 'love-your-body',
		title: 'Love Your Body',
		description: 'These cardboard costumes (and accompanying song) became a little performance piece.  These are my friends from my authentic movement womens group.  You can watch the youtube video.  You can also see more pictures in my Don’t Stare Its Not Nice book.',
		image: breastImg,
		imageAlt: 'Deb and friends with breast art',
		video: {
			youtubeId: '_-8HO32gNuY',
			title: 'Love Your Body – Deb Koffman',
		},
		bubble: {
			bubbleImage: stareItsNiceCoverImg,
			cardImage: stareItsNiceCoverImg,
			text: 'See more in the Stare Its Nice book',
			href: '/shop/books#stare-its-nice',
		},
	},
	{
		slug: 'just-a-moment',
		title: 'Just a Moment',
		description: [ 
			'This cardboard and acrylic piece is a reminder that every moment is precious, interesting, worth feeling, worth knowing.  The  sad, painful, difficult ones as well as the funny, sweet, remarkable moments.',
			'These are performers at IWOW having their unique moments!',
		],
		photos: [
			{
				src: larryMomentsImg,
				alt: 'Larry moments',
			},
			{
				src: reneeMomentsImg,
				alt: 'Renee moments',
			},
			{
				src: ronnieMomentsImg,
				alt: 'Ronnie moments'
			},
		],
		image: momentsCover,
		bubble: {
			bubbleImage: collectedMomentsPrintImg,
			cardImage: collectedMomentsPrintImg,
			text: 'Order the Collected Moments print',
			href: '/shop/prints#print-collected-moments',
		},
	},
];
