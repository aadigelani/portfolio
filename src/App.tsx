import React, { useCallback, useState } from 'react';
import { PcbBootLoader } from './components/PcbBootLoader';
import { PcbWorldScene } from './components/PcbWorldScene';
import { SchematicPanel } from './components/SchematicPanel';
import type { SectionKey, PcbComponentMeta } from './pcb3d/pcbSpecs';

export const App: React.FC = () => {
  const [booted, setBooted] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);
  const [activeMeta, setActiveMeta] = useState<PcbComponentMeta | null>(null);
  // NAND(0,0) = 1, matching the Logic panel's initial inputs
  const [logicOutput, setLogicOutput] = useState(true);
  // True from the moment a new component is clicked until its panel swaps in
  const [switching, setSwitching] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  const handleSelectSection = useCallback(
    (sectionKey: SectionKey, meta: PcbComponentMeta) => {
      setActiveSection(sectionKey);
      setActiveMeta(meta);
      setSwitching(false);
    },
    [],
  );

  const handleCloseSection = useCallback(() => {
    setActiveSection(null);
    setActiveMeta(null);
    setSwitching(false);
  }, []);

  const handleBeginSelect = useCallback(() => setSwitching(true), []);

  const handleLogicOutput = useCallback((out: boolean) => {
    setLogicOutput(out); // flows to PcbWorldScene, which drives the U3 LED
  }, []);

  return (
    <>
      {!booted && <PcbBootLoader onComplete={handleBootComplete} />}
      {booted && (
        <>
          <PcbWorldScene
            active={booted}
            onSelectSection={handleSelectSection}
            onCloseSection={handleCloseSection}
            activeSectionKey={activeSection}
            onBeginSelect={handleBeginSelect}
            logicOutput={logicOutput}
          />
          <SchematicPanel
            meta={activeMeta}
            sectionKey={activeSection}
            switching={switching}
            onClose={handleCloseSection}
            onLogicOutput={handleLogicOutput}
          />
        </>
      )}
    </>
  );
};

export default App;
