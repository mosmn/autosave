/**
 * Internal linking utility for programmatic SEO pages.
 * Provides related page suggestions based on data cross-references.
 */
import type { Language } from './i18n';
import { services, getServiceBySlug } from '../data/services';
import { getCityBySlug, getIndexableCities } from '../data/cities';
import { components, getComponentBySlug } from '../data/components';
import { symptoms, getSymptomBySlug } from '../data/symptoms';
import { getAllFreonSpecs } from '../data/freon-specs';

export type PageType = 'city' | 'service' | 'symptom' | 'component' | 'brand';

export interface InternalLink {
  title: string;
  href: string;
  description?: string;
}

/**
 * Get the base path prefix for a given language.
 */
function langPrefix(lang: Language): string {
  return lang === 'ar' ? '' : '/en';
}

/**
 * Get related city links (excluding the current city).
 */
export function getRelatedCities(
  currentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  return getIndexableCities()
    .filter((c) => c.slug !== currentSlug)
    .slice(0, limit)
    .map((c) => ({
      title: lang === 'ar' ? c.nameAr : c.nameEn,
      href: `${langPrefix(lang)}/services/${c.slug}/`,
      description: lang === 'ar' ? c.regionAr : c.regionEn,
    }));
}

/**
 * Get related service links (excluding the current service).
 */
export function getRelatedServices(
  currentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  return services
    .filter((s) => s.slug !== currentSlug)
    .slice(0, limit)
    .map((s) => ({
      title: lang === 'ar' ? s.nameAr : s.nameEn,
      href: `${langPrefix(lang)}/services/${s.slug}/`,
      description: lang === 'ar' ? s.descriptionAr.slice(0, 80) + '...' : s.descriptionEn.slice(0, 80) + '...',
    }));
}

/**
 * Get related symptom links based on relatedSymptomSlugs from a symptom.
 */
export function getRelatedSymptoms(
  currentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  const current = getSymptomBySlug(currentSlug);
  if (!current) {
    return symptoms
      .filter((s) => s.slug !== currentSlug)
      .slice(0, limit)
      .map((s) => ({
        title: lang === 'ar' ? s.titleAr : s.titleEn,
        href: `${langPrefix(lang)}/symptoms/${s.slug}/`,
      }));
  }

  // Prefer explicitly related symptoms, then fill with others
  const related = current.relatedSymptomSlugs
    .map((slug) => getSymptomBySlug(slug))
    .filter(Boolean)
    .map((s) => ({
      title: lang === 'ar' ? s!.titleAr : s!.titleEn,
      href: `${langPrefix(lang)}/symptoms/${s!.slug}/`,
    }));

  if (related.length >= limit) return related.slice(0, limit);

  const remaining = symptoms
    .filter((s) => s.slug !== currentSlug && !current.relatedSymptomSlugs.includes(s.slug))
    .slice(0, limit - related.length)
    .map((s) => ({
      title: lang === 'ar' ? s.titleAr : s.titleEn,
      href: `${langPrefix(lang)}/symptoms/${s.slug}/`,
    }));

  return [...related, ...remaining].slice(0, limit);
}

/**
 * Get related component links based on relatedComponentSlugs from a symptom.
 */
export function getRelatedComponents(
  currentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  const current = getSymptomBySlug(currentSlug);
  if (current?.relatedComponentSlugs?.length) {
    return current.relatedComponentSlugs
      .map((slug) => getComponentBySlug(slug))
      .filter(Boolean)
      .slice(0, limit)
      .map((c) => ({
        title: lang === 'ar' ? c!.nameAr : c!.nameEn,
        href: `${langPrefix(lang)}/parts/${c!.slug}/`,
        description: lang === 'ar' ? c!.descriptionAr.slice(0, 80) + '...' : c!.descriptionEn.slice(0, 80) + '...',
      }));
  }

  return components
    .filter((c) => c.slug !== currentSlug)
    .slice(0, limit)
    .map((c) => ({
      title: lang === 'ar' ? c.nameAr : c.nameEn,
      href: `${langPrefix(lang)}/parts/${c.slug}/`,
      description: lang === 'ar' ? c.descriptionAr.slice(0, 80) + '...' : c.descriptionEn.slice(0, 80) + '...',
    }));
}

/**
 * Get localized links to core commercial hub pages (/services/riyadh/, /pricing/, /contact/).
 */
