import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Intro, hasCompletedIntro, markIntroCompleted } from './components/Intro';
import { NavDrawer } from './components/NavDrawer';

export const PLAY_INTRO_ONCE_PER_SESSION = false;

export function App() {
  const [showIntro, setShowIntro] = useState(() =>
    PLAY_INTRO_ONCE_PER_SESSION ? !hasCompletedIntro() : true
  );
  const [heroReady, setHeroReady] = useState(() =>
    PLAY_INTRO_ONCE_PER_SESSION ? hasCompletedIntro() : false
  );
  const [chromeVisible, setChromeVisible] = useState(false);
  const [drawerPanel, setDrawerPanel] = useState(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);

  const handleIntroTransitionStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    if (PLAY_INTRO_ONCE_PER_SESSION) {
      markIntroCompleted();
    }
    setHeroReady(true);
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (!showIntro) setHeroReady(true);
  }, [showIntro]);

  return (
    <div className={chromeVisible ? 'cinema-app is-chrome-visible' : 'cinema-app'}>
      {showIntro && (
        <Intro
          onTransitionStart={handleIntroTransitionStart}
          onComplete={handleIntroComplete}
        />
      )}
      <div inert={!heroReady} aria-hidden={!heroReady}>
        <Header
          onNavigateSection={(sectionId) => setDrawerPanel(sectionId)}
          onOpenTalk={() => setDrawerPanel('contact')}
        />
        <main id="main-content">
          <Hero
            ready={heroReady}
            activeIndex={activeProjectIndex}
            onSelectProject={setActiveProjectIndex}
            onOpenWorkDetails={() => setDrawerPanel('work')}
            onChromeVisibilityChange={setChromeVisible}
          />
        </main>
      </div>

      <NavDrawer
        panel={drawerPanel}
        activeProjectIndex={activeProjectIndex}
        onSelectPanel={setDrawerPanel}
        onSelectHeroProject={(idx) => setActiveProjectIndex(idx)}
        onClose={() => setDrawerPanel(null)}
      />
    </div>
  );
}

export default App;
