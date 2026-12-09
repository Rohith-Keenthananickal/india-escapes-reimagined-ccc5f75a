import { Shield } from 'lucide-react';
import LegalDocumentPage, { LegalSection } from '@/components/LegalDocumentPage';

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    number: 1,
    title: 'Who we are',
    paragraphs: [
      <>
        Hevan Connect Travel Private Limited (CIN: U52291KL2025PTC092533), trading as TripHavenCo
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;), is the Data Fiduciary for personal data collected
        through{' '}
        <a
          href="https://www.triphavenco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1A8491] font-medium hover:underline"
        >
          www.triphavenco.com
        </a>
        . Our registered office is Regus Skyline Upper Crest, Infopark Road, Kakkanad, Kochi,
        Kerala – 682030.
      </>,
    ],
  },
  {
    number: 2,
    title: 'Scope',
    paragraphs: [
      'This policy covers the pre-launch website only. A separate policy will apply when the TripHavenCo app and bookings go live, and you will be shown it before you use those services.',
    ],
  },
  {
    number: 3,
    title: 'Data we collect',
    bullets: [
      {
        label: 'Details you give us:',
        text: 'name, mobile number, email address, city or area, your interest (traveller, host, experience provider or community partner), and any message you send.',
      },
      {
        label: 'Technical data:',
        text: 'device and browser type, IP address, pages visited and approximate location from IP, collected through cookies or similar tools.',
      },
    ],
    closingParagraphs: [
      'We do not collect payment details, identity documents or precise location through this website.',
    ],
  },
  {
    number: 4,
    title: 'Why we use your data',
    bullets: [
      { text: 'To respond to your enquiries.' },
      { text: 'To manage the waitlist and tell you about launch.' },
      { text: 'To understand how the website is used and improve it.' },
      { text: 'To prevent misuse and meet legal obligations.' },
    ],
    closingParagraphs: [
      'We process your data on the basis of your consent, and for the legitimate uses permitted by the DPDP Act, 2023.',
    ],
  },
  {
    number: 5,
    title: 'Sharing',
    paragraphs: [
      'We do not sell your personal data. We may share it with service providers who help us run the website, email, messaging and analytics, under confidentiality and data-protection obligations. We may also share it with authorities where the law requires.',
    ],
  },
  {
    number: 6,
    title: 'Cookies',
    paragraphs: [
      'We use cookies for basic website functioning and analytics. You can control or block cookies in your browser settings, although some features may not work.',
    ],
  },
  {
    number: 7,
    title: 'Retention',
    paragraphs: [
      'We keep your data only as long as needed for the purposes above, or as the law requires. Waitlist details are deleted or anonymised when you withdraw consent or ask us to delete them, unless we must retain them by law.',
    ],
  },
  {
    number: 8,
    title: 'Security',
    paragraphs: [
      'We use reasonable technical and organisational safeguards to protect your data. No online system is completely secure, and we will notify you and the authorities of any breach as the law requires.',
    ],
  },
  {
    number: 9,
    title: 'Your rights',
    paragraphs: ['You may:'],
    bullets: [
      { text: 'request access to the data we hold about you;' },
      { text: 'ask us to correct or update it;' },
      { text: 'ask us to erase it;' },
      { text: 'withdraw consent at any time;' },
      {
        text: 'nominate another person to exercise your rights in the event of your death or incapacity;',
      },
      { text: 'raise a grievance.' },
    ],
    closingParagraphs: [
      'Write to the Grievance Officer below. Withdrawing consent does not affect processing done before the withdrawal. If you are unhappy with our response, you may approach the Data Protection Board of India.',
    ],
  },
  {
    number: 10,
    title: 'Children',
    paragraphs: [
      'This website is meant for adults. We do not knowingly collect data from anyone under 18. If you believe a child has given us data, contact us and we will delete it.',
    ],
  },
  {
    number: 11,
    title: 'International transfers',
    paragraphs: [
      'Your data may be processed on servers outside India by our service providers. We will transfer data only where the law permits.',
    ],
  },
  {
    number: 12,
    title: 'Changes',
    paragraphs: ['We may update this policy and will publish the revised version with a new date.'],
  },
];

const PrivacyPolicy = () => {
  return (
    <LegalDocumentPage
      badgeLabel="Privacy Policy"
      badgeIcon={Shield}
      title="TripHavenCo – Privacy Policy"
      subtitle="How Hevan Connect Travel Private Limited collects, uses, and protects your personal data on the TripHavenCo pre-launch website."
      effectiveDate="08-12-2026"
      siblingLink={{
        prompt: 'Also review our',
        label: 'Terms of Use',
        to: '/terms',
      }}
      sections={PRIVACY_SECTIONS}
      grievanceSectionNumber={13}
      grievanceSectionTitle="Grievance Officer and data protection contact"
      grievance={{
        name: 'Rajiv Nair',
        email: 'rajiv@triphavenco.com',
        phone: '+91 8129111296',
        address:
          'Hevan Connect Travel Private Limited, Regus Skyline Upper Crest, Infopark Road, Kakkanad, Kochi, Kerala – 682030',
      }}
    />
  );
};

export default PrivacyPolicy;
