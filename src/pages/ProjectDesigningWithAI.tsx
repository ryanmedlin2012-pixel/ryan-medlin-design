import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import { ImageStripNav } from '../components/ImageStrip';
import type { StripImage } from '../components/ImageStrip';
// Screenshots from the work itself: the sandbox where the directions were
// explored, the steps of the chosen one, the five backgrounds, and the result.
import final from '../assets/AI_home_final.jpg';
import dirSwiss from '../assets/AI_home_dir_swiss.jpg';
import dirEditorial from '../assets/AI_home_dir_editorial.jpg';
import dirTerminal from '../assets/AI_home_dir_terminal.jpg';
import dirKinetic from '../assets/AI_home_dir_kinetic.jpg';
import dirIndex from '../assets/AI_home_dir_index.jpg';
import dirBento from '../assets/AI_home_dir_bento.jpg';
import step2 from '../assets/AI_home_step2.jpg';
import step3 from '../assets/AI_home_step3.jpg';
import bgSoft from '../assets/AI_home_bg_soft.jpg';
import bgContours from '../assets/AI_home_bg_contours.jpg';
import bgHalftone from '../assets/AI_home_bg_halftone.jpg';
import bgLava from '../assets/AI_home_bg_lava.jpg';
import bgType from '../assets/AI_home_bg_type.jpg';
import screenBackBefore from '../assets/AI_home_screenback_before.jpg';
import screenBackAfter from '../assets/AI_home_screenback_after.jpg';
import phone from '../assets/AI_home_phone.jpg';

const SCREEN = 1920 / 1133;

// The single images' hairline edge: the strips' grey, screened back 40%.
const OUTLINE = 'rgba(212, 212, 212, 0.6)';

// Section 02: the six directions, each a working page in the sandbox.
const directions: StripImage[] = [
  {
    src: dirSwiss,
    label: 'Swiss grid',
    aspect: SCREEN,
    alt: 'A warm grey page with an info row under thin rules, the struck-through roles above an enormous bold “Multidisciplinary” running the full width',
    caption: 'Swiss grid: oversized grotesk on a strict grid.',
  },
  {
    src: dirEditorial,
    label: 'Editorial proof',
    aspect: SCREEN,
    alt: 'A cream page under a magazine masthead; the roles carry red proofreader’s delete lines, and “Multidisciplinary” is written in red italic at a caret',
    caption: 'Editorial proof: the roles deleted in red, the right word written in.',
  },
  {
    src: dirTerminal,
    label: 'Terminal',
    aspect: SCREEN,
    alt: 'A dark code window in which the introduction types itself in as shell commands',
    caption: 'Terminal: the introduction as a shell session.',
  },
  {
    src: dirKinetic,
    label: 'Kinetic',
    aspect: SCREEN,
    alt: 'A dark, grainy page with the struck roles streaming past in outline behind a large “Multidisciplinary”',
    caption: 'Kinetic: the struck roles stream past behind the one that stuck.',
  },
  {
    src: dirIndex,
    label: 'Quiet index',
    aspect: SCREEN,
    alt: 'A white page of small type: name, place and status across the top, the headline mid-page, a numbered list of struck roles at the bottom left',
    caption: 'Quiet index: small type and a lot of air. The one I chose.',
  },
  {
    src: dirBento,
    label: 'Bento',
    aspect: SCREEN,
    alt: 'The message split into rounded tiles: greeting, role, approach, Portland time and a large green work link',
    caption: 'Bento: the message broken into tiles.',
  },
];

