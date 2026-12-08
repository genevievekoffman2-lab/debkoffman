// installations.ts
// The list of Deb's installations, booths, and events. This one list drives:
//   - the grid on /art/installations
//   - one page per entry at /art/installations/<slug>
// To add one, add an entry here. The order here is the order on the site.
//
// Images live in src/assets/images/her-art/booths/ (any folder under src/assets/ works).
//
// COVER IMAGE (the card on the grid page):
//   1. put the file in the folder, e.g. complaint-t.jpg
//   2. import it at the top:  import ComplaintBoothImg from '../assets/images/her-art/booths/complaint-t.jpg';
import complaintMartyImg from '../assets/images/her-art/booths/complaint-marty-800.jpg';
import doorsImg from '../assets/images/her-art/booths/doors.jpg';
import makeRoomForWhatYouNeedImg from '../assets/images/products/prints/make-room-for-what-you-need.jpg';
//   3. set it on the entry:   image: ComplaintBoothImg, imageAlt: '...',
//
// GALLERY PHOTOS (shown on the entry's own page, in this order):
//   1. put the file in the folder and import it at the top, as above
//   2. add it to the entry's `photos` list:
//        photos: [
//          { src: ComplaintBoothImg, alt: 'What the photo shows' },
//          { src: complaintMartyImg, alt: '...', caption: 'Optional text under the photo' },
//        ],
//   The cover image isn't added to the gallery automatically; list it in `photos` too if you want it there.

import type { ImageMetadata } from 'astro';
import ComplaintBoothImg from '../assets/images/her-art/booths/complaint-t.jpg';
import SingYourHeartOutImg from '../assets/images/her-art/booths/sing-800.jpg';
import SingYourHeartOut_MartyImg from '../assets/images/her-art/booths/sing-mart-800.jpg';
import WhisperWishImg from '../assets/images/her-art/booths/whisper-300dpi.jpg';
import WhisperWish_MartyImg from '../assets/images/her-art/booths/whisper-mart.jpg';
import SignsImg from '../assets/images/her-art/booths/signs-800.jpg';
import MagicLampGroupImg from '../assets/images/her-art/booths/magic-lamp-group.jpg';
import MakeRoomImg from '../assets/images/her-art/booths/room-for-all-you-need.jpg';
import MakeRoomPrintImg from '../assets/images/products/prints/make-room-for-what-you-need.jpg';
import DoorDoorwayImg from '../assets/images/bubbles/door-doorway.jpg';
import MagicLampLitImg from '../assets/images/installations/magiclamp/lamp-lit.jpeg';
import MagicLampBookImg from '../assets/images/products/books/the-magic-lamp-cover.jpg'; // same image as the the-magic-lamp book product
import MagicGroupImg from '../assets/images/installations/magiclamp/magic-group.jpg';
import MagicDadDebImg from '../assets/images/installations/magiclamp/magic-dad-deb.jpg';
import MagicKimImg from '../assets/images/installations/magiclamp/magic-kim-72.jpg';
import MagicDouglas from '../assets/images/installations/magiclamp/magic-douglas-yay-72.jpg';

/** One photo in an entry's gallery. */
export interface InstallationPhoto {
	/** The imported image. */
	src: ImageMetadata;
	/** Describes the photo for screen readers. */
	alt: string;
	/** Optional text shown under the photo. */
	caption?: string;
}

/** A floating ArtBubble shown on the entry's page (see src/components/ArtBubble.astro). */
export interface InstallationBubble {
	/** Image in the floating circle in the corner. */
	bubbleImage: ImageMetadata;
	/** Image in the card that opens when the bubble is clicked. Can be the same as bubbleImage. */
	cardImage: ImageMetadata;
	/** Short line, e.g. "Order this print". */
	text: string;
	/** Where the bubble's link goes. */
	href: string;
}

/** What kind of piece this is. */
export type InstallationKind = 'booth' | 'installation' | 'event';

