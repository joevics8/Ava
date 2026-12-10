import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';

const PATH = '/terms';
const TITLE = 'Terms of Service';
const DESCRIPTION = 'The terms for using Verm and Ava: general information only, not medical advice; your account; Premium billing; acceptable use.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function TermsPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION}>
      <p>By using the Verm website or its Telegram assistant Ava, you agree to these terms. If you do not agree, please do not use them.</p>

      <h2>Not medical advice</h2>
      <p>Verm and Ava provide general wellness information and cycle tracking only. Nothing is medical advice, a diagnosis or a treatment plan, and Ava is not a doctor. Always consult a qualified healthcare provider about medical concerns, and call your local emergency number in an emergency. Read the full <Link href="/medical-disclaimer" prefetch={false}>medical disclaimer</Link>.</p>

      <h2>Using the calculators and guides</h2>
      <p>Calculators give estimates based on typical patterns and the information you enter. They can be wrong for you. Do not use them as your only method of contraception or as a substitute for tests or professional care.</p>

      <h2>Ava and AI</h2>
      <p>Ava uses artificial intelligence and can make mistakes or give incomplete or out-of-date information. Check anything important with a qualified professional. You are responsible for how you use what Ava tells you.</p>

      <h2>Your account</h2>
      <p>Your Telegram account is your identity on Ava. You are responsible for keeping it secure and for activity under it. You can delete your data at any time, as explained in the <Link href="/privacy" prefetch={false}>privacy policy</Link>.</p>

      <h2>Premium subscription</h2>
      <p>Premium subscriptions are billed monthly through Paystack. The price depends on your region and is shown on the pricing section of the home page and in Ava before you pay. Cancellations take effect at the end of the billing period. Prices and features may change, and we will tell you before a change affects your plan.</p>

      <h2>Acceptable use</h2>
      <p>Do not misuse or abuse our systems. Do not try to access other people&rsquo;s accounts, overload the service, copy the content in bulk or use it to harm others. We may suspend accounts that break these terms.</p>

      <h2>Content and ownership</h2>
      <p>The text, design and tools on Verm belong to us or our licensors. You may use them for your own personal, non-commercial purposes and may quote short extracts with a link back to the page.</p>

      <h2>Links to other sites</h2>
      <p>We link to other websites, such as public-health bodies. We do not control them and are not responsible for their content.</p>

      <h2>Limits of liability</h2>
      <p>We work to keep the service accurate and available, but we provide it as is, without guarantees, and we cannot promise it will always be error-free or uninterrupted. To the extent the law allows, we are not liable for loss or harm that comes from relying on the information or from using the service.</p>

      <h2>Changes</h2>
      <p>We may update these terms and will change the date above when we do. Continuing to use Verm or Ava after a change means you accept the new terms.</p>

      <h2>Contact</h2>
      <p>Questions about these terms? Use the <Link href="/contact" prefetch={false}>contact page</Link>.</p>
    </InfoPage>
  );
}