export function getCommercialHubLinks(lang: Language): InternalLink[] {
  const prefix = langPrefix(lang);
  return [
    {
      title: lang === 'ar' ? 'صيانة مكيف السيارات في الرياض' : 'Car AC Service in Riyadh',
      href: `${prefix}/services/riyadh/`,
      description:
        lang === 'ar'
          ? 'فحص ليزر وتعبئة فريون بميزان إلكتروني وإصلاح شامل لجميع أحياء الرياض.'
          : 'Laser leak testing, digital scale recharge, and full AC repair across Riyadh.',
    },
    {
      title: lang === 'ar' ? 'الأسعار وباقات الصيانة' : 'Transparent Pricing & Packages',
      href: `${prefix}/pricing/`,
      description:
        lang === 'ar'
          ? 'اطلع على تفاصيل التسعير والضمان وخيارات الصيانة المتاحة لسيارتك.'
          : 'Review clear AC service pricing, warranty coverage, and inspection options.',
    },
    {
      title: lang === 'ar' ? 'تواصل معنا وحجز موعد' : 'Contact Us & Book Inspection',
      href: `${prefix}/contact/`,
      description:
        lang === 'ar'
          ? 'احجز موعد الفحص في الورشة أو اطلب عرض سعر مباشر لفريق اوتو سيف.'
          : 'Schedule a workshop inspection or request a direct quote from Auto Save.',
    },
  ];
}

/**
 * Get related indexable freon-capacity brand guide links (never linking to noindex /car-ac/* routes).
 */
export function getRelatedBrands(
  currentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  const seenBrands = new Set<string>();
  const links: InternalLink[] = [];

  for (const spec of getAllFreonSpecs()) {
    if (spec.brandSlug === currentSlug || seenBrands.has(spec.brandSlug)) {
      continue;
    }
    seenBrands.add(spec.brandSlug);
    links.push({
      title:
        lang === 'ar'
          ? `فريون ${spec.brandNameAr} ${spec.modelNameAr}`
          : `${spec.brandNameEn} ${spec.modelNameEn} Freon Specs`,
      href: `${langPrefix(lang)}/tools/freon-capacity/${spec.brandSlug}/${spec.modelSlug}/`,
    });
    if (links.length >= limit) break;
  }

  return links;
}

/**
 * Get services related to a component (based on partsInvolved in services data).
 */
export function getServicesForComponent(
  componentSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  return services
    .filter((s) => s.partsInvolved.includes(componentSlug))
    .slice(0, limit)
    .map((s) => ({
      title: lang === 'ar' ? s.nameAr : s.nameEn,
      href: `${langPrefix(lang)}/services/${s.slug}/`,
      description: lang === 'ar' ? s.descriptionAr.slice(0, 80) + '...' : s.descriptionEn.slice(0, 80) + '...',
    }));
}

/**
 * Get components related to a service (based on partsInvolved).
 */
export function getComponentsForService(
  serviceSlug: string,
  lang: Language,
  limit: number = 5
): InternalLink[] {
  const service = getServiceBySlug(serviceSlug);
  if (!service) return [];

  return service.partsInvolved
    .map((slug) => getComponentBySlug(slug))
    .filter(Boolean)
    .slice(0, limit)
    .map((c) => ({
      title: lang === 'ar' ? c!.nameAr : c!.nameEn,
      href: `${langPrefix(lang)}/parts/${c!.slug}/`,
    }));
}

/**
 * Get a mixed set of related pages for any page type (for footer cross-links).
 */
export function getCrossLinks(
  lang: Language,
  limit: number = 6
): InternalLink[] {
  const prefix = langPrefix(lang);
  const links: InternalLink[] = [];
  const indexableCities = getIndexableCities();

  // Top 2 cities
  indexableCities.slice(0, 2).forEach((c) =>
    links.push({
      title: lang === 'ar' ? `خدمة مكيف في ${c.nameAr}` : `AC Service in ${c.nameEn}`,
      href: `${prefix}/services/${c.slug}/`,
    })
  );

  // Top 2 services
  services.slice(0, 2).forEach((s) =>
    links.push({
      title: lang === 'ar' ? s.nameAr : s.nameEn,
      href: `${prefix}/services/${s.slug}/`,
    })
  );

  // Top symptom
  if (symptoms[0]) {
    links.push({
      title: lang === 'ar' ? symptoms[0].titleAr : symptoms[0].titleEn,
      href: `${prefix}/symptoms/${symptoms[0].slug}/`,
    });
  }

  // Commercial & reference hub links
  links.push(
    {
      title: lang === 'ar' ? 'أسعار صيانة مكيف السيارة' : 'Car AC Repair Pricing',
      href: `${prefix}/pricing/`,
    },
    {
      title: lang === 'ar' ? 'جدول كمية فريون السيارات' : 'Car AC Freon Capacity Chart',
      href: `${prefix}/tools/freon-capacity/`,
    },
    {
      title: lang === 'ar' ? 'تواصل معنا وحجز موعد' : 'Contact & Booking',
      href: `${prefix}/contact/`,
    }
  );

  return links.slice(0, limit);
}