/** One photo in a PhotoGallery (src/components/PhotoGallery.astro). */
export interface PhotoGalleryPhoto {
	/** The imported image. Optional: without it, a dashed "[Photo]" placeholder box shows. */
	image?: ImageMetadata;
	/** Describes the photo for screen readers. */
	alt: string;
	/** Optional small text under the photo (also shown in the overlay). */
	caption?: string;
}

/** A small photo gallery with intro text (src/components/PhotoGallery.astro). */
export interface PhotoGalleryData {
	/** Intro text above the photos: one string, or an array of strings (one per paragraph). */
	description?: string | string[];
	photos: PhotoGalleryPhoto[];
}

export interface Installation {
	/** URL-friendly id: lowercase, words joined by dashes. Becomes /art/installations/<slug>. */
	slug: string;
	/** The name shown on the site. */
	title: string;
	/** Booth, installation, or event. */
	kind: InstallationKind;
	/** A short description: one string, or an array of strings (one per paragraph). */
	description: string | string[];
	/** Cover image, imported from src/assets/images/installations/. Optional. */
	image?: ImageMetadata;
	/** Describes the image for screen readers. Leave empty if the title says it all. */
	imageAlt?: string;
	/** Photos shown on the entry's own page. Optional; without it the page shows a placeholder. */
	photos?: InstallationPhoto[];
	/** Optional floating "art bubble" in the bottom-right corner of the entry's page. */
	bubble?: InstallationBubble;
	/** Optional YouTube video, shown below the description (see
	 *  src/components/YouTubeEmbed.astro). Same shape as a series' video:
	 *  youtubeId is the part after "v=" in the YouTube link; title describes the
	 *  video for screen readers. */
	video?: { youtubeId: string; title: string };
	/** Optional photo gallery with intro text, shown below the video. */
	gallery?: PhotoGalleryData;
}

