import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';
import { BOT_URL } from '@/lib/site';

const PATH = '/about';
const TITLE = 'About Verm';
const DESCRIPTION = 'Verm is a free health information site with private calculators and plain-language guides. Learn who we are, how we work and what we do not do.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function AboutPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION} type="AboutPage" updated={false}>
      <p>Verm is a free health information website. It offers private calculators and plain-language guides about periods, fertility, pregnancy, babies and everyday health. Verm is made by the team behind Ava, a health companion that lives in Telegram.</p>

      <h2>What we do</h2>
      <ul>
        <li><strong>Calculators.</strong> Tools that turn dates and numbers into clear estimates, such as when a period is likely, which days are fertile or when to take a pregnancy test. Each tool explains how it works and what it cannot tell you.</li>
        <li><strong>Guides.</strong> Articles that explain a topic in plain language, with the limits of the evidence stated and a clear note on when to see a clinician.</li>
        <li><strong>Ava on Telegram.</strong> A chat companion that can answer questions, track your cycle with you and send reminders. <a href={BOT_URL} rel="noopener">Open Ava on Telegram</a>.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We are not a clinic, and nothing here is medical advice, a diagnosis or a treatment plan.</li>
        <li>We do not sell your health data or share it with advertisers.</li>
        <li>We do not save what you type into a calculator. It is worked out in your browser.</li>
        <li>We do not tell you what to do about a health emergency. If you think you are in danger, contact your local emergency number or a clinician.</li>
      </ul>

      <h2>How our content is made</h2>
      <p>Every tool and guide is built from published public-health guidance, such as pages from the NHS, the World Health Organization, the US Centers for Disease Control and Prevention and professional bodies. Each tool page lists its sources. Some content is drafted with the help of AI tools and then goes through our editorial checks before it is published. Read the full process in our <Link href="/editorial-policy" prefetch={false}>editorial policy</Link>.</p>
      <p>A page only shows a medical reviewer when a named, qualified clinician has actually reviewed it. Until then, pages say they are general information and point you to the disclaimer. Our <Link href="/medical-disclaimer" prefetch={false}>medical disclaimer</Link> explains the limits in full.</p>

      <h2>How Verm is funded</h2>
      <p>The tools and guides are free to use. We show some advertising on content pages, and only after you accept advertising cookies. We never place ads inside Ava&rsquo;s chat, the dashboard or the sign-in page. Ava also has a paid Premium plan with extra features. Advertising and payments never decide what a page says. See the <Link href="/cookie-policy" prefetch={false}>cookie policy</Link> for how consent works.</p>

      <h2>Who to contact</h2>
      <p>Spotted a mistake, or want to ask about something on the site? Use the <Link href="/contact" prefetch={false}>contact page</Link>. We take corrections seriously and fix errors quickly.</p>
    </InfoPage>
  );
}
