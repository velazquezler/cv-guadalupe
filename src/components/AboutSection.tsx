import {Heading} from '@astryxdesign/core/Heading';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';

interface AboutSectionProps {
  about: string;
}

export function AboutSection({about}: AboutSectionProps) {
  return (
    <Section variant="section" padding={6}>
      <VStack gap={3}>
        <Heading level={2}>Sobre mí</Heading>
        <Text type="body" color="primary" as="p">
          {about}
        </Text>
      </VStack>
    </Section>
  );
}
