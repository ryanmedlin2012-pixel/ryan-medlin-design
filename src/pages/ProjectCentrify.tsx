import { ProjectHorizontalLayout } from '../components/ProjectHorizontalLayout';
import layoutStyles from '../components/ProjectHorizontalLayout.module.css';
import { ImageStripNav } from '../components/ImageStrip';
import type { StripImage } from '../components/ImageStrip';
// From Ryan's Photoshop exports, 2015–16: browser chrome cropped off, and
// colleagues' names and email addresses blurred where they appeared.
import wiz00 from '../assets/Centrify_wiz00.jpg';
import wiz01 from '../assets/Centrify_wiz01.jpg';
import wiz02 from '../assets/Centrify_wiz02.jpg';
import wiz03 from '../assets/Centrify_wiz03.jpg';
import wiz04 from '../assets/Centrify_wiz04.jpg';
import wiz05 from '../assets/Centrify_wiz05.jpg';
import wiz07 from '../assets/Centrify_wiz07.jpg';
import privA from '../assets/Centrify_priv_a.jpg';
import privC from '../assets/Centrify_priv_c.jpg';
import privG from '../assets/Centrify_priv_g.jpg';
import privM from '../assets/Centrify_priv_m.jpg';
import prof01 from '../assets/Centrify_prof01.jpg';
import prof02 from '../assets/Centrify_prof02.jpg';
import prof03 from '../assets/Centrify_prof03.jpg';
import prof05 from '../assets/Centrify_prof05.jpg';
import prof07 from '../assets/Centrify_prof07.jpg';
import prof11 from '../assets/Centrify_prof11.jpg';
import nav1 from '../assets/Centrify_nav1.jpg';
import nav2 from '../assets/Centrify_nav2.jpg';
import nav3 from '../assets/Centrify_nav3.jpg';
import nav4 from '../assets/Centrify_nav4.jpg';
import navVersions from '../assets/Centrify_navver.jpg';
import navSpec from '../assets/Centrify_navspec.jpg';
import polBasic from '../assets/Centrify_pol3_basic.jpg';
import polGeneral from '../assets/Centrify_pol3_general.jpg';
import polSync from '../assets/Centrify_pol3_sync.jpg';
import polSchedule from '../assets/Centrify_pol3_sched.jpg';
import err from '../assets/Centrify_err.jpg';
import errSpec from '../assets/Centrify_errspec.jpg';
import browserExt from '../assets/Centrify_bext.jpg';
import stillThere from '../assets/Centrify_still.jpg';
import apns from '../assets/Centrify_apns.jpg';
import emailWelcome from '../assets/Centrify_em_welcome.jpg';

const WIZARD = 1231 / 861;
const PROFILE = 1454 / 1004;
const NAV = 1245 / 855;

// The single image's hairline edge, as in the other case studies.
const OUTLINE = 'rgba(212, 212, 212, 0.6)';

// Section 02: the Quick Start Wizard, step by step.
const wizard: StripImage[] = [
  {
    src: wiz00,
    label: 'Welcome',
    aspect: WIZARD,
    alt: 'Welcome to Centrify Identity Service: a choice between starting the setup wizard and downloading a Getting Started PDF',
    caption: 'Two ways in: start the wizard now, or take the guide away and come back later.',
  },
  {
    src: wiz01,
    label: 'Devices',
    aspect: WIZARD,
    alt: 'Quick Start Wizard, step 1: enable mobile device management for Android, Samsung Knox and iOS devices',
    caption: 'Five steps, each a tab the admin can see ahead to. First: mobile device management.',
  },
  {
    src: wiz02,
    label: 'Web apps',
    aspect: WIZARD,
    alt: 'Step 2: search an app catalog by category and add web apps for single sign-on',
    caption: 'Add web apps for single sign-on from a searchable catalog.',
  },
  {
    src: wiz03,
    label: 'Mobile apps',
    aspect: WIZARD,
    alt: 'Step 3: search the Apple App Store and Google Play and push apps to employees’ devices',
    caption: 'Push mobile apps from either store to employees’ devices.',
  },
  {
    src: wiz04,
    label: 'Users',
    aspect: WIZARD,
    alt: 'Step 4: create a user, with an inline validation message on the email field',
    caption: 'Create users, with validation in place and a pointer to bulk import.',
  },
  {
    src: wiz05,
    label: 'Invite',
    aspect: WIZARD,
    alt: 'Step 5: send email invitations to the newly created users',
    caption: 'Invite them now, or come back later. Every step can be skipped.',
  },
  {
    src: wiz07,
    label: 'Done',
    aspect: 1231 / 848,
    alt: 'Congratulations screen: five illustrations, each ticked, for the completed steps, and next steps',
    caption: 'A finish that shows what’s done and points to what’s next.',
  },
];