// Section 03: the chosen direction, step by step.
const steps: StripImage[] = [
  {
    src: dirIndex,
    label: 'Start',
    aspect: SCREEN,
    alt: 'Quiet index as first built: info row at the top, numbered list of struck roles at the bottom left',
    caption: 'As first built: information across the top, the roles as a numbered list.',
  },
  {
    src: step2,
    label: 'Overline',
    aspect: SCREEN,
    alt: 'The roles moved onto one line directly above the headline; the info row now runs from the nav name’s left edge to the right edge',
    caption: 'The roles became an overline, and the edges were aligned to the navigation’s.',
  },
  {
    src: step3,
    label: 'Foot row',
    aspect: SCREEN,
    alt: 'The info row moved to the foot of the page on one baseline with the work link; the second sentence starts its own line; the overline is no longer struck through',
    caption: 'The info row moved to the foot, on one baseline with the link. No motion in the type.',
  },
  {
    src: final,
    label: 'Final',
    aspect: SCREEN,
    alt: 'The finished hero: a green overline, the headline with its second sentence in a grey extra-light weight, and four green-labelled items in fixed columns at the foot, over faint contour lines',
    caption: 'Fixed columns, lighter weights, the site’s green, and a faint background.',
  },
];

// Section 04: the five backgrounds.
const backgrounds: StripImage[] = [
  {
    src: bgSoft,
    label: 'Soft focus',
    aspect: SCREEN,
    alt: 'The hero over wide, blurred pools of pale green and sand',
    caption: 'Soft focus: out-of-focus pools of pale green and sand under a fine grain.',
  },
  {
    src: bgContours,
    label: 'Contours',
    aspect: SCREEN,
    alt: 'The hero over faint topographic contour lines',
    caption: 'Contours: the shapes drawn as a topographic map.',
  },
  {
    src: bgHalftone,
    label: 'Halftone',
    aspect: SCREEN,
    alt: 'The hero over a faint dot screen whose dots swell where the shapes pass',
    caption: 'Halftone: a dot screen that swells where the shapes pass.',
  },
  {
    src: bgLava,
    label: 'Lava',
    aspect: SCREEN,
    alt: 'The hero over soft filled shapes in pale green and sand, merging',
    caption: 'Lava: soft shapes that merge and pull apart.',
  },
  {
    src: bgType,
    label: 'Type field',
    aspect: SCREEN,
    alt: 'The hero over a faint field of monospace characters, denser where the shapes are',
    caption: 'Type field: monospace characters that thicken where the shapes are.',
  },
];

