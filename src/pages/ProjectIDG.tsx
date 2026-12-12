// Set aside for now (not routed): the broader IDG case study, kept to come
// back to. Its co-branded landing pages are now in the Editorial gallery.
import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import { ImageStripNav } from '../components/ImageStrip';
import type { StripImage } from '../components/ImageStrip';
import { LaptopFinder } from '../components/LaptopFinder';
// From Ryan's Photoshop comps and exports, 2013–14. The tall pages show their
// top in the strip and the whole page in the lightbox.
import wdHub from '../assets/IDG_wd_hub.jpg';
import wdHubFull from '../assets/IDG_wd_hub_full.jpg';
import deals from '../assets/IDG_deals.jpg';
import giftPcw from '../assets/IDG_gift_pcw.jpg';
import giftMcw from '../assets/IDG_gift_mcw.jpg';
import catBefore from '../assets/IDG_cat_before.jpg';
import catBeforeFull from '../assets/IDG_cat_before_full.jpg';
import catAfter from '../assets/IDG_cat_after.jpg';
import catAfterFull from '../assets/IDG_cat_after_full.jpg';
import flyout from '../assets/IDG_flyout.jpg';
import scoreBeforeAfter from '../assets/IDG_score_before_after.jpg';
import scoreTable from '../assets/IDG_score_table.jpg';
import scoreAccordion from '../assets/IDG_score_accordion.jpg';
import scoreProsCons from '../assets/IDG_score_proscons.jpg';
import topicDesktop from '../assets/IDG_topic_desktop.jpg';
import topicDesktopFull from '../assets/IDG_topic_desktop_full.jpg';
import topicTablet from '../assets/IDG_topic_tablet.jpg';
import topicTabletFull from '../assets/IDG_topic_tablet_full.jpg';
import topicPhone from '../assets/IDG_topic_phone.jpg';
import topicPhoneFull from '../assets/IDG_topic_phone_full.jpg';
import lead1 from '../assets/IDG_lead_1up.jpg';
import lead2 from '../assets/IDG_lead_2up.jpg';
import lead3 from '../assets/IDG_lead_3up.jpg';
import leadCarousel from '../assets/IDG_lead_carousel.jpg';
import leadVideo from '../assets/IDG_lead_video1up.jpg';

// The tops of the tall desktop pages, all cropped to one shape.
const PAGE_TOP = 1400 / 1008;
const LEAD = 1000 / 535;
// The WD hub's top, square: as much of the page as the frame shows legibly,
// down to the whole sweepstakes form.
const WD_TOP = 1;

// The single image's hairline edge, as in the other case studies.
const OUTLINE = 'rgba(212, 212, 212, 0.6)';

// Section 02: a sponsor's campaign hub.
const campaign: StripImage[] = [
  {
    src: wdHub,
    fullSrc: wdHubFull,
    label: 'Campaign hub',
    aspect: WD_TOP,
    alt: 'A PCWorld page presented by WD: the headline It’s time for a cloud of your own, a WD My Cloud drive, storage articles, a social feed and a blue sweepstakes entry form',
    caption: 'The campaign hub: headline, sponsor, articles, social feed and sweepstakes. Tap to see the whole page.',
  },
];

// Section 03: seasonal promotions.
const seasonal: StripImage[] = [
  {
    src: deals,
    label: 'Black Friday',
    aspect: 1400 / 395,
    alt: 'A PCWorld page headed Black Friday and Cyber Monday deals, in heavy black italic type over black and white sunburst stripes, sponsored by LogicBuy',
    caption: 'Black Friday and Cyber Monday deals, sponsored by LogicBuy.',
  },
  {
    src: giftPcw,
    label: 'PCWorld gift',
    aspect: 831 / 539,
    alt: 'PCWorld is the perfect gift for you, your friends, and your family this holiday season! The Digital All-Access Pass, only $19.97 a year, with Get it! and Gift it! buttons',
    caption: 'A holiday ad selling PCWorld’s digital subscription, to keep or to give.',
  },
  {
    src: giftMcw,
    label: 'Macworld gift',
    aspect: 640 / 500,
    alt: 'Macworld Magazine is the perfect gift for you and friends this holiday season! Print and iPad editions, plus a free gift, with a Subscribe now button',
    caption: 'Its Macworld sibling: print and iPad editions, plus a free gift.',
  },
];

