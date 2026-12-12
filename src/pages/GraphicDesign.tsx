import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import type { StripImage } from '../components/ImageStrip';
import shootingEdgeCover from '../assets/Editorial_shooting_edge_cover.jpg';
import shootingEdgeBookFront from '../assets/Editorial_shooting_edge_book_front.jpg';
import shootingEdgeBookBack from '../assets/Editorial_shooting_edge_book_back.jpg';
import cioHome from '../assets/Editorial_cio_home.jpg';
import cioHomeFull from '../assets/Editorial_cio_home_full.jpg';
import cioHomeTablet from '../assets/Editorial_cio_home_tablet.jpg';
import cioHomeTabletFull from '../assets/Editorial_cio_home_tablet_full.jpg';
import cioArticle from '../assets/Editorial_cio_article.jpg';
import cioArticleFull from '../assets/Editorial_cio_article_full.jpg';
// Co-branded landing pages Ryan designed for PCWorld's sponsors (2013): the
// top of each page here, the whole page in the lightbox.
import cobrandQualcomm from '../assets/Editorial_cobrand_qualcomm.jpg';
import cobrandQualcommFull from '../assets/IDG_qc_page_full.jpg';
import cobrandWd from '../assets/Editorial_cobrand_wd.jpg';
import cobrandWdFull from '../assets/IDG_wd_hub_full.jpg';
import amrevSquare from '../assets/Social_amrev250_square.jpg';
import amrevFrame1 from '../assets/Social_amrev250_frame_1.jpg';
import amrevFrame2 from '../assets/Social_amrev250_frame_2.jpg';
import amrevFrame3 from '../assets/Social_amrev250_frame_3.jpg';
import amrevFrame4 from '../assets/Social_amrev250_frame_4.jpg';
import amrevFrame5 from '../assets/Social_amrev250_frame_5.jpg';
import amrevEventbrite from '../assets/Social_amrev250_eventbrite.jpg';
import amrevFlyer from '../assets/Social_amrev250_flyer.jpg';
import weddingFlatOutside from '../assets/Ephemera_wedding_flat_outside.jpg';
import weddingFlatOutsideFramed from '../assets/Ephemera_wedding_flat_outside_framed.jpg';
import weddingFlatInside from '../assets/Ephemera_wedding_flat_inside.jpg';
import weddingFlatInsideFramed from '../assets/Ephemera_wedding_flat_inside_framed.jpg';
import weddingFoldedOutside from '../assets/Ephemera_wedding_folded_outside.jpg';
import weddingFoldedInside from '../assets/Ephemera_wedding_folded_inside.jpg';
import alchimiaLogo from '../assets/Ephemera_alchimia_logo.jpg';
import alchimiaLogoReversed from '../assets/Ephemera_alchimia_logo_reversed.jpg';
import alchimiaMark from '../assets/Ephemera_alchimia_mark.jpg';
import alchimiaCurls from '../assets/Ephemera_alchimia_curls.jpg';
import alchimiaPackaging from '../assets/Ephemera_alchimia_box_card.jpg';
import posterRitaMarquez from '../assets/Poster_rita_marquez.jpg';
import posterYaldaNight from '../assets/Poster_yalda_night.jpg';
import posterYaldaNightFlag from '../assets/Poster_yalda_night_flag.jpg';
import posterYaldaNightWhite from '../assets/Poster_yalda_night_white.jpg';
import posterMidsummerMeadows from '../assets/Poster_midsummer_meadows.jpg';
import posterLivingNewEconomy from '../assets/Poster_living_new_economy.jpg';
import posterLneDirectionPhoto from '../assets/Poster_lne_direction_photo.jpg';
import posterLneDirectionMap from '../assets/Poster_lne_direction_map.jpg';
import posterAllCitizensMust from '../assets/Poster_all_citizens_must.jpg';

// The graphic design pages: Editorial, Posters, Ephemera and Campaigns. Each
// is one gallery section — a short introduction beside a strip of work that runs from
// the section's top out to the window edge, scrolled and navigated sideways. Pieces are mostly portrait but can be any
// shape (aspect: width ÷ height).

interface GalleryPage {
  id: string;
  title: string;
  intro: string;
  pieces: StripImage[];
}

const PORTRAIT = 3 / 4;

