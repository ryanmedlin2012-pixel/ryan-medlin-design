import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import './App.css'
import { LayoutProvider } from './context/LayoutContext'
import { useLayout } from './context/LayoutContext'
import { Navigation, SHOW_IN_PROGRESS, IN_PROGRESS_PATHS } from './components/Navigation'
import { ScrollToTop } from './components/ScrollToTop'
import { Colophon } from './components/Colophon'
import { HorizontalLayout } from './components/HorizontalLayout'
import { HeroQuiet } from './components/HeroQuiet'
import { FeaturedProjects, FeaturedVisualDesign } from './components/FeaturedProjects'
import { Skills } from './components/Skills'
import { About } from './components/About'
import { MethodsTools } from './components/MethodsTools'
import { Contact } from './components/Contact'
import { ProjectOne } from './pages/ProjectOne'
import { ProjectTwo } from './pages/ProjectTwo'
import { ProjectThree } from './pages/ProjectThree'
import { ProjectFour } from './pages/ProjectFour'
import { ProjectFive } from './pages/ProjectFive'
import { ProjectSix } from './pages/ProjectSix'
import { ProjectSeven } from './pages/ProjectSeven'
import { ProjectEight } from './pages/ProjectEight'
import { ProjectNine } from './pages/ProjectNine'
import { ProjectTen } from './pages/ProjectTen'
import { ProjectEleven } from './pages/ProjectEleven'
import { ProjectTwelve } from './pages/ProjectTwelve'
import { ProjectDesigningWithAI } from './pages/ProjectDesigningWithAI'
import { ProjectCentrify } from './pages/ProjectCentrify'
import { ProjectCobranded } from './pages/ProjectCobranded'
import { GraphicDesignPage, GALLERY_PAGES } from './pages/GraphicDesign'

// Local only: sandboxes of hero explorations (/sandbox/hero) and of ambient
// backgrounds for it (/sandbox/ambient), left out of the live build.
const HeroSandbox = import.meta.env.DEV
  ? lazy(() => import('./sandbox/HeroSandbox').then((m) => ({ default: m.HeroSandbox })))
  : null
const AmbientSandbox = import.meta.env.DEV
  ? lazy(() => import('./sandbox/AmbientSandbox').then((m) => ({ default: m.AmbientSandbox })))
  : null

function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { goToSection } = useLayout();

  // Arriving from another page at a section (the nav's section links pass
  // it along). It's a one-time instruction: cleared from this history entry
  // as soon as it's read, or a later refresh would read it again and jump
  // back to that section, wherever the reader had moved to since. (Where
  // they were is remembered separately, for refreshes and Back/Forward.)
  useEffect(() => {
    const state = location.state as { section?: number } | null;
    if (state?.section !== undefined) {
      navigate(
        { pathname: location.pathname, search: location.search, hash: location.hash },
        { replace: true, state: null }
      );
    }
    if (state?.section !== undefined && state.section > 0) {
      const idx = state.section;
      // Defer until after HorizontalLayout has mounted and registered handlers
      const id = setTimeout(() => goToSection(idx), 50);
      return () => clearTimeout(id);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <HorizontalLayout
      sections={[
        <HeroQuiet />,
        <FeaturedProjects />,
        <FeaturedVisualDesign />,
        <About />,
        <Skills />,
        <MethodsTools />,
        <Contact />,
      ]}
    />
  )
}

// The project pages. Those still in progress are left out of the live site.
const projectRoutes = ([
  ['/project/token-redemption-agent', <ProjectOne />],
  ['/project/support-escalation', <ProjectTwo />],
  ['/project/unrecognized-charge-agent', <ProjectThree />],
  ['/project/unrecognized-charge-lookup', <ProjectTwelve />],
  ['/project/voice-chat-reporting', <ProjectFour />],
  ['/project/scrolling-article-10-foot-experience', <ProjectFive />],
  ['/project/sva-settings-feedback', <ProjectSix />],
  ['/project/persistent-chat-occ', <ProjectSeven />],
  ['/project/skylight-occ-migration', <ProjectEight />],
  ['/project/asurion-hardware-card', <ProjectNine />],
  ['/project/floating-sva-front-door', <ProjectTen />],
  ['/project/xds-design-system', <ProjectEleven />],
  ['/project/designing-with-ai', <ProjectDesigningWithAI />],
  ['/project/centrify-identity', <ProjectCentrify />],
  ['/project/cobranded-landing-pages', <ProjectCobranded />],
] as const).filter(([path]) => SHOW_IN_PROGRESS || !IN_PROGRESS_PATHS.includes(path))

function App() {
  return (
    <LayoutProvider>
      <BrowserRouter basename="/ryan-medlin-design/">
        <Navigation />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {projectRoutes.map(([path, element]) => (
            <Route key={path} path={path} element={element} />
          ))}
          <Route path="/graphic-design/editorial" element={<GraphicDesignPage key="editorial" page={GALLERY_PAGES.editorial} />} />
          <Route path="/graphic-design/posters" element={<GraphicDesignPage key="posters" page={GALLERY_PAGES.posters} />} />
          <Route path="/graphic-design/ephemera" element={<GraphicDesignPage key="ephemera" page={GALLERY_PAGES.ephemera} />} />
          <Route path="/graphic-design/campaigns" element={<GraphicDesignPage key="campaigns" page={GALLERY_PAGES.campaigns} />} />
          {HeroSandbox && (
            <Route path="/sandbox/hero" element={<Suspense fallback={null}><HeroSandbox /></Suspense>} />
          )}
          {AmbientSandbox && (
            <Route path="/sandbox/ambient" element={<Suspense fallback={null}><AmbientSandbox /></Suspense>} />
          )}
          {/* Anything else, including a page left out of the live site: home. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Colophon />
      </BrowserRouter>
    </LayoutProvider>
  )
}

export default App
