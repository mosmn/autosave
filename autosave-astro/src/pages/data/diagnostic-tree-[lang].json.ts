import type { APIRoute, GetStaticPaths } from 'astro';
import { getLocalizedDiagnosticTree } from '../../data/diagnostic-tree';
import type { Language } from '../../lib/i18n';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { lang: 'ar' } },
  { params: { lang: 'en' } },
];

export const GET: APIRoute = ({ params }) => {
  const lang: Language = params.lang === 'en' ? 'en' : 'ar';
  const payload = getLocalizedDiagnosticTree(lang);

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
