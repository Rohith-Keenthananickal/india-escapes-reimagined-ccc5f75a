import { ReactNode, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon, Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';

export interface LegalBulletItem {
  label?: string;
  text: string;
}

export interface LegalSection {
  number: number;
  title: string;
  paragraphs?: ReactNode[];
  bullets?: LegalBulletItem[];
  closingParagraphs?: ReactNode[];
}

export interface GrievanceContact {
  name: string;
  email: string;
  phone: string;
  address: string;
  responseNote?: string;
}

export interface LegalDocumentPageProps {
  badgeLabel: string;
  badgeIcon: LucideIcon;
  title: string;
  subtitle: string;
  effectiveDate: string;
  siblingLink: {
    label: string;
    to: string;
    prompt: string;
  };
  operatorCard?: {
    operator: string;
    registeredOffice: string;
    website: string;
    email?: string;
  };
  sections: LegalSection[];
  grievanceSectionNumber: number;
  grievanceSectionTitle: string;
  grievance: GrievanceContact;
  trailingSection?: LegalSection;
  footerTagline?: string;
}

/**
 * Shared layout for TripHavenCo legal policy pages (Privacy Policy and Terms of Use).
 */
const LegalDocumentPage = ({
  badgeLabel,
  badgeIcon: BadgeIcon,
  title,
  subtitle,
  effectiveDate,
  siblingLink,
  operatorCard,
  sections,
  grievanceSectionNumber,
  grievanceSectionTitle,
  grievance,
  trailingSection,
  footerTagline,
}: LegalDocumentPageProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  const renderSectionCard = (section: LegalSection) => (
    <article
      key={section.number}
      id={`section-${section.number}`}
      className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-xs scroll-mt-24"
    >
      <div className="flex items-start gap-3.5 mb-3">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 border border-teal-200 text-xs font-bold text-[#1A8491]">
          {section.number}
        </span>
        <h2 className="text-lg sm:text-xl font-bold font-heading text-gray-900 leading-snug pt-0.5">
          {section.title}
        </h2>
      </div>

      <div className="space-y-3 text-sm sm:text-[15px] text-gray-700 leading-relaxed sm:pl-10.5">
        {section.paragraphs?.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2 pt-1">
            {section.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2BB0BB]" />
                <span>
                  {bullet.label && (
                    <strong className="font-semibold text-gray-900">{bullet.label} </strong>
                  )}
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>
        )}

        {section.closingParagraphs?.map((paragraph, idx) => (
          <p key={`closing-${idx}`} className="pt-1">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFB] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 sm:py-14">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#1A8491] text-xs font-bold">
              <BadgeIcon className="w-3.5 h-3.5" />
              {badgeLabel}
            </div>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
              Effective Date: {effectiveDate}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-gray-900 tracking-tight mb-2">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            {subtitle}{' '}
            <span className="whitespace-nowrap">
              {siblingLink.prompt}{' '}
              <Link to={siblingLink.to} className="text-[#1A8491] font-semibold hover:underline">
                {siblingLink.label}
              </Link>
              .
            </span>
          </p>
        </header>

        {/* Operator Metadata Card */}
        {operatorCard && (
          <section className="rounded-2xl border border-teal-200/80 bg-white p-6 shadow-xs mb-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                  Operator
                </dt>
                <dd className="text-gray-900 font-medium">{operatorCard.operator}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                  Website{operatorCard.email ? ' & Email' : ''}
                </dt>
                <dd className="text-gray-900 font-medium flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={`https://${operatorCard.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1A8491] hover:underline"
                  >
                    {operatorCard.website}
                  </a>
                  {operatorCard.email && (
                    <>
                      <span className="text-gray-300">|</span>
                      <a
                        href={`mailto:${operatorCard.email}`}
                        className="text-[#1A8491] hover:underline"
                      >
                        {operatorCard.email}
                      </a>
                    </>
                  )}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">
                  Registered Office
                </dt>
                <dd className="text-gray-700">{operatorCard.registeredOffice}</dd>
              </div>
            </dl>
          </section>
        )}

        {/* Numbered Document Sections */}
        <div className="space-y-5">
          {sections.map(renderSectionCard)}

          {/* Grievance Officer Card */}
          <article
            id={`section-${grievanceSectionNumber}`}
            className="rounded-2xl border border-teal-200 bg-teal-50/40 p-6 sm:p-7 shadow-xs scroll-mt-24"
          >
            <div className="flex items-start gap-3.5 mb-4">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1A8491] text-xs font-bold text-white">
                {grievanceSectionNumber}
              </span>
              <h2 className="text-lg sm:text-xl font-bold font-heading text-gray-900 leading-snug pt-0.5">
                {grievanceSectionTitle}
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-gray-700 sm:pl-10.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#1A8491] shrink-0" />
                  <span>
                    <strong className="font-semibold text-gray-900">Name:</strong> {grievance.name}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1A8491] shrink-0" />
                  <span>
                    <strong className="font-semibold text-gray-900">Email:</strong>{' '}
                    <a
                      href={`mailto:${grievance.email}`}
                      className="text-[#1A8491] font-medium hover:underline"
                    >
                      {grievance.email}
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <Phone className="w-4 h-4 text-[#1A8491] shrink-0" />
                  <span>
                    <strong className="font-semibold text-gray-900">Phone / WhatsApp:</strong>{' '}
                    <a
                      href={`tel:${grievance.phone.replace(/\s+/g, '')}`}
                      className="text-[#1A8491] font-medium hover:underline"
                    >
                      {grievance.phone}
                    </a>
                  </span>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#1A8491] shrink-0 mt-1" />
                  <span>
                    <strong className="font-semibold text-gray-900">Address:</strong>{' '}
                    {grievance.address}
                  </span>
                </div>
              </div>

              {grievance.responseNote && (
                <p className="pt-1 text-gray-700 font-medium">{grievance.responseNote}</p>
              )}
            </div>
          </article>

          {trailingSection && renderSectionCard(trailingSection)}
        </div>

        {/* Footer Tagline */}
        {footerTagline && (
          <div className="mt-8 text-center text-sm text-gray-500 italic">{footerTagline}</div>
        )}
      </main>
    </div>
  );
};

export default LegalDocumentPage;
