import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import layoutStyles from '../components/ProjectHorizontalLayout.module.css';
import { ImageStripNav } from '../components/ImageStrip';
import type { StripImage } from '../components/ImageStrip';
// Two kinds of picture: frames from Ryan's Figma specs (placeholder copy,
// redlines and annotations), and the live site at support.xbox.com, captured
// in December 2026. Tall pages show their top in the strip and the whole page
// in the lightbox.
import liveHome from '../assets/XS_live_home.jpg';
import liveHomeFull from '../assets/XS_live_home_full.jpg';
import liveHomePhone from '../assets/XS_live_home_phone.jpg';
import liveHomePhoneFull from '../assets/XS_live_home_phone_full.jpg';
import liveGuide from '../assets/XS_live_guide.jpg';
import liveGuideFull from '../assets/XS_live_guide_full.jpg';
import liveGuidePhone from '../assets/XS_live_guide_phone.jpg';
import liveGuidePhoneFull from '../assets/XS_live_guide_phone_full.jpg';
import liveAccess from '../assets/XS_live_access.jpg';
import liveAccessFull from '../assets/XS_live_access_full.jpg';
import liveWhatsNew from '../assets/XS_live_whatsnew.jpg';
import liveWhatsNewFull from '../assets/XS_live_whatsnew_full.jpg';
import liveBrowse from '../assets/XS_live_browse.jpg';
import liveBrowseFull from '../assets/XS_live_browse_full.jpg';
import specHomePhone from '../assets/XS_spec_home_phone.jpg';
import specHomePhoneFull from '../assets/XS_spec_home_phone_full.jpg';
import specNotif from '../assets/XS_spec_notif.jpg';
import landingPage from '../assets/XS_landing_page.jpg';
import landingPageFull from '../assets/XS_landing_page_full.jpg';
import specHero from '../assets/XS_spec_hero.jpg';
import specImageCards from '../assets/XS_spec_imgcards.jpg';
import specTemplate from '../assets/XS_spec_template.jpg';
import specTemplateFull from '../assets/XS_spec_template_full.jpg';
import specTemplatePhone from '../assets/XS_spec_template_phone.jpg';
import specTemplatePhoneFull from '../assets/XS_spec_template_phone_full.jpg';
import specAutosuggest from '../assets/XS_spec_autosuggest.jpg';
import specSearch from '../assets/XS_spec_search.jpg';
import specSearchFull from '../assets/XS_spec_search_full.jpg';
import specSearchPhone from '../assets/XS_spec_search_phone.jpg';
import specSearchPhoneFull from '../assets/XS_spec_search_phone_full.jpg';
import specGrid from '../assets/XS_spec_grid.jpg';
import rhythmPromo from '../assets/XS_rhythm_promo.jpg';
import rhythmHero from '../assets/XS_rhythm_hero.jpg';
import rhythmPhone from '../assets/XS_rhythm_phone.jpg';
import specLandmarks from '../assets/XS_spec_landmarks.jpg';
import specTabStops from '../assets/XS_spec_tabstops.jpg';

// The tops of tall pages: desktop crops, and phone crops the shape of a phone.
const DESKTOP = 1400 / 1008;
const PHONE = 390 / 844;

// The single image's hairline edge, as in the other case studies.
const OUTLINE = 'rgba(212, 212, 212, 0.6)';

// Section 02: the home page.
const home: StripImage[] = [
  {
    src: liveHome,
    fullSrc: liveHomeFull,
    label: 'Live',
    aspect: DESKTOP,
    alt: 'The Xbox Support home page: Hi, how can we help? over a photograph of friends playing, a search box, a sign-in card, notifications, and help sections',
    caption: 'The home page today: search, notifications, then every section.',
  },
  {
    src: specNotif,
    label: 'Signed in',
    aspect: 1366 / 824,
    alt: 'The signed-in home page spec: Hi StormYeti, how can we help?, the player’s gamertag and avatar, and alert, attention and info notifications',
    caption: 'Signed in: greeted by gamertag, with notifications ranked alert, attention and info.',
  },
  {
    src: specHomePhone,
    fullSrc: specHomePhoneFull,
    label: 'Phone spec',
    aspect: PHONE,
    alt: 'The home page spec on a phone: search, sign-in, notifications and sections stacked in one column',
    caption: 'The same page specified for a phone.',
  },
  {
    src: liveHomePhone,
    fullSrc: liveHomePhoneFull,
    label: 'Phone, live',
    aspect: PHONE,
    alt: 'The live home page on a phone: search, a sign-in card and notifications',
    caption: 'And live on a phone.',
  },
];

