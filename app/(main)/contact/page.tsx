import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';
import { ContactForm } from '@/components/site/ContactForm';
import { BOT_URL, CONTACT_EMAIL } from '@/lib/site';

const PATH = '/contact';
const TITLE = 'Contact Verm';
const DESCRIPTION = 'How to reach the Verm team about corrections, privacy requests, advertising or account help. We cannot give personal medical advice.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function ContactPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION} updated={false}>
      <p>We read the messages we receive. The fastest way to get help with your account or Ava is in Telegram. For anything about the website, email us.</p>

      <h2>Send us a message</h2>
      <ContactForm />

      <h2>Email</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      <p>Please tell us which page you are writing about and include its address. Do not send health records, test results or other sensitive details by email.</p>

      <h2>Telegram</h2>
      <p>For account, billing or Premium questions, message Ava on <a href={BOT_URL} rel="noopener">Telegram</a>. To delete your data, send her &ldquo;delete my data&rdquo;, or use the dashboard.</p>

      <h2>What to contact us about</h2>
      <ul>
        <li><strong>Corrections.</strong> If you think something on a page is wrong or out of date, tell us what and where, and ideally a source. See the <Link href="/editorial-policy" prefetch={false}>editorial policy</Link> for how we handle corrections.</li>
        <li><strong>Privacy requests.</strong> To see, correct or delete your data, or to ask about our <Link href="/privacy" prefetch={false}>privacy policy</Link>.</li>
        <li><strong>Clinicians.</strong> If you are a qualified clinician and would like to review pages, get in touch.</li>
        <li><strong>Advertising and partnerships.</strong> We only work with partners whose products fit our standards, and we never let them influence what a page says.</li>
      </ul>

      <h2>What we cannot do</h2>
      <p>We cannot give personal medical advice, interpret your own test results or diagnose a problem by email or chat. If you are worried about your health, see a doctor, midwife, pharmacist or other qualified clinician. In an emergency, call your local emergency number.</p>
    </InfoPage>
  );
}
