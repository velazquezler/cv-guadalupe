import {Avatar} from '@astryxdesign/core/Avatar';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Section} from '@astryxdesign/core/Section';
import {Text} from '@astryxdesign/core/Text';
import {Download} from 'lucide-react';
import type {ProfileData} from '../data/cvData';

interface HeroProfileProps {
  profile: ProfileData;
}

export function HeroProfile({profile}: HeroProfileProps) {
  return (
    <Section variant="section" padding={6}>
      <HStack gap={6} vAlign="center" hAlign="between" wrap="wrap">
        <HStack gap={5} vAlign="center" wrap="wrap">
          <Avatar
            name={profile.name}
            src={profile.avatarSrc}
            alt={profile.avatarAlt}
            size={96}
            shape="circle"
          />
          <VStack gap={1.5}>
            <Heading level={1}>{profile.name}</Heading>
            <Text type="large" weight="medium" color="secondary" as="p">
              {profile.role}
            </Text>
            <HStack gap={3} wrap="wrap" vAlign="center">
              <Text type="supporting" color="secondary">
                {profile.location}
              </Text>
              <Text type="supporting" color="secondary">
                ·
              </Text>
              <Link href={`tel:${profile.phone}`} type="supporting">
                {profile.phone}
              </Link>
              <Text type="supporting" color="secondary">
                ·
              </Text>
              <Link href={`mailto:${profile.email}`} type="supporting">
                {profile.email}
              </Link>
            </HStack>
          </VStack>
        </HStack>

        <HStack className="no-print">
          <Button
            label="Descargar PDF"
            variant="primary"
            icon={<Icon icon={Download} />}
            onClick={() => window.print()}
          />
        </HStack>
      </HStack>
    </Section>
  );
}