// Section 03: landing pages from one template.
const landing: StripImage[] = [
  {
    // The whole page first, small enough to see top to bottom; then its parts.
    // From the template spec, its placeholder copy replaced with plausible
    // content, and the cards from the image card spec.
    src: landingPage,
    fullSrc: landingPageFull,
    label: 'Whole page',
    aspect: 1366 / 3304,
    alt: 'A whole Account and profile topic page: a notification, Set up your new Xbox console, three image cards, a list of help articles, more answers in expanding sections, Did this resolve your issue?, and the footer',
    caption: 'A whole topic page, top to bottom.',
  },
  {
    src: specHero,
    label: 'Hero',
    aspect: 1366 / 768,
    alt: 'The browse hero spec: Account and profile, then a headline beside console photography, with the Dive deeper cards below',
    caption: 'The hero: a headline beside the picture.',
  },
  {
    src: specImageCards,
    label: 'Image cards',
    aspect: 1366 / 1299,
    // Two of the three cards' photos and words replaced for the portfolio
    // (photos CC0, from Wikimedia Commons); the spec's annotations removed,
    // and the hero above shown at full strength.
    alt: 'Dive deeper: three photographic cards: updating a subscription, adding a second player on one console, and changing your gamertag',
    caption: '“Dive deeper”: image cards that lead on to related help.',
  },
  {
    src: specTemplate,
    fullSrc: specTemplateFull,
    label: 'Template',
    aspect: DESKTOP,
    alt: 'A whole topic page from the template: a notification, the hero, image cards, link lists, more answers, and Did this resolve your issue?',
    caption: 'The template assembled: notification, hero, cards, links and a closing question.',
  },
  {
    src: specTemplatePhone,
    fullSrc: specTemplatePhoneFull,
    label: 'Phone',
    aspect: PHONE,
    alt: 'The topic page template on a phone, in one column',
    caption: 'The template on a phone.',
  },
  {
    src: liveGuide,
    fullSrc: liveGuideFull,
    label: 'Cloud gaming',
    aspect: DESKTOP,
    alt: 'Cloud gaming with Xbox, live: a hero image of devices, then tips and troubleshooting as image cards',
    caption: 'Live: the cloud gaming guide, built from the template.',
  },
  {
    src: liveAccess,
    fullSrc: liveAccessFull,
    label: 'Accessible gaming',
    aspect: DESKTOP,
    alt: 'Accessible gaming on Xbox and Windows, live: controllers and other inputs, features for specific needs as image cards',
    caption: 'Accessible gaming, from the same parts.',
  },
  {
    src: liveWhatsNew,
    fullSrc: liveWhatsNewFull,
    label: 'What’s new',
    aspect: DESKTOP,
    alt: 'What’s new on Xbox consoles, apps and handhelds, live: update cards, Insider release notes and expandable lists',
    caption: 'What’s new: updates as cards, the detail in lists that expand.',
  },
  {
    src: liveGuidePhone,
    fullSrc: liveGuidePhoneFull,
    label: 'On a phone',
    aspect: PHONE,
    alt: 'The cloud gaming guide on a phone',
    caption: 'The guide on a phone.',
  },
];

// Section 04: discovery and confidence.
const discovery: StripImage[] = [
  {
    src: specAutosuggest,
    label: 'Suggest',
    aspect: 1365 / 711,
    alt: 'Search on the home page suggesting as the player types How do I: reset my Xbox One console, update my console, get a refund',
    caption: 'Search suggests as you type, with the part you haven’t typed in bold.',
  },
  {
    src: specSearch,
    fullSrc: specSearchFull,
    label: 'Results',
    aspect: DESKTOP,
    alt: 'The search results spec: a top answer with Is this answer helpful?, then results in tabs for Xbox support and Xbox forums',
    caption: 'Results lead with a top answer and ask whether it helped.',
  },
  {
    src: specSearchPhone,
    fullSrc: specSearchPhoneFull,
    label: 'Phone',
    aspect: PHONE,
    alt: 'The search results spec on a phone',
    caption: 'The results on a phone.',
  },
  {
    src: liveBrowse,
    fullSrc: liveBrowseFull,
    label: 'Topic page',
    aspect: DESKTOP,
    alt: 'Subscriptions and billing, live: a sign-in card for the player’s subscriptions, topics that expand, and Did this resolve the issue? with Yes and No',
    caption: 'Every topic ends by asking: did this resolve the issue?',
  },
];