// Section 03: first-run explorations for Privilege Service.
const privilege: StripImage[] = [
  {
    src: privA,
    label: 'Three steps',
    aspect: 1003 / 763,
    alt: 'Welcome to Centrify Privilege Service: a blue Get Started panel beside three steps, Download, Install and Setup',
    caption: 'Getting started as three plain steps: download, install, set up.',
  },
  {
    src: privC,
    label: 'Lighter',
    aspect: 1003 / 737,
    alt: 'The same welcome with lighter step icons and a shorter header',
    caption: 'Lighter icons, so the steps read before the decoration.',
  },
  {
    src: privG,
    label: 'Grey',
    aspect: 1003 / 763,
    alt: 'The same welcome with a dark grey Get Started panel and grey step icons',
    caption: 'A quieter, grey version, so the header art leads.',
  },
  {
    src: privM,
    label: 'Two actions',
    aspect: 1003 / 737,
    alt: 'A simpler welcome with two numbered actions, Connect and Discover, each with its own button',
    caption: 'Down to two actions, each with a button: connect, then discover.',
  },
];

// Section 04: a person securing their own account.
const security: StripImage[] = [
  {
    src: prof01,
    label: 'Needed',
    aspect: PROFILE,
    alt: 'Account security for a user: password, security question and Google Authenticator, each with an amber alert and a green action button',
    caption: 'Everything that needs attention, side by side, each with one clear action.',
  },
  {
    src: prof03,
    label: 'Two items',
    aspect: PROFILE,
    alt: 'The same panel with only a password and a security question, both needing attention',
    caption: 'The layout adapts to however many methods an admin has turned on.',
  },
  {
    src: prof05,
    label: 'One item',
    aspect: PROFILE,
    alt: 'The panel with only a password, which needs changing',
    caption: 'Down to one.',
  },
  {
    src: prof02,
    label: 'All set',
    aspect: PROFILE,
    alt: 'All three security methods set, with green ticks and the dates they were last changed',
    caption: 'All set: green ticks, the dates, and quieter buttons.',
  },
  {
    src: prof07,
    label: 'Passcodes',
    aspect: PROFILE,
    alt: 'Passcodes: a list of apps with one-time passcodes set up',
    caption: 'Two-factor passcodes for each app, once a device is enrolled.',
  },
  {
    src: prof11,
    label: 'Activity',
    aspect: PROFILE,
    alt: 'Activity: a timeline of sign-ins, authentication challenges and launched apps',
    caption: 'An activity history, so people can spot anything that wasn’t them.',
  },
];

// Section 05: the settings navigation.
const navigation: StripImage[] = [
  {
    src: nav1,
    label: 'On load',
    aspect: NAV,
    alt: 'Admin settings with a dark icon rail for categories and a lighter column of grouped settings beside it',
    caption: 'Categories on an icon rail; the settings within them, grouped, beside it.',
  },
  {
    src: nav2,
    label: 'Hover',
    aspect: NAV,
    alt: 'Hovering a category on the rail previews its settings',
    caption: 'Hovering a category previews its settings without leaving the page.',
  },
  {
    src: nav3,
    label: 'Hover a setting',
    aspect: NAV,
    alt: 'Hovering a setting within the previewed category',
    caption: 'Then a setting within it.',
  },
  {
    src: nav4,
    label: 'Selected',
    aspect: NAV,
    alt: 'The Apple Device Enrollment Program settings page, selected',
    caption: 'Choosing it opens the page, with the rail showing where you are.',
  },
  {
    src: navVersions,
    label: 'Type weights',
    aspect: 1600 / 824,
    alt: 'Four versions of the navigation side by side, comparing font weights from start to finish',
    caption: 'Four type-weight comparisons, from start to finish, before settling.',
  },
  {
    src: navSpec,
    label: 'Spec',
    aspect: 1600 / 1068,
    alt: 'The navigation’s redline spec, with sizes, colors and spacing annotated',
    caption: 'The redline spec for the front-end developers.',
  },
];

