import type { APIRoute, GetStaticPaths } from 'astro';
import { getLocalizedFreonSpecs } from '../../data/freon-specs';
import type { Language } from '../../lib/i18n';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { lang: 'ar' } },
  { params: { lang: 'en' } },
];

export const GET: APIRoute = ({ params }) => {
  const lang: Language = params.lang === 'en' ? 'en' : 'ar';
  const payload = getLocalizedFreonSpecs(lang);

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
