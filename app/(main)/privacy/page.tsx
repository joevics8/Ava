import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';
import { CONTACT_EMAIL } from '@/lib/site';

const PATH = '/privacy';
const TITLE = 'Privacy Policy';
const DESCRIPTION = 'What Verm and Ava collect, why, who processes it, how long it is kept, and how to delete it. Calculator inputs never leave your browser.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function PrivacyPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION}>
      <p>Verm is a health information website. Ava is its assistant on Telegram. Health information is sensitive, so this page says plainly what we collect, why we collect it, who helps us process it and what you can do about it.</p>

      <h2>On the website: calculators and guides</h2>
      <ul>
        <li>What you enter into a calculator is worked out in your browser. It is not sent to our servers, put in the page address, or shared with advertisers or analytics, and it is not saved. The one exception is the pregnancy countdown: if you tick the box to remember your date, that date (and whether it is a last-period or due date) is kept in your browser&rsquo;s local storage on that device only. We never receive it, and you can remove it with the button on the tool or by clearing your site data.</li>
        <li>To show the Premium price for your region, the page asks our server for your country. The country comes from your IP address through our hosting provider. We do not store it or link it to you.</li>
        <li>Like any website, our hosting provider keeps technical logs, such as IP address, browser type and the pages requested, for security and reliability.</li>
        <li>If you accept advertising cookies, Google may use cookies to show and measure ads on content pages. Ads are never matched to anything you type into a tool. See the <Link href="/cookie-policy" prefetch={false}>cookie policy</Link>.</li>
      </ul>

      <h2>If you use the contact form</h2>
      <ul>
        <li>We store the name (optional), email, topic, optional page address and message you send, so we can read and answer it.</li>
        <li>We forward a copy of the message to the site owner through a private Telegram bot, so we see it quickly.</li>
        <li>We use your email only to reply. We keep contact messages for up to 12 months, or until you ask us to delete them. Please do not send health records or test results.</li>
      </ul>

      <h2>In Ava on Telegram</h2>
      <p>What Ava stores depends on what you tell her. It can include:</p>
      <ul>
        <li>Your Telegram ID and the name you give Ava, to identify your account.</li>
        <li>Your country, language and time settings.</li>
        <li>Cycle dates, symptoms, moods and other health logs you choose to share.</li>
        <li>Food, allergy and diet preferences you tell Ava about, so her suggestions fit you.</li>
        <li>Short summaries of things you mention, kept as &ldquo;memory&rdquo; so Ava can recall them.</li>
        <li>The text of your most recent messages with Ava. We keep about the last 10, up to 2,000 characters each, so she can follow a conversation. Older messages are deleted automatically. We do not keep a full transcript of everything you have said.</li>
        <li>Your subscription status if you use Premium. Payments are handled by Paystack. We do not see or store your card details.</li>
      </ul>

      <h2>Why we use it</h2>
      <p>We use your data to run Ava for you: to predict cycles, send reminders, answer questions, remember what you told her and manage your subscription. We also use it to keep the service secure and to fix problems.</p>

      <h2>What we never do</h2>
      <ul>
        <li>Sell your personal data.</li>
        <li>Share your health information with advertisers.</li>
        <li>Use what you tell Ava, or enter in a calculator, to target ads.</li>
        <li>Show ads inside Ava&rsquo;s chat, the dashboard or the sign-in page.</li>
      </ul>

      <h2>Who helps us process data</h2>
      <p>We use trusted providers to run the service, and each handles data only for that purpose:</p>
      <ul>
        <li><strong>Telegram</strong> carries your messages to and from Ava.</li>
        <li><strong>Supabase</strong> hosts our database.</li>
        <li><strong>Vercel</strong> hosts the website and the bot&rsquo;s backend.</li>
        <li><strong>Google</strong> provides the AI model that helps write Ava&rsquo;s replies, so the text of your message and the context needed to answer it is sent to it. Google also provides advertising on content pages if you consent.</li>
        <li><strong>Paystack</strong> processes Premium payments.</li>
      </ul>
      <p>These providers may store data in other countries. Their own privacy terms also apply.</p>

      <h2>How long we keep data</h2>
      <ul>
        <li>Free accounts: memory summaries are kept for about 14 days. Premium accounts: up to 5 months.</li>
        <li>Recent chat messages: only the latest ones, as described above.</li>
        <li>Cycle dates and profile settings: until you change or delete them.</li>
        <li>Everything is deleted when you delete your account.</li>
      </ul>

      <h2>Your choices and rights</h2>
      <ul>
        <li><strong>Delete your data.</strong> Message Ava &ldquo;delete my data&rdquo;, or choose Delete my account and data in the dashboard. Both remove your account and everything stored with it.</li>
        <li><strong>Correct your data.</strong> You can change your details in Ava&rsquo;s settings at any time.</li>
        <li><strong>Ask us.</strong> Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal data, or to object to it. Contact us and we will respond.</li>
        <li><strong>Cookies.</strong> You can change your advertising choice at any time on the cookie policy page.</li>
      </ul>

      <h2>Children</h2>
      <p>Verm and Ava are not directed at children. If you believe a child has given us personal data, contact us and we will delete it.</p>

      <h2>Security</h2>
      <p>We use access controls and encrypted connections, and we limit who can reach data. No online service can promise perfect security, so please do not share more than you are comfortable with.</p>

      <h2>Changes</h2>
      <p>We will update this page when our practices change and change the date at the top. For important changes we will also tell Ava&rsquo;s users in Telegram.</p>

      <h2>Contact</h2>
      <p>Questions or requests: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or use the <Link href="/contact" prefetch={false}>contact page</Link>.</p>
    </InfoPage>
  );
}
