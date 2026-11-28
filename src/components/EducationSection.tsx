import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import type {EducationItem} from '../data/cvData';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({education}: EducationSectionProps) {
  return (
    <Section variant="section" padding={6}>
      <VStack gap={4}>
        <Heading level={2}>Educación</Heading>
        {education.map((item, index) => (
          <VStack key={`${item.institution}-${item.degree}`} gap={2}>
            {index > 0 ? <Divider variant="subtle" /> : null}
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Heading level={3}>{item.degree}</Heading>
              <Text type="supporting" color="secondary" weight="medium">
                {item.period}
              </Text>
            </HStack>
            <HStack gap={2} wrap="wrap" vAlign="center">
              <Text type="body" weight="semibold" color="primary">
                {item.institution}
              </Text>
              <Text type="supporting" color="secondary">
                ·
              </Text>
              <Text type="supporting" color="secondary">
                {item.location}
              </Text>
            </HStack>
            <Text type="body" color="secondary" as="p">
              {item.focus}
            </Text>
          </VStack>
        ))}
      </VStack>
    </Section>
  );
}
