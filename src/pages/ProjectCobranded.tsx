import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import { ImageStripNav } from '../components/ImageStrip';
import type { StripImage } from '../components/ImageStrip';
// From Ryan's exports of the pages he designed for PCWorld, 2013. Each shows
// its top in the strip, square (as much of the page as the frame shows
// legibly), and the whole page in the lightbox.
import qcPage from '../assets/IDG_qc_page.jpg';
import qcPageFull from '../assets/IDG_qc_page_full.jpg';
import qcAlt from '../assets/IDG_qc_alt.jpg';
import qcAltFull from '../assets/IDG_qc_alt_full.jpg';
import qcHub from '../assets/IDG_qc_hub.jpg';
import wdHub from '../assets/IDG_wd_hub.jpg';
import wdHubFull from '../assets/IDG_wd_hub_full.jpg';

const PAGE_TOP = 1;

// The single image's hairline edge, as in the other case studies.
const OUTLINE = 'rgba(212, 212, 212, 0.6)';

// Section 02: Qualcomm Snapdragon.
const qualcomm: StripImage[] = [
  {
    src: qcPage,
    fullSrc: qcPageFull,
    label: 'Landing page',
    aspect: PAGE_TOP,
    alt: 'The Power of the Processor, presented by Qualcomm Snapdragon, on PCWorld: a lead video, Empowering Mobility articles, the latest smartphone news, and a red sponsor rail',
    caption: 'The landing page: campaign title and sponsor, lead video, articles, and the sponsor’s rail. Tap to see the whole page.',
  },
  {
    src: qcAlt,
    fullSrc: qcAltFull,
    label: 'Alternate rail',
    aspect: PAGE_TOP,
    alt: 'The same page with a shorter rail: the featured article removed, so the videos and infographic sit higher',
    caption: 'An alternate rail without the featured article, bringing the videos and infographic up.',
  },
  {
    src: qcHub,
    label: 'Detail',
    aspect: 1006 / 1173,
    alt: 'A close view of the page’s top: The Power of the Processor title, the Qualcomm Snapdragon lockup, the video, articles and the sponsor’s red modules',
    caption: 'A closer view: the title and lockup, and the sponsor’s modules in its own red.',
  },
];

// Section 03: Western Digital.
const wd: StripImage[] = [
  {
    src: wdHub,
    fullSrc: wdHubFull,
    label: 'Landing page',
    aspect: PAGE_TOP,
    alt: 'It’s time for a cloud of your own, presented by WD, on PCWorld: a WD My Cloud drive, storage articles, a social feed and a blue sweepstakes entry form',
    caption: 'The landing page: campaign title and sponsor, articles, social feed and a sweepstakes. Tap to see the whole page.',
  },
];

// Section 04: the two side by side, as the template they share.
const template: StripImage[] = [
  {
    src: qcPage,
    fullSrc: qcPageFull,
    label: 'Qualcomm',
    aspect: PAGE_TOP,
    alt: 'The Qualcomm Snapdragon landing page',
    caption: 'Qualcomm: a video leads, the rail in the sponsor’s red.',
  },
  {
    src: wdHub,
    fullSrc: wdHubFull,
    label: 'WD',
    aspect: PAGE_TOP,
    alt: 'The WD landing page',
    caption: 'WD: a product leads, the rail a sweepstakes in the sponsor’s blue.',
  },
];

export const ProjectCobranded = () => (
  <ProjectHorizontalLayout
    panels={[
      {
        sectionLabel: '01 / Overview',
        heading: 'Co-branded Landing Pages',
        content: (
          <>
            <p data-role="subtitle">Campaign pages for PCWorld’s sponsors</p>
            <p>
              Sponsors came to PCWorld to reach its readers. A co-branded landing page gave each
              campaign a home of its own on the site: the sponsor’s title and mark, a mix of
              PCWorld articles and the sponsor’s own content, and something to do, from watching a
              video to entering a sweepstakes.
            </p>
            <p>
              I designed these pages as one template that each sponsor’s brand could inhabit,
              within PCWorld’s own design. Both shipped.
            </p>
            <h3>At a glance</h3>
            <ul>
              <li>
                <span>Role:</span> UI and visual designer, front-end developer
              </li>
              <li>
                <span>Sponsors:</span> Qualcomm Snapdragon, Western Digital
              </li>
              <li>
                <span>Site:</span> PCWorld
              </li>
            </ul>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: qcPage,
          alt: 'The Power of the Processor, presented by Qualcomm Snapdragon, on PCWorld',
          fit: 'contain',
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
      {
        sectionLabel: '02 / Qualcomm Snapdragon',
        heading: 'The Power of the Processor',
        content: (
          <>
            <p>
              Qualcomm wanted people to care about the part of a phone they can’t see. The page
              leads with a video, then pairs PCWorld’s mobile reporting with Snapdragon’s story:
              a rail in the sponsor’s red with its videos, an infographic on tablets as
              multitaskers, and its Twitter feed.
            </p>
            <ImageStripNav id="cobranded-qualcomm" images={qualcomm} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'cobranded-qualcomm', images: qualcomm, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '03 / Western Digital',
        heading: 'It’s time for a cloud of your own',
        content: (
          <>
            <p>
              For WD’s My Cloud drive, the page leads with the product and articles about storage,
              and its rail is a sweepstakes: enter to win your own personal cloud by telling WD
              your number one worry about cloud technology.
            </p>
            <ImageStripNav id="cobranded-wd" images={wd} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'cobranded-wd', images: wd, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '04 / The template',
        heading: 'One template, any sponsor',
        content: (
          <>
            <p>
              Both pages share one structure: PCWorld’s masthead and navigation; the campaign
              title with “presented by” and the sponsor’s mark; a lead of video or product;
              articles with sharing; a rail for the sponsor’s own content and call to action; and
              its social feed. The sponsor’s color and imagery change. The structure stays.
            </p>
            <ImageStripNav id="cobranded-template" images={template} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'cobranded-template', images: template, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
    ]}
  />
);