export const installations: Installation[] = [
	{
		slug: 'magic-lamp-book-launch',
		title: 'Magic Lamp Book Launch',
		kind: 'event',
		description: [  
			'The Magic Lamp, a book about the power of our imagination and the value of all our feelings, written and illustrated by Deb Koffman.  Published by Bellastoria Press.',
			'This is a video of Deb Koffman reading the book',
		],
		image: MagicLampGroupImg,
		imageAlt: 'A group of friends at the Magic Lamp book launch',
		video: {
			youtubeId: 'FuFxJ51NS-g',
			title: 'The Magic Lamp – Deb Koffman',
		},
		bubble: {
			bubbleImage: MagicLampLitImg, // Deb's lit lamp drawing in the round bubble; the book cover shows in the card
			cardImage: MagicLampBookImg,
			text: 'Order The Magic Lamp book',
			href: '/shop/books#the-magic-lamp',
		},
		// Placeholders: add `image: someImport` to a photo to replace its "[Photo]" box.
		gallery: {
			description: 'Deb Koffmans Book Launch was in 2015 at her Artspace in Housatonic Massachusetts.  With a delightful line up of characters from the book!!!',
			photos: [
				{ image: MagicDadDebImg, alt: 'Deb and her father, Richard' },
				{ image: MagicDouglas, alt: 'Douglas Magic'},
				{ image: MagicGroupImg, alt: 'Group Photo' },
				{ image: MagicKimImg, alt: 'Kim Magic'  }, 
			],
		},
	},
	{
		slug: 'sing-your-heart-out-booth',
		title: 'Sing Your Heart Out Booth',
		kind: 'booth',
		image: SingYourHeartOutImg,
		imageAlt: 'Debs Sing Your Heart out Booth',
		description: 'Everybody needs a safe place to just sing their heart out….I made this out of a recycled refrigerator box and acrylic paint.  I displayed booth in gallery, people had fun singing from the inside and out.',
		photos: [
			{
				src: SingYourHeartOut_MartyImg,
				alt: 'Sing your heart out Booth with Marty',
			}, 
		],
	},
	{ //TODO point the bubble at the real Signs of Well-Being print once it's in products.ts
		slug: 'signs-of-well-being',
		title: 'Signs of Well-Being Installation',
		kind: 'installation',
		description: [ 
			'I need to hear, and see words that encourage my well-being, lift my spirits and open my heart.  These do that for me. I made them big so they would fill the space around me and I could hear them LOUD AND CLEAR.',
			'There are other words I hear (inside and outside myself) that aren’t so encouraging.  I know they only encourage suffering because  they deaden me, make me feel depressed, anxious, worthless, ‘stupid’.   I don’t need to hear them any bigger or louder, but I do find it useful to feel, and see the difference between them.',
			'The interesting thing is that I have a choice which words to pay attention to.  There are people and places and voices that support my well-being.  It seems  essential to surround myself with those voices. You can order this print as a reminder for your well-being.',
		],
		image: SignsImg,
		imageAlt: 'Debs Signs of well being',
		bubble: {
			bubbleImage: SignsImg,
			cardImage: SignsImg,
			text: 'Order this print',
			href: '/shop/prints#print-sit-with-it-all', // placeholder print for now
		},
		// photos: [
		// 	{
		// 		src: SingYourHeartOut_MartyImg,
		// 		alt: 'Sing your heart out Booth with Marty',
		// 	}, 
		// ],
	},
	{
		slug: 'whisper-your-wish-booth',
		title: 'Whisper Your Wish Booth',
		kind: 'booth',
		description: 'Whisper your wish…and then set it free.  This is my brother, Marty, demonstrating how the booth works.',
		image: WhisperWishImg,
		imageAlt: 'debs whisper wish booth',
		photos: [
			{
				src: WhisperWish_MartyImg,
				alt: 'Whisper Wish Booth with Marty',
			}, 
		],
	},
	{
		slug: 'complaint-booth',
		title: 'Complaint Booth',
		kind: 'booth',
		description: 'I think it’s so important to have a safe place to complain. Something miraculous happens when I complain consciously…I discover what I really need.  Then I can ask for it.  This is my brother Marty(who never complains! trying out the complaint booth).  Made from a recycled refrigerator box and acrylic paint.',
		image: ComplaintBoothImg,
		imageAlt: 'Debs Complaint Booth',
		photos: [
			{
				src: ComplaintBoothImg,
				alt: 'The Complaint Booth: a tall painted booth reading "Voice your complaints here. No limit to how much you can complain," with a side panel offering a free "Master Complainer" T-shirt if you complain enough.',
			},
			{
				src: complaintMartyImg,
				alt: 'A man leans into the Complaint Booth window, with a speech bubble saying "there is so much wrong here, this is wrong, that is wrong, its all just wrong."',
			},
		],
	},
	{
		slug: 'make-room-for-all-you-need',
		title: 'Make Room for All You Need Installation',
		kind: 'installation',
		description: [
			'These doors are a reminder that my feelings  and needs matter.  I need a space, a place, time to be with them, experience them.',
			'Anger is as valuable as dreaming, as valuable as making mistakes, as valuable as not knowing.  Being with them shows me what they have to offer me.  They each serve me in some way.',
			'I can’t always be ‘perfect’ and ‘certain’ and ‘happy’.  For me, being a functional, resourceful, creative human being means accepting, respecting, making room for all parts of me.',
			'These doors are part of larger installation of 15 doors that I photographed and photoshopped so I could put it in this context'
		],
		image: MakeRoomImg,
		imageAlt: 'Debs Make Room for All You Need installation',
		bubble: {
			bubbleImage: DoorDoorwayImg,
			cardImage: MakeRoomPrintImg,
			text: 'Order this print',
			href: '/shop/prints#print-make-room-for-all-you-need',
		},
		photos: [
			{
				src: makeRoomForWhatYouNeedImg,
				alt: 'make room for what you need print',
			},
			{
				src: doorsImg,
				alt: 'colorful door paintings',
			},
		],
	},
];