// Section 06: policy configuration.
const policy: StripImage[] = [
  {
    src: polBasic,
    label: 'Basic',
    aspect: 1480 / 760,
    alt: 'Exchange settings, Basic tab: profile name and Exchange server, each label above its field, side by side, then security options',
    caption: 'Basic. Rebuilt in code in 2026 from my original comps, with a quieter header: the rule screened back and the dropdown beside its label.',
  },
  {
    src: polGeneral,
    label: 'General',
    aspect: 1480 / 886,
    alt: 'Exchange settings, General tab: authentication domain and user name side by side, account options and notification settings',
    caption: 'General.',
  },
  {
    src: polSync,
    label: 'Sync options',
    aspect: 1480 / 654,
    alt: 'Exchange settings, Sync Options tab: email retrieval size and the periods to sync email and calendar side by side, and sync checkboxes',
    caption: 'Sync options.',
  },
  {
    src: polSchedule,
    label: 'Sync schedule',
    aspect: 1480 / 810,
    alt: 'Exchange settings, Sync Schedule tab: peak days, start and end times, and the peak, off-peak and roaming schedules',
    caption: 'Sync schedule: dependent options grouped where they belong.',
  },
];

// Section 07: the details.
const details: StripImage[] = [
  {
    src: err,
    label: 'Error',
    aspect: 1253 / 680,
    alt: 'A sign-in error page: Error, Invalid Username or Password',
    caption: 'A sign-in error that says plainly what went wrong.',
  },
  {
    src: errSpec,
    label: 'Error spec',
    aspect: 1253 / 680,
    alt: 'The same error page with its redlines: fonts, sizes, colors and spacing',
    caption: 'Its redlines: every size, color and space specified.',
  },
  {
    src: browserExt,
    label: 'Unsupported',
    aspect: 946 / 514,
    alt: 'Sorry, Centrify browser extension is not supported on this platform. Please close this browser tab to continue.',
    caption: 'An unsupported browser, with the one thing to do next.',
  },
  {
    src: stillThere,
    label: 'Still there?',
    aspect: 1235 / 806,
    alt: 'A session timeout dialog: Are you still there? You will be automatically signed out in 2:00 minutes. Stay signed in.',
    caption: 'A session timeout that counts down, with one button to stay.',
  },
  {
    src: apns,
    label: 'Certificate',
    aspect: 1600 / 1657,
    alt: 'Setting up an Apple push certificate in three numbered steps, Generate, Create and Upload, with advanced options below',
    caption: 'A technical setup as three numbered steps, the rest under Advanced.',
  },
  {
    src: emailWelcome,
    label: 'Email',
    aspect: 1600 / 1456,
    alt: 'The welcome email for new users, in a desktop mail client and on a phone',
    caption: 'System emails, designed for desktop and phone.',
  },
];