// Section 05: vertical rhythm. The specs as I handed them over, with every
// space marked (the other sections show the same frames without the marks).
const rhythm: StripImage[] = [
  {
    src: rhythmPromo,
    label: 'Promo cards',
    aspect: DESKTOP,
    alt: 'The promo cards spec with its spaces marked in color: 48px bands between sections, 16px between the heading and the cards and between the cards',
    caption: 'The promo cards, spaced: 48px between sections, 16px under the heading and between cards.',
  },
  {
    src: rhythmHero,
    label: 'Hero',
    aspect: 1366 / 768,
    alt: 'The topic page hero spec with its spaces marked: 48px above and below, 24px under the page title, 16px under the section heading',
    caption: 'The hero: 48px above and below, 24px under the title, 16px under the heading.',
  },
  {
    src: rhythmPhone,
    label: 'Phone',
    aspect: PHONE,
    alt: 'The promo cards on a phone with their spaces marked: 32px above the section, 16px margins, 16px between cards',
    caption: 'On a phone, the same rhythm, tightened: 32px between sections, 16px margins and gaps.',
  },
  {
    src: specGrid,
    label: 'Grid',
    aspect: 1600 / 900,
    alt: 'Layouts, breakpoints, 12 column structure and folds: 8px vertical spacing, outside margins, 12 columns and gutters, and the composite',
    caption: 'Underneath it all, one 12-column grid on an 8px baseline, from phone to the largest screens.',
  },
];

// Section 06: every player.
const everyScreen: StripImage[] = [
  {
    src: specLandmarks,
    label: 'Landmarks',
    aspect: 1366 / 768,
    alt: 'The promo cards annotated for screen readers: a labelled region, an h2 for the section and h3s for each card',
    caption: 'For screen readers: the region and its headings.',
  },
  {
    src: specTabStops,
    label: 'Tab stops',
    aspect: 1366 / 768,
    alt: 'The promo cards annotated with their keyboard tab order, one to three',
    caption: 'For keyboards: the order of tab stops.',
  },
];


export const ProjectXboxSupport = () => (
  <ProjectHorizontalLayout
    panels={[
      {
        sectionLabel: '01 / Overview',
        heading: 'Xbox Support: the Site',
        content: (
          <>
            <p data-role="subtitle">support.xbox.com, designed end to end</p>
            <p>
              Xbox Support is where players go for help with an account, a subscription, a
              console or a game. I designed the site: the home page, the topic and feature
              landing pages, search, and the components and templates they’re built from.
            </p>
            <p>
              It shipped, and the site you see at support.xbox.com today is my design. Here it
              is in my Figma specs and live.
            </p>
            <h3>At a glance</h3>
            <ul>
              <li>
                <span>Role:</span> designer: UX, visual design and specs for development
              </li>
              <li>
                <span>Scope:</span> home page, landing and topic pages, search, components
              </li>
              <li>
                <span>Screens:</span> phone to the largest desktop, one responsive system
              </li>
            </ul>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: liveHome,
          alt: 'The Xbox Support home page: Hi, how can we help?, with search, notifications and help sections',
          fit: 'contain',
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
      {
        sectionLabel: '02 / Home page',
        heading: 'A front door that works like a storefront',
        content: (
          <>
            <p>
              The home page does a storefront’s job: search up front, timely notifications, a way
              into every section, and promo cards that point players to things worth knowing. I
              specified every module at every breakpoint.
            </p>
            <ImageStripNav id="xs-home" images={home} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'xs-home', images: home, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '03 / Landing pages',
        heading: (
          <>
            One template
            <br />
            to rule them all
          </>
        ),
        content: (
          <>
            <p>
              Topic and feature pages share one template: a hero, image cards to dive deeper,
              lists of links, and a closing question. A new page is a matter of combining the
              parts, and every page stays consistent.
            </p>
            <ImageStripNav id="xs-landing" images={landing} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'xs-landing', images: landing, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '04 / Discovery and confidence',
        heading: 'Finding the answer, and knowing it’s the right one',
        content: (
          <>
            <p>
              Players arrive with a question. Search suggests as they type, results lead with a
              top answer, and pages end by asking whether they helped, so players know they’re
              in the right place, and the team learns where they aren’t.
            </p>
            <ImageStripNav id="xs-discovery" images={discovery} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'xs-discovery', images: discovery, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '05 / Vertical rhythm',
        heading: 'A rhythm you can scan',
        content: (
          <>
            {/* One block, so it takes the layout's single text slot. */}
            <div className={layoutStyles.stack}>
              <p>
                Every spec I write sits on a baseline grid. Spaces come in multiples of 8px, and the
                same kind of gap always means the same thing: 48 between sections, 24 under a page
                title, 16 between a heading and its cards and between the cards themselves.
              </p>
              <p>
                That steady vertical rhythm is what makes a page scan elegantly and read easily: the
                eye learns where the next thing will be. My specs mark every space, so the rhythm
                survives into code.
              </p>
            </div>
            <ImageStripNav id="xs-rhythm" images={rhythm} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'xs-rhythm', images: rhythm, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '06 / Every player',
        heading: 'Specified for screen readers and keyboards',
        content: (
          <>
            <p>
              Each module came with accessibility specs: the regions and headings a screen reader
              announces, and the order a keyboard moves through them, so the site works however a
              player gets around it.
            </p>
            <ImageStripNav id="xs-every" images={everyScreen} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'xs-every', images: everyScreen, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
    ]}
  />
);