// Section 04: the category page and its finder.
const discovery: StripImage[] = [
  {
    src: catBefore,
    fullSrc: catBeforeFull,
    label: 'Before',
    aspect: 1400 / 1204,
    alt: 'The live PCWorld Laptops page before: a large photo, then Find the right laptop as four long lists of links for price, brand, laptop type and screen size',
    caption: 'Before: the live page, its finder four long lists of links.',
  },
  {
    src: catAfter,
    fullSrc: catAfterFull,
    label: 'After',
    aspect: 1400 / 1204,
    alt: 'The redesigned Laptops page: dropdowns beside the heading, a lead buying guide, Find the right laptop as four dropdowns, and related categories as tags',
    caption: 'After: the finder as four dropdowns, with the related categories as tags.',
  },
  {
    content: <LaptopFinder />,
    interactive: true,
    label: 'Try it',
    aspect: 1400 / 720,
    alt: 'A working version of Find the right laptop: dropdowns for price, brand, type and screen size',
    caption: 'The finder, rebuilt in code in 2026 from my original prototype. Try it.',
  },
];

// Section 05: navigation.
const navigation: StripImage[] = [
  {
    src: flyout,
    label: 'Flyout menu',
    aspect: 1400 / 1064,
    alt: 'The PCWorld home page, dimmed, under an open Computers menu listing categories from Accessories to Mice, and the accessories within the first',
    caption: 'The Computers menu, open over the home page: categories, then what’s in each.',
  },
];

// Section 06: product scorecards.
const scorecards: StripImage[] = [
  {
    src: scoreBeforeAfter,
    label: 'Before and after',
    aspect: 1400 / 785,
    alt: 'An InfoWorld scorecard table before and after: products down the side, criteria and their weights along the top, an overall score with stars',
    caption: 'The scorecard table, before and after.',
  },
  {
    src: scoreTable,
    label: 'Table A',
    aspect: 1359 / 642,
    alt: 'Table A: the criteria down the side and the products across the top, for a single product and for several',
    caption: 'Table A, its axes reversed: products side by side, scrolling sideways on a phone.',
  },
  {
    src: scoreAccordion,
    label: 'Accordion',
    aspect: 807 / 861,
    alt: 'Pros and cons as an accordion: one product open, At a glance, Pros and Cons, with the others collapsed below',
    caption: 'The accordion I tried and set aside: one product at a time.',
  },
  {
    src: scoreProsCons,
    label: 'Pros and cons',
    aspect: 1400 / 783,
    alt: 'Pros and cons in two columns, styled for InfoWorld in red and Network World in blue',
    caption: 'Pros and cons in two columns, for InfoWorld and Network World.',
  },
];

// Section 07: the topic page template.
const templates: StripImage[] = [
  {
    src: topicDesktop,
    fullSrc: topicDesktopFull,
    label: 'Desktop',
    aspect: PAGE_TOP,
    alt: 'A Network World topic page for SDN on desktop: three lead stories in color panels, an expert host, then editors’ picks and expert blogs',
    caption: 'A Network World topic page on desktop, numbered for the developers.',
  },
  {
    src: topicTablet,
    fullSrc: topicTabletFull,
    label: 'Tablet',
    aspect: 768 / 1021,
    alt: 'The same topic page on a tablet in portrait, its modules reflowed into a narrower grid',
    caption: 'On a tablet.',
  },
  {
    src: topicPhone,
    fullSrc: topicPhoneFull,
    label: 'Phone',
    aspect: 320 / 570,
    alt: 'The topic page on a phone: the lead story full width under the Network World header',
    caption: 'On a phone.',
  },
  { src: lead1, label: 'One lead', aspect: LEAD, alt: 'The lead area with a single large story', caption: 'Lead layouts: one story,' },
  { src: lead2, label: 'Two', aspect: LEAD, alt: 'The lead area with two stories side by side', caption: 'two,' },
  { src: lead3, label: 'Three', aspect: LEAD, alt: 'The lead area with one large story and two smaller', caption: 'three,' },
  { src: leadCarousel, label: 'Carousel', aspect: LEAD, alt: 'The lead area as a carousel of stories', caption: 'a carousel,' },
  { src: leadVideo, label: 'Video', aspect: LEAD, alt: 'The lead area with a video', caption: 'or a video.' },
];

