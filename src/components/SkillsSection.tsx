import {Heading} from '@astryxdesign/core/Heading';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Token} from '@astryxdesign/core/Token';

interface SkillsSectionProps {
  skills: string[];
}

export function SkillsSection({skills}: SkillsSectionProps) {
  return (
    <Section variant="section" padding={6}>
      <VStack gap={4}>
        <Heading level={2}>Habilidades</Heading>
        <HStack gap={2} wrap="wrap">
          {skills.map(skill => (
            <Token key={skill} label={skill} size="md" />
          ))}
        </HStack>
      </VStack>
    </Section>
  );
}
