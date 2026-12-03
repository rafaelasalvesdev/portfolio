// src/App.jsx
import TacticalBackdrop from './components/ui/TacticalBackdrop';
import TopTelemetryBar from './components/TopTelemetryBar';
import HeroUnit from './components/HeroUnit';
import GuidebookTabs from './components/GuidebookTabs';
import ProfileDossier from './components/ProfileDossier';
import DirectivesLog from './components/DirectivesLog';
import ProjectArchive from './components/ProjectArchive';
import TransmissionContact from './components/TransmissionContact';

/**
 * Root semantic layout.
 * Keeps top-level assembly declarative and easy to scan.
 */
export default function App() {
  return (
    <div className="relative min-h-screen text-bone">
      {/* Fixed Full-Screen Tactical Background */}
      <TacticalBackdrop />

      {/* Foreground Portfolio Content (untouched widths & layout) */}
      <div className="relative z-10">
        <TopTelemetryBar />
        <HeroUnit />
        <GuidebookTabs />

        <main>
          <ProfileDossier />
          <DirectivesLog />
          <ProjectArchive />
        </main>

        <TransmissionContact />
      </div>
    </div>
  );
}
