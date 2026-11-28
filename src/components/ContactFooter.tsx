import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {Mail, MapPin, Phone} from 'lucide-react';
import type {ProfileData} from '../data/cvData';

interface ContactFooterProps {
  profile: ProfileData;
}

export function ContactFooter({profile}: ContactFooterProps) {
  return (
    <Section variant="section" padding={6}>
      <VStack gap={4}>
        <Heading level={2}>Contacto</Heading>
        <Divider variant="subtle" />
        <HStack gap={6} wrap="wrap" vAlign="center" hAlign="between">
          <VStack gap={1}>
            <HStack gap={1.5} vAlign="center">
              <Icon icon={Phone} size="sm" color="secondary" />
              <Text type="label" color="secondary">
                Teléfono
              </Text>
            </HStack>
            <Link href={`tel:${profile.phone}`} isStandalone>
              {profile.phone}
            </Link>
          </VStack>
          <VStack gap={1}>
            <HStack gap={1.5} vAlign="center">
              <Icon icon={Mail} size="sm" color="secondary" />
              <Text type="label" color="secondary">
                Correo electrónico
              </Text>
            </HStack>
            <Link href={`mailto:${profile.email}`} isStandalone>
              {profile.email}
            </Link>
          </VStack>
          <VStack gap={1}>
            <HStack gap={1.5} vAlign="center">
              <Icon icon={MapPin} size="sm" color="secondary" />
              <Text type="label" color="secondary">
                Ubicación
              </Text>
            </HStack>
            <Text type="body" color="primary">
              {profile.location}
            </Text>
          </VStack>
        </HStack>
      </VStack>
    </Section>
  );
}