export const ProjectDesigningWithAI = () => (
  <ProjectHorizontalLayout
    panels={[
      {
        sectionLabel: '01 / Overview',
        heading: 'Designing My Home Page with AI',
        content: (
          <>
            <p data-role="subtitle">
              A new first impression, explored, refined and built with AI coding tools
            </p>
            <p>
              My home page opened with a typing animation and drifting outlined shapes. It worked,
              but it felt busier than the work behind it. I wanted something calmer and more
              contemporary that kept the same message: I’m a multidisciplinary designer who
              combines beautiful design with thoughtful strategy.
            </p>
            <p>
              I used AI coding tools the way I’d use a fast, tireless production partner: to build
              working versions of ideas in minutes, so I could judge them in the browser rather
              than in a mockup. Every decision about what stayed, what went and how it should feel
              was mine. This is the page you landed on.
            </p>
            <h3>At a glance</h3>
            <ul>
              <li>
                <span>Role:</span> Design and front-end development
              </li>
              <li>
                <span>Built with:</span> AI coding tools, React, TypeScript, canvas
              </li>
              <li>
                <span>Timeline:</span> December 2026
              </li>
            </ul>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: final,
          alt: 'The finished home page hero: a green overline of disciplines, the headline “Hi, I’m Ryan and I’m a Multidisciplinary designer.” with a lighter grey second sentence, and four items in fixed columns at the foot, over faint contour lines',
          fit: 'contain',
          // No fill behind it, its top on the column's top, and a hairline edge.
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
      {
        sectionLabel: '02 / Directions',
        heading: 'Six directions, all working code',
        content: (
          <>
            <p>
              I started by looking at contemporary designer portfolios, then asked for six
              different visual takes on the same message, built as working pages in a local
              sandbox the live site never sees. Each kept the words and the idea of roles crossed
              out until the right one lands. Only the look changed. Step through them, or scroll
              the screens sideways.
            </p>
            <ImageStripNav id="ai-directions" images={directions} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'ai-directions', images: directions, outlined: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '03 / Refining',
        heading: 'Choosing one, then shaping it by hand',
        content: (
          <>
            <p>
              I chose Quiet index for its confidence: small type, a lot of air, and a live Portland
              clock that makes the page feel inhabited. Then I refined it one instruction at a
              time, checking each change in the browser.
            </p>
            <ImageStripNav id="ai-steps" images={steps} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'ai-steps', images: steps, flowArrows: true, outlined: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '04 / Backgrounds',
        heading: 'One idea, five executions',
        content: (
          <>
            <p>
              The old hero’s drifting shapes were worth keeping as an idea, so I explored new ways
              to draw them. All five share one field of shapes moving and bouncing off the edges;
              only the rendering changes. One of the five loads at random on each visit, and the
              pointer pushes the shapes away like a magnet.
            </p>
            <ImageStripNav id="ai-backgrounds" images={backgrounds} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'ai-backgrounds', images: backgrounds, outlined: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '05 / Judgment',
        heading: 'Where my judgment changed the result',
        content: (
          <>
            <p>
              AI made exploring fast. Deciding what made the page feel right was the design work.
            </p>
            <p>
              <span>Screened back, three times.</span> The first backgrounds were handsome and far
              too loud. I took each one down in three rounds until it read as texture you notice
              on a second look, never decoration competing with the words.
            </p>
            <p>
              <span>No props for the type.</span> Fills behind the headline made the busier
              backgrounds legible, but they boxed the type in. I removed them and quietened the
              backgrounds instead.
            </p>
            <p>
              <span>A different hover.</span> The first hover had a shape follow the cursor. It
              felt like a gimmick. I asked for the opposite: the pointer as an unseen magnet that
              pushes the shapes away, so the page responds without anything chasing you.
            </p>
            <p>
              <span>Fixed positions.</span> The foot row’s first item changes on every visit, and
              I didn’t want the row to shift with it. Each item now hangs from a fixed column, on
              one baseline, with the edges matched to the navigation.
            </p>
            <p>
              <span>Weight and colour, not motion.</span> I removed every animation from the
              type, set the second sentence in an extra-light weight, and gave the overline and
              labels the site’s green. I also cut a sixth background, a warped grid, that didn’t
              earn its place.
            </p>
          </>
        ),
        imageSlot: {
          type: 'stack',
          gap: 12,
          outline: OUTLINE,
          images: [
            {
              src: screenBackBefore,
              alt: 'The halftone background as first built: its dots dark and dense behind the headline',
            },
            {
              src: screenBackAfter,
              alt: 'The same halftone background screened back: the dots barely visible behind the headline',
            },
          ],
        },
      },
      {
        sectionLabel: '06 / Building',
        heading: 'Built to hold up',
        content: (
          <>
            <p>
              <span>One shared field.</span> The backgrounds are drawn on a canvas from a single
              set of moving shapes, so adding a new treatment means writing only how it’s drawn.
              The contours are traced with a marching-squares algorithm.
            </p>
            <p>
              <span>Caught in testing.</span> Resizing the window made the background blink out
              until the drag ended, because resizing a canvas wipes it. It now redraws in the same
              frame. A remount bug that froze the shapes was found and fixed the same way: by
              measuring, not guessing.
            </p>
            <p>
              <span>For every reader.</span> Readers who prefer reduced motion get a still
              background. On phones the headline’s sentences run on, and the foot row becomes two
              by two.
            </p>
            <p>
              <span>A little personality.</span> The foot row opens with one of eight short lines,
              from the reader’s own time beside Portland’s to “Forecast: Probably drizzle ☔”.
              Reload the home page to meet another.
            </p>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: phone,
          alt: 'The hero on a phone: the overline and headline running on over five lines, the foot row in two rows of two, over a faint halftone background',
          fit: 'contain',
          // No fill behind it, its top on the column's top, and a hairline edge.
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
    ]}
  />
);