export const ProjectIDG = () => (
  <ProjectHorizontalLayout
    panels={[
      {
        sectionLabel: '01 / Overview',
        heading: 'Site Creative for PCWorld and IDG',
        content: (
          <>
            <p data-role="subtitle">PCWorld, Macworld, TechHive, Network World and InfoWorld</p>
            <p>
              IDG published some of the best-known technology brands on the web: PCWorld,
              Macworld and TechHive for consumers, and Network World and InfoWorld for IT. Their
              sites served readers deciding what to buy, sponsors running campaigns, and IDG’s
              own subscription offers.
            </p>
            <p>
              I was a UI and visual designer and front-end developer there, taking work from
              wireframe to code. Everything here shipped.
            </p>
            <h3>At a glance</h3>
            <ul>
              <li>
                <span>Role:</span> UI and visual designer, front-end developer
              </li>
              <li>
                <span>Work:</span> campaign landing pages, promotions, category pages,
                navigation, product reviews, templates
              </li>
              <li>
                <span>Brands:</span> PCWorld, Macworld, TechHive, Network World, InfoWorld
              </li>
            </ul>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: wdHub,
          alt: 'A PCWorld campaign page presented by WD: It’s time for a cloud of your own, with articles and a sweepstakes entry form',
          fit: 'contain',
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
      {
        sectionLabel: '02 / Campaign landing page',
        heading: 'A sponsor’s campaign, as a page',
        content: (
          <>
            <p>
              For Western Digital’s personal cloud drive, I designed a sponsored hub on PCWorld:
              a campaign headline, the sponsor’s mark, articles about storage, the brand’s social
              feed and a sweepstakes entry form, all within PCWorld’s own design.
            </p>
            <ImageStripNav id="idg-campaign" images={campaign} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-campaign', images: campaign, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '03 / Seasonal promotions',
        heading: 'Black Friday and the holidays',
        content: (
          <>
            <p>
              Retail’s busiest weeks were ours too. I designed the Black Friday and Cyber Monday
              deals page, and holiday ads selling PCWorld and Macworld subscriptions as gifts:
              each one a single offer, a clear price and one thing to do.
            </p>
            <ImageStripNav id="idg-seasonal" images={seasonal} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-seasonal', images: seasonal, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '04 / Product discovery',
        heading: 'Helping people find the right laptop',
        content: (
          <>
            <p>
              PCWorld’s category pages helped readers decide what to buy. On Laptops, “Find the
              right laptop” was four long lists of links. I turned them into four dropdowns, set
              the related categories as tags beneath, and gave the rest of the page clear modules.
              I prototyped the dropdowns in HTML and jQuery; the last frame is that finder, rebuilt.
            </p>
            <ImageStripNav id="idg-discovery" images={discovery} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-discovery', images: discovery, flowArrows: true, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '05 / Navigation',
        heading: 'Browsing by category from anywhere',
        content: (
          <>
            <p>
              A flyout opens each section of the main navigation into its categories and what’s
              in them, so a reader on the home page is one step from docking stations or mouse
              pads.
            </p>
            <ImageStripNav id="idg-navigation" images={navigation} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-navigation', images: navigation, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '06 / Product reviews',
        heading: 'Scorecards that invite comparison',
        content: (
          <>
            <p>
              InfoWorld and Network World reviews scored products on weighted criteria. I tried an
              accordion and set it aside, since it “doesn’t easily facilitate comparison”. A table
              with its axes reversed “does encourage comparison and surfaces all the products on
              mobile”, and pros and cons in two columns read more easily and stack on a phone.
            </p>
            <ImageStripNav id="idg-scorecards" images={scorecards} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-scorecards', images: scorecards, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '07 / Templates',
        heading: 'One responsive template, many layouts',
        content: (
          <>
            <p>
              Network World’s topic pages gather everything on a subject. Working within its new
              site design by a colleague, I designed the topic page template for desktop, tablet
              and phone, with a choice of lead layouts.
            </p>
            <ImageStripNav id="idg-templates" images={templates} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'idg-templates', images: templates, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
    ]}
  />
);
