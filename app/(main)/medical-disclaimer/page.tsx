import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';

const PATH = '/medical-disclaimer';
const TITLE = 'Medical Disclaimer';
const DESCRIPTION = 'Verm and Ava give general health information for education only, not medical advice. Read the limits of our tools and when to seek urgent care.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function MedicalDisclaimerPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION}>
      <p>Everything on Verm, and everything Ava says in Telegram, is general health information for education only. Please read this page before relying on any of it.</p>

      <h2>Not medical advice</h2>
      <p>Our calculators, guides and chat replies are not medical advice, a diagnosis or a treatment plan. They do not create a doctor-patient relationship, and they do not replace a consultation with a doctor, midwife, pharmacist, nurse or other qualified clinician. Never ignore professional advice, or delay seeking it, because of something you read here.</p>

      <h2>In an emergency</h2>
      <p>If you think you or someone else is in danger, call your local emergency number or go to the nearest emergency department. Seek urgent care for heavy bleeding, severe or one-sided abdominal pain, fainting, difficulty breathing, chest pain, a seizure, signs of a serious allergic reaction, thoughts of harming yourself, or any symptom that frightens you. Do not wait for a calculator, an article or a chat reply.</p>

      <h2>Limits of our calculators</h2>
      <ul>
        <li>Results are estimates based on typical patterns. Your body, cycle, pregnancy or baby may differ.</li>
        <li>A calculator does not know your health history, medicines or test results.</li>
        <li>Tools about fertile days, ovulation or the &ldquo;safe period&rdquo; cannot be relied on to prevent pregnancy. Use a reliable contraceptive method and ask a clinician.</li>
        <li>Tools about emergency contraception, missed pills, infections, vaccines and test results show general guidance. Check with a pharmacist or clinician before you act on them.</li>
        <li>Folklore tools, such as the Chinese gender chart, are for fun and are not accurate.</li>
      </ul>

      <h2>Ava and artificial intelligence</h2>
      <p>Ava is an AI companion. She can make mistakes, misunderstand you or give information that is incomplete or out of date. She is not a doctor and cannot examine you, order tests or prescribe medicine. Check anything important with a qualified professional.</p>

      <h2>Accuracy and currency</h2>
      <p>We work to keep content accurate and up to date, but medical guidance changes and differs between countries. We cannot guarantee that a page is complete, current or right for your situation. Dates on a page show when it was last updated. See our <Link href="/editorial-policy" prefetch={false}>editorial policy</Link> for how content is checked.</p>

      <h2>Medical reviewers</h2>
      <p>A page names a medical reviewer only if a qualified clinician has actually reviewed it. If a page shows no reviewer, it has not had a clinical review.</p>

      <h2>Third-party links</h2>
      <p>Pages may link to other websites, such as health services and public-health bodies. We do not control those sites and are not responsible for their content.</p>

      <h2>Your responsibility</h2>
      <p>You are responsible for decisions about your health and your family&rsquo;s health. If you are unsure, ask a clinician. Questions about this page can be sent through our <Link href="/contact" prefetch={false}>contact page</Link>.</p>
    </InfoPage>
  );
}