export const ProjectCentrify = () => (
  <ProjectHorizontalLayout
    panels={[
      {
        sectionLabel: '01 / Overview',
        heading: 'Identity and Access for Enterprise IT',
        content: (
          <>
            <p data-role="subtitle">Centrify Identity Service and Privilege Service</p>
            <p>
              Centrify made identity and security software for enterprise IT: single sign-on to
              the apps people used every day, mobile device management, multi-factor authentication, and
              privileged access to servers and shared accounts. Two kinds of people used it: the IT
              admins who configured everything, and the employees who just needed to get to their
              apps safely.
            </p>
            <p>
              I was the UI designer on both products, working with product management and
              engineering from wireframes through high-fidelity designs and the specs the front-end
              developers built from. These are some of the problems I worked on.
            </p>
            <h3>At a glance</h3>
            <ul>
              <li>
                <span>Role:</span> UI designer: interaction, visual design and specs
              </li>
              <li>
                <span>Products:</span> Identity Service, Privilege Service
              </li>
              <li>
                <span>Users:</span> IT admins and their employees
              </li>
            </ul>
          </>
        ),
        imageSlot: {
          type: 'image',
          src: wiz00,
          alt: 'Welcome to Centrify Identity Service: the first screen an IT admin sees, offering a setup wizard or a Getting Started PDF',
          fit: 'contain',
          background: 'transparent',
          position: 'center top',
          outline: OUTLINE,
        },
      },
      {
        sectionLabel: '02 / Onboarding',
        heading: 'Getting an admin up and running',
        content: (
          <>
            <p>
              A new admin faced a blank console and a long list of things to configure. The Quick
              Start Wizard breaks the essentials into five steps, each a tab they can see ahead to,
              and every one of them can be skipped and revisited from the dashboard.
            </p>
            <ImageStripNav id="centrify-wizard" images={wizard} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-wizard', images: wizard, flowArrows: true, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '03 / First run',
        heading: 'Exploring a first impression for privileged access',
        content: (
          <>
            <p>
              Privilege Service secured the most sensitive accounts: shared passwords, privileged
              sessions and remote access to servers. Its welcome had one job, to get an admin to
              install a connector on their network. I explored several ways to say that, from three
              illustrated steps to two plain actions.
            </p>
            <ImageStripNav id="centrify-privilege" images={privilege} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-privilege', images: privilege, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '04 / Account security',
        heading: 'Making security something people actually set up',
        content: (
          <>
            <p>
              Employees managed their own password, security question, authenticator app and
              two-factor passcodes. I designed one panel that shows each method’s status at a
              glance: amber when it needs attention, green when it’s done, and a single action for
              each, adapting to whichever methods an organization had turned on.
            </p>
            <ImageStripNav id="centrify-security" images={security} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-security', images: security, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '05 / Information architecture',
        heading: 'Structuring a sprawling admin',
        content: (
          <>
            <p>
              Settings had grown to many pages across customization, mobile, authentication,
              federation and networking. I reorganized them into two levels: categories on an icon
              rail, and their settings grouped beside it, with hover previews so admins could look
              before they leapt.
            </p>
            <ImageStripNav id="centrify-navigation" images={navigation} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-navigation', images: navigation, flowArrows: true, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '06 / Configuration',
        heading: 'Taming long, technical forms',
        content: (
          <>
            {/* One block, so it takes the layout's single text slot. */}
            <div className={layoutStyles.stack}>
              <p>
                Device policies were long and technical. I split the Exchange email settings into
                four tabs, each short enough to take in at once.
              </p>
              <p>
                <span>Note:</span> I came to interface design from editorial and content design,
                and it shows in these comps’ disciplined, Swiss-influenced type. Revisiting them in
                2026 with usability heuristics in mind, I kept labels with their fields, so each
                pair reads as one unit, and moved the dropdown beside its label, so the two read
                as a single statement. These are two of several changes I’d make now; together they
                show how my eye has moved from the page to the person using it.
              </p>
            </div>
            <ImageStripNav id="centrify-policy" images={policy} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-policy', images: policy, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
      {
        sectionLabel: '07 / Details',
        heading: 'The edges and the small print',
        content: (
          <>
            <p>
              Much of the work was in the moments around the main flows: errors, unsupported
              browsers, timeouts, technical setup and system emails. Each got the same care as the
              main screens, and a spec the developers could build from exactly.
            </p>
            <ImageStripNav id="centrify-details" images={details} matchScreens dragHint />
          </>
        ),
        imageSlot: { type: 'strip', id: 'centrify-details', images: details, outlined: true, lightbox: true },
        layout: 'mediaBelow',
      },
    ]}
  />
);