export const GALLERY_PAGES: Record<'editorial' | 'posters' | 'ephemera' | 'campaigns', GalleryPage> = {
  editorial: {
    id: 'editorial',
    // A break allowed after the slash (a zero-width space): as one word it's
    // wider than the text column.
    title: 'Editorial/\u200Blanding pages',
    intro:
      'Design for publishers, in print and online: the sites and campaign pages of editorial brands like CIO.com and PCWorld, and books. Scroll sideways through the work.',
    pieces: [
      // The web pages are far taller than the strip: it shows each one's
      // top, and the lightbox the whole page, to scroll down.
      {
        src: cioHome,
        fullSrc: cioHomeFull,
        label: 'CIO.com home',
        alt: 'Design for the CIO.com home page: a red masthead over a grid of lead stories, then news, trending authors, video and more, down a long page.',
        aspect: PORTRAIT,
        caption: 'Home page redesign for CIO.com, at desktop width.',
      },
      {
        src: cioHomeTablet,
        fullSrc: cioHomeTabletFull,
        label: 'CIO.com home, tablet',
        alt: 'The CIO.com home page design at tablet width, in portrait: the same stories reflowed into a narrower grid.',
        aspect: PORTRAIT,
        caption: 'The CIO.com home page, responsive, on a tablet in portrait.',
      },
      {
        src: cioArticle,
        fullSrc: cioArticleFull,
        label: 'CIO.com article',
        alt: 'Design for a CIO.com article page: headline, byline and a long column of body text with images, beside a rail of related stories.',
        aspect: PORTRAIT,
        caption: 'Article page for CIO.com.',
      },
      {
        src: cobrandQualcomm,
        fullSrc: cobrandQualcommFull,
        label: 'PCWorld × Qualcomm',
        alt: 'The Power of the Processor, presented by Qualcomm Snapdragon, on PCWorld: a lead video, articles on mobile, and a rail of the sponsor’s red modules.',
        aspect: PORTRAIT,
        caption: 'A cobrand: PCWorld’s landing page for Qualcomm Snapdragon, the sponsor’s red within PCWorld’s design.',
      },
      {
        src: cobrandWd,
        fullSrc: cobrandWdFull,
        label: 'PCWorld × WD',
        alt: 'It’s time for a cloud of your own, presented by WD, on PCWorld: the My Cloud drive, storage articles, a social feed and a blue sweepstakes entry form.',
        aspect: PORTRAIT,
        caption: 'A cobrand on the same template: PCWorld’s landing page for WD, with a sweepstakes.',
      },
      // Then the book: the cover laid flat, and the printed paperback.
      {
        src: shootingEdgeCover,
        label: "America's Shooting Edge",
        alt: "Cover for America's Shooting Edge: A Portrait of the 1990s Constitutional Militias, by Nita Renfrew, laid flat: camouflage trousers on the back, a camouflage jacket on the front, on white.",
        aspect: 3900 / 2700,
        keepHeight: true,
        caption: "Cover for America's Shooting Edge, by Nita Renfrew: back, spine and front.",
      },
      {
        // The printed book, front and back, stacked to the right of the flat cover.
        label: "America's Shooting Edge, the book",
        alt: "America's Shooting Edge as a printed paperback, front and back.",
        aspect: 0.39,
        caption: 'As a paperback, front and back.',
        stack: [
          {
            src: shootingEdgeBookFront,
            label: "America's Shooting Edge, front",
            alt: "America's Shooting Edge as a paperback, standing: the front cover and spine.",
            caption: "America's Shooting Edge as a paperback: the front.",
          },
          {
            src: shootingEdgeBookBack,
            label: "America's Shooting Edge, back",
            alt: "America's Shooting Edge as a paperback, standing: the back cover, with its quotes, and the page edges.",
            caption: "America's Shooting Edge as a paperback: the back.",
          },
        ],
      },
    ],
  },
  posters: {
    id: 'posters',
    title: 'Posters',
    intro:
      'Posters for events, campaigns and causes. Scroll sideways through the work.',
    pieces: [
      {
        src: posterRitaMarquez,
        label: 'Rita Marquez Quartet',
        alt: 'Poster: "Rita, Marquez Quartet at Arrivederci", the singer in halftone purple under a large pink script title.',
        aspect: 11 / 17,
        caption: 'Gig poster for the Rita Marquez Quartet at Arrivederci. 11\u00a0×\u00a017.',
      },
      {
        src: posterYaldaNight,
        label: 'Yalda Night',
        alt: 'Poster for Yalda Night, a new play by Morgan Ludlow: the title on a torn turquoise band across a split pomegranate, its seeds spilled on lace below.',
        aspect: 930 / 1210,
        caption: 'Poster for Yalda Night, a new play by Morgan Ludlow.',
      },
      {
        src: posterYaldaNightFlag,
        label: 'Yalda Night, flag',
        alt: 'Alternate Yalda Night poster: the title in Persian script, filled with stars and stripes, on a dark ground under a red lace border.',
        aspect: 642 / 860,
        caption: 'Yalda Night: an alternate, the Persian title in stars and stripes.',
      },
      {
        src: posterYaldaNightWhite,
        label: 'Yalda Night, white',
        alt: 'Alternate Yalda Night poster: the Persian title in black on white, with butterflies and pomegranate flowers, under a black lace border.',
        aspect: 642 / 860,
        caption: 'Yalda Night: an alternate, in black and white with butterflies.',
      },
      {
        src: posterMidsummerMeadows,
        label: 'An Evening at Midsummer Meadows',
        alt: 'Poster for An Evening at Midsummer Meadows by Morgan Ludlow: a dark, cut-paper forest glowing blue, scattered with tiny colored flowers, the title in lilac.',
        aspect: 3 / 4,
        caption: 'Poster for An Evening at Midsummer Meadows, by Morgan Ludlow.',
      },
      {
        src: posterLivingNewEconomy,
        label: 'Living the New Economy',
        alt: 'Poster: "Living the New Economy, Convergence, Oct. 23–26 in Oakland, CA", a white koru spiral over green-toned photos of speakers.',
        aspect: 3 / 4,
        caption: 'Conference poster for Living the New Economy in Oakland. 18\u00a0×\u00a024.',
      },
      {
        src: posterLneDirectionPhoto,
        label: 'LNE: early direction, photo',
        alt: 'An early direction for the Living the New Economy poster: the koru over a photo of a smiling woman, in an orange frame.',
        aspect: 3 / 4,
        caption: 'An early direction: the koru over a photograph.',
      },
      {
        src: posterLneDirectionMap,
        label: 'LNE: early direction, map',
        alt: 'An early direction for the Living the New Economy poster: the koru over a full-color road map of the Bay Area, in an orange frame.',
        aspect: 3 / 4,
        caption: 'An early direction: the koru over a road map of the Bay.',
      },
      {
        src: posterAllCitizensMust,
        label: 'All Citizens Must',
        alt: 'Poster: a mock public notice, "All citizens must, every where, every day, constantly fiddle with their cell phones", in yellow, magenta and brown blocks.',
        aspect: 11 / 14,
        caption: 'A mock public notice on our phone habits.',
      },
    ],
  },
  ephemera: {
    id: 'ephemera',
    title: 'Brand / Ephemera',
    intro:
      'Brand identities, packaging, invitations and the small printed things in between. Scroll sideways through the work.',
    pieces: [
      {
        src: weddingFlatOutsideFramed,
        fullSrc: weddingFlatOutside,
        label: 'Wedding invitation',
        alt: 'Outside of a trifold wedding invitation in a Vertigo-style poster: a falling couple in silhouette inside an orange and cream spiral, reading "You are cordially invited to the wedding of the century!"',
        aspect: 1.6,
        caption: 'A wedding invitation after Saul Bass’s Vertigo poster: the outside, flat.',
      },
      {
        src: weddingFlatInsideFramed,
        fullSrc: weddingFlatInside,
        label: 'Wedding invitation, inside',
        alt: 'Inside of the wedding invitation, flat: "Starring Christine & Andrew" over a still from Vertigo; the save-the-date and ceremony at Mission Dolores; the reception at the Tonga Room.',
        aspect: 1.6,
        caption: 'The inside, flat: the couple, the ceremony and the reception.',
      },
      {
        label: 'Wedding invitation, folded',
        alt: 'The wedding invitation folded and standing, outside and inside.',
        aspect: 0.73,
        caption: 'Folded, outside and in.',
        stack: [
          {
            src: weddingFoldedOutside,
            label: 'Wedding invitation, folded: outside',
            alt: 'The wedding invitation folded zig-zag and standing, its outside spiral and "wedding of the century" reading across the three panels.',
            caption: 'The invitation folded: the outside.',
          },
          {
            src: weddingFoldedInside,
            label: 'Wedding invitation, folded: inside',
            alt: 'The wedding invitation folded zig-zag and standing, seen from the inside: "Starring Christine & Andrew", the date and ceremony, and the reception.',
            caption: 'The invitation folded: the inside.',
          },
        ],
      },
      {
        // The identity, four pieces in one place: the logo large on the left,
        // reversed top right, the mark and the curls beneath it.
        label: 'Alchimia identity',
        alt: 'Identity for Alchimia, a jewelry maker.',
        aspect: 1.6,
        caption:
          'Identity for Alchimia, a jewelry maker: the hand-drawn logo, its mark and a pattern of curls.',
        stackLayout: 'feature',
        stack: [
          {
            src: alchimiaLogo,
            label: 'Alchimia logo',
            alt: 'The Alchimia logo: a hand-drawn diamond with sparkle lines over the hand-lettered name, in black on white.',
            caption: 'Alchimia: the logo.',
          },
          {
            src: alchimiaLogoReversed,
            label: 'Alchimia logo, reversed',
            alt: 'The Alchimia logo reversed, white on black.',
            caption: 'Alchimia: the logo, reversed.',
          },
          {
            src: alchimiaMark,
            label: 'Alchimia mark',
            alt: 'The Alchimia mark: the hand-drawn diamond alone, in black on warm white.',
            caption: 'Alchimia: the mark.',
          },
          {
            src: alchimiaCurls,
            label: 'Alchimia curls',
            alt: 'A pattern of hand-drawn curls, white on black.',
            caption: 'Alchimia: a pattern of hand-drawn curls.',
          },
        ],
      },
      {
        src: alchimiaPackaging,
        label: 'Alchimia packaging',
        alt: 'Alchimia packaging: a black lidded jewelry box with the white diamond logo, a white card with the logo in black lying in front of it.',
        aspect: 1.25,
        caption: 'Alchimia: the jewelry box and a card.',
      },
    ],
  },
  campaigns: {
    id: 'campaigns',
    title: 'Campaigns',
    intro:
      'Campaigns across paid social, events and print: one idea carried through every format. The American Revolution at 250, for Sublation Media: a halftoned drum and a serif title in the Revolution’s red and blue, flexing from a single post to a carousel, an event banner and a printed flyer. Scroll sideways through the work.',
    pieces: [
      {
        src: amrevSquare,
        label: 'Social post',
        alt: 'Square social post: the title, The American Revolution at 250, its meaning, legacy and future, in red and blue serif type beside a halftoned red drum, with the date and venue: Sunday, June 21, Ideal Glass Studios, 9 W 8th St.',
        aspect: 1,
        caption: 'Social post (Instagram and Facebook): the full day at a glance, three panels with times and speakers.',
      },
      {
        src: amrevFrame1,
        label: 'Carousel',
        alt: 'A five-frame portrait carousel: the title and a halftoned drum that runs across the first two frames, then one frame for each panel question.',
        aspect: 1080 / 1350,
        frames: [
          { src: amrevFrame1, alt: 'Frame 1: the title, The American Revolution at 250, its meaning, legacy and future, beside the halftoned red drum, which runs on into the next frame.' },
          { src: amrevFrame2, overlap: 3, alt: 'Frame 2: the rest of the drum, behind the first panel, 10am to 12pm: Is the American Revolution liberal? And if so, how? with its speakers.' },
          { src: amrevFrame3, alt: 'Frame 3: the second panel, 12:30 to 2:30pm: Is America a Republic? with its speakers.' },
          { src: amrevFrame4, alt: 'Frame 4: the third panel, 3 to 5pm: What is the meaning of 1776? And its Constitution today? with its speakers.' },
          { src: amrevFrame5, alt: 'Frame 5: the halftoned drum on its own, with the date and venue: Sunday, June 21, Ideal Glass Studios, 9 W 8th St.' },
        ],
        caption: 'A five-frame carousel: the drum runs across the first two frames as you swipe, then one frame per panel.',
      },
      {
        src: amrevEventbrite,
        label: 'Event banner',
        alt: 'Wide event banner: the title set in red and blue serif type on the left, the halftoned drum cropped at the right edge, with the date and venue beneath.',
        aspect: 2,
        caption: 'Eventbrite banner, the same system at a wide crop.',
      },
      {
        src: amrevFlyer,
        label: 'Flyer',
        alt: 'Letter-size flyer: the halftoned drum fills the page behind the title, with a large 250, the date and venue, and the three panels with their speakers.',
        aspect: 1300 / 1682,
        caption: 'Printed flyer: the drum blown up to fill the page, the halftone dots becoming the texture.',
      },
    ],
  },
};

const galleryPanel = (label: string, title: string, intro: string, stripId: string, pieces: StripImage[]) => ({
  sectionLabel: label,
  heading: title,
  content: <p>{intro}</p>,
  imageSlot: {
    type: 'strip' as const,
    id: stripId,
    images: pieces,
    wheelScrolls: true,
    outlined: true,
    lightbox: true,
  },
  layout: 'gallery' as const,
});

export const GraphicDesignPage = ({ page }: { page: GalleryPage }) => (
  <ProjectHorizontalLayout
    panels={[galleryPanel('Graphic design', page.title, page.intro, `gd-${page.id}`, page.pieces)]}
  />
);
