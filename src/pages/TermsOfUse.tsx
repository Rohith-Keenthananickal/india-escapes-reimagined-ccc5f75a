import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import LegalDocumentPage, { LegalSection } from '@/components/LegalDocumentPage';

const TERMS_SECTIONS: LegalSection[] = [
  {
    number: 1,
    title: 'Acceptance',
    paragraphs: [
      'By accessing this website, you agree to these Terms. If you do not agree, please do not use the website.',
    ],
  },
  {
    number: 2,
    title: 'Pre-Launch Status',
    paragraphs: [
      'TripHavenCo is currently in its pre-launch phase. Bookings, payments and the TripHavenCo mobile app are not yet available. Information on this website describes our vision and planned offerings. It is not an offer, a booking, or a guarantee that any service will be available on a given date or at all. Booking, payment, cancellation and refund terms will be published and shown to you for acceptance before any booking becomes possible.',
    ],
  },
  {
    number: 3,
    title: 'Purpose of the Website',
    paragraphs: [
      'This website provides general information about TripHavenCo. You can use it to contact us, join our waitlist, or express interest as a traveller, host, experience provider or community partner. It is not a booking channel.',
    ],
  },
  {
    number: 4,
    title: 'Eligibility',
    paragraphs: [
      'You must be at least 18 years old to submit information through this website. Please provide accurate details in any form you fill in.',
    ],
  },
  {
    number: 5,
    title: 'Information Accuracy',
    paragraphs: [
      'We try to keep content accurate and current, but we do not warrant that it is complete, error-free or up to date. Photographs, descriptions and illustrations are indicative only and may change before launch.',
    ],
  },
  {
    number: 6,
    title: 'Waitlist, Enquiries and Communications',
    paragraphs: [
      <>
        If you submit your details, you consent to our contacting you about TripHavenCo by email,
        phone, SMS or WhatsApp. You can withdraw consent or opt out at any time by writing to{' '}
        <a
          href="mailto:support@triphavenco.com"
          className="text-[#1A8491] font-medium hover:underline"
        >
          support@triphavenco.com
        </a>
        . Marketing messages will be sent only in line with applicable consent requirements.
      </>,
    ],
  },
  {
    number: 7,
    title: 'Privacy and Personal Data',
    paragraphs: [
      <>
        We process personal data in accordance with our{' '}
        <Link to="/privacy" className="text-[#1A8491] font-medium hover:underline">
          Privacy Policy
        </Link>{' '}
        and the Digital Personal Data Protection Act, 2023.
      </>,
    ],
  },
  {
    number: 8,
    title: 'Intellectual Property',
    paragraphs: [
      'All content on this website, including the TripHavenCo name, logo, tagline, designs, text, images and software, belongs to the Company or its licensors. You may view it for personal, non-commercial use. You may not copy, reproduce, scrape, modify, distribute or commercially use it without our prior written permission.',
    ],
  },
  {
    number: 9,
    title: 'Acceptable Use',
    paragraphs: [
      'You must not misuse the website. This includes attempting unauthorised access, introducing malicious code, using bots or scrapers, submitting false or misleading information, impersonating others, or using the website for unlawful purposes or unsolicited commercial promotion.',
    ],
  },
  {
    number: 10,
    title: 'Third-Party Links and Services',
    paragraphs: [
      'The website may link to or use third-party services (for example, analytics, maps or forms). We do not control them and are not responsible for their content or practices.',
    ],
  },
  {
    number: 11,
    title: 'Disclaimer and Limitation of Liability',
    paragraphs: [
      'The website is provided "as is" and "as available". To the extent permitted by law, the Company is not liable for losses arising from your use of, or reliance on, the website, or from interruptions or errors. Nothing in these Terms excludes liability that cannot lawfully be excluded, or limits your statutory consumer rights.',
    ],
  },
  {
    number: 12,
    title: 'Changes',
    paragraphs: [
      'We may update these Terms and will publish the revised version with a new date. Continued use of the website after an update means you accept it.',
    ],
  },
  {
    number: 13,
    title: 'Governing Law',
    paragraphs: [
      'These Terms are governed by the laws of India. Subject to mandatory consumer protection rights, the courts at Kochi, Kerala have jurisdiction.',
    ],
  },
];

const CONTACT_SECTION: LegalSection = {
  number: 15,
  title: 'Contact',
  paragraphs: [
    <>
      <a
        href="mailto:support@triphavenco.com"
        className="text-[#1A8491] font-medium hover:underline"
      >
        support@triphavenco.com
      </a>
    </>,
    <em key="launch-note" className="text-gray-600">
      Booking terms will be published at launch.
    </em>,
  ],
};

const TermsOfUse = () => {
  return (
    <LegalDocumentPage
      badgeLabel="Terms of Use"
      badgeIcon={FileText}
      title="TripHavenCo – Terms of Use"
      subtitle="The terms governing your access to and use of the TripHavenCo pre-launch website."
      effectiveDate="08-12-2026"
      siblingLink={{
        prompt: 'Also review our',
        label: 'Privacy Policy',
        to: '/privacy',
      }}
      operatorCard={{
        operator: 'Hevan Connect Travel Private Limited (CIN: U52291KL2025PTC092533), trading as TripHavenCo',
        registeredOffice:
          'Regus Skyline Upper Crest, Infopark Road, Kakkanad, Kochi, Kerala – 682030, India',
        website: 'www.triphavenco.com',
        email: 'support@triphavenco.com',
      }}
      sections={TERMS_SECTIONS}
      grievanceSectionNumber={14}
      grievanceSectionTitle="Grievance Officer"
      grievance={{
        name: 'Rajiv Nair',
        email: 'rajiv@triphavenco.com',
        phone: '+91 8129111296',
        address:
          'Hevan Connect Travel Private Limited, Regus Skyline Upper Crest, Infopark Road, Kakkanad, Kochi, Kerala – 682030',
        responseNote:
          'We will acknowledge complaints within 48 hours and aim to resolve them within one month.',
      }}
      trailingSection={CONTACT_SECTION}
      footerTagline="Tourism Belongs to the People."
    />
  );
};

export default TermsOfUse;
