import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';
import { CookieSettingsButton } from '@/components/site/CookieSettingsButton';

const PATH = '/cookie-policy';
const TITLE = 'Cookie Policy';
const DESCRIPTION = 'What cookies and similar storage Verm uses, how advertising consent works, and how to change or withdraw your choice at any time.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function CookiePolicyPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION}>
      <p>This page explains what cookies and similar technologies Verm uses and how you stay in control. It should be read with our <Link href="/privacy" prefetch={false}>privacy policy</Link>.</p>

      <h2>Your health data and cookies</h2>
      <p>What you type into a calculator is worked out in your browser. It is not stored in cookies, not put in the page address, and not sent to advertisers or analytics. Advertising is never matched to anything you enter in a tool.</p>

      <h2>What we use</h2>
      <ul>
        <li><strong>Your cookie choice.</strong> When you accept or decline, we save that choice in your browser&rsquo;s local storage so we do not ask again on every page. This is strictly necessary to remember your decision.</li>
        <li><strong>Advertising.</strong> If you accept, Google AdSense may set cookies or use similar identifiers to show and measure ads on content pages. If you decline, advertising and measurement storage stays denied and no consent is assumed.</li>
        <li><strong>Sign-in.</strong> If you sign in to the dashboard with Telegram, a session cookie keeps you signed in. It is needed for the dashboard to work.</li>
      </ul>

      <h2>How consent works</h2>
      <p>Before you choose, all advertising and analytics storage is denied by default, using Google Consent Mode. Your choice is sent to Google&rsquo;s tags when you accept or decline. Ads are not shown inside Ava&rsquo;s chat, the dashboard or the sign-in page, and the consent banner does not appear on them.</p>

      <h2>Change or withdraw your choice</h2>
      <p>You can change your mind at any time. The button below clears your saved choice and asks you again.</p>
      <p><CookieSettingsButton /></p>
      <p>You can also clear cookies and site data in your browser settings, and manage how Google uses data for ads in your Google account&rsquo;s ad settings.</p>

      <h2>Third parties</h2>
      <p>Google may process data for the ads it serves, under its own policies. We do not control those cookies. Our hosting and database providers may keep technical logs, such as your IP address and the pages requested, for security and reliability.</p>

      <h2>Questions</h2>
      <p>Contact us through the <Link href="/contact" prefetch={false}>contact page</Link>.</p>
    </InfoPage>
  );
}
