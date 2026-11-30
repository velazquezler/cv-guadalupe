import {useEffect, useState} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Center} from '@astryxdesign/core/Center';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Switch} from '@astryxdesign/core/Switch';
import {Theme} from '@astryxdesign/core/theme';
import {TopNav, TopNavHeading} from '@astryxdesign/core/TopNav';
import {Moon, Sun} from 'lucide-react';
import {themes, defaultThemeSlug} from './astryx-themes';
import {AboutSection} from './components/AboutSection';
import {ContactFooter} from './components/ContactFooter';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {HeroProfile} from './components/HeroProfile';
import {SkillsSection} from './components/SkillsSection';
import {cvData} from './data/cvData';

type ColorMode = 'light' | 'dark';

const STORAGE_KEY = 'cv-color-mode';

function getInitialMode(): ColorMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [mode, setMode] = useState<ColorMode>(getInitialMode);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <AppShell
        variant="surface"
        contentPadding={6}
        topNav={
          <TopNav
            label="Navegación principal del currículum"
            heading={<TopNavHeading heading="Currículum Vitae" />}
            endContent={
              <HStack className="no-print" gap={2} vAlign="center">
                <Icon icon={Sun} size="sm" color="secondary" />
                <Switch
                  label={
                    mode === 'dark'
                      ? 'Cambiar a modo claro'
                      : 'Cambiar a modo oscuro'
                  }
                  isLabelHidden
                  size="sm"
                  value={mode === 'dark'}
                  onChange={checked => setMode(checked ? 'dark' : 'light')}
                />
                <Icon icon={Moon} size="sm" color="secondary" />
              </HStack>
            }
          />
        }>
        <Center axis="horizontal" width="100%">
          <VStack gap={6} width="100%" maxWidth={900}>
            <HeroProfile profile={cvData.profile} />
            <AboutSection about={cvData.about} />
            <EducationSection education={cvData.education} />
            <ExperienceSection experience={cvData.experience} />
            <SkillsSection skills={cvData.skills} />
            <ContactFooter profile={cvData.profile} />
          </VStack>
        </Center>
      </AppShell>
    </Theme>
  );
}
