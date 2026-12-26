import type { Metadata } from 'next';
import { RegionalHubTemplate } from '@/components/RegionalHubTemplate';
import { SITE } from '@/data/siteConfig';
import { getRegionalHubByPath } from '@/lib/catalog';

const HUB_PATH = 'fountain-manufacturer-resorts-hotels';
const hub = getRegionalHubByPath(HUB_PATH);

export const metadata: Metadata = {
  title: hub.title,
  description: hub.desc,
  alternates: { canonical: `${SITE.url}/${HUB_PATH}` },
};

export default function RegionalHubPage() {
  return <RegionalHubTemplate hub={hub} />;
}
