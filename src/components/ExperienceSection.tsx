import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import type {ExperienceItem} from '../data/cvData';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({experience}: ExperienceSectionProps) {
  return (
    <Section variant="section" padding={6}>
      <VStack gap={4}>
        <Heading level={2}>Experiencia laboral</Heading>
        {experience.map((item, index) => (
          <VStack key={`${item.company}-${item.role}`} gap={2}>
            {index > 0 ? <Divider variant="subtle" /> : null}
            <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
              <Heading level={3}>{item.role}</Heading>
              <Text type="supporting" color="secondary" weight="medium">
                {item.period}
              </Text>
            </HStack>
            <HStack gap={2} wrap="wrap" vAlign="center">
              <Text type="body" weight="semibold" color="primary">
                {item.company}
              </Text>
              <Text type="supporting" color="secondary">
                ·
              </Text>
              <Text type="supporting" color="secondary">
                {item.location}
              </Text>
            </HStack>
            <VStack gap={1}>
              {item.activities.map(activity => (
                <Text key={activity} type="body" color="secondary" as="p">
                  • {activity}
                </Text>
              ))}
            </VStack>
          </VStack>
        ))}
      </VStack>
    </Section>
  );
}
