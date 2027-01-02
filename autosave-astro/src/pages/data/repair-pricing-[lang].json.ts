import type { APIRoute, GetStaticPaths } from 'astro';
import { getLocalizedRepairPricing } from '../../data/repair-pricing';
import type { Language } from '../../lib/i18n';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { lang: 'ar' } },
  { params: { lang: 'en' } },
];

export const GET: APIRoute = ({ params }) => {
  const lang: Language = params.lang === 'en' ? 'en' : 'ar';
  const payload = getLocalizedRepairPricing(lang);

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
