import {useEffect, useState} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Center} from '@astryxdesign/core/Center';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {Theme} from '@astryxdesign/core/theme';
import {TopNav, TopNavHeading} from '@astryxdesign/core/TopNav';
import {themes, defaultThemeSlug, type ThemeSlug} from './astryx-themes';
import {AboutSection} from './components/AboutSection';
import {ContactFooter} from './components/ContactFooter';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {HeroProfile} from './components/HeroProfile';
import {SkillsSection} from './components/SkillsSection';
import {cvData} from './data/cvData';

const STORAGE_KEY = 'cv-theme-slug';

function getInitialTheme(): ThemeSlug {
  if (typeof window === 'undefined') {
    return defaultThemeSlug;
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'neutral' || saved === 'y2k') {
    return saved;
  }
  return defaultThemeSlug;
}

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeSlug>(getInitialTheme);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, currentTheme);
  }, [currentTheme]);

  return (
    <Theme theme={themes[currentTheme]}>
      <AppShell
        variant="surface"
        contentPadding={6}
        topNav={
          <TopNav
            label="Navegación principal del currículum"
            heading={<TopNavHeading heading="Currículum Vitae" />}
            endContent={
              <HStack className="no-print" gap={2} vAlign="center">
                <Text type="supporting" color="secondary">
                  Neutral
                </Text>
                <Switch
                  label={
                    currentTheme === 'y2k'
                      ? 'Cambiar a tema Neutral'
                      : 'Cambiar a tema Y2K'
                  }
                  isLabelHidden
                  size="sm"
                  value={currentTheme === 'y2k'}
                  onChange={checked =>
                    setCurrentTheme(checked ? 'y2k' : 'neutral')
                  }
                />
                <Text type="supporting" color="secondary">
                  Y2K
                </Text>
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
