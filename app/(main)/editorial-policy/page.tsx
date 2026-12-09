import Link from 'next/link';
import { InfoPage, infoMetadata } from '@/components/site/InfoPage';

const PATH = '/editorial-policy';
const TITLE = 'Editorial Policy';
const DESCRIPTION = 'How Verm researches, writes, checks, reviews and corrects its health calculators and guides, and how advertising and AI tools are handled.';

export const revalidate = 86400;
export const metadata = infoMetadata(PATH, TITLE, DESCRIPTION);

export default function EditorialPolicyPage() {
  return (
    <InfoPage path={PATH} title={TITLE} description={DESCRIPTION}>
      <p>Health information can affect real decisions, so we hold our content to a higher standard than most websites. This page explains how our calculators and guides are made and how we keep them accurate. It applies to every tool and article on Verm.</p>

      <h2>Our purpose</h2>
      <p>We explain health topics in plain language so that people can understand their bodies and ask better questions of their clinicians. We do not diagnose, prescribe or replace professional care. Where a topic needs a clinician, we say so clearly.</p>

      <h2>Where our information comes from</h2>
      <ul>
        <li>We build on published guidance from public-health and professional bodies, such as the NHS, the World Health Organization, the US Centers for Disease Control and Prevention and the American College of Obstetricians and Gynecologists.</li>
        <li>We prefer current guidance and recognise that it differs between countries. Where it differs, we say that the figures are typical and that your local service decides.</li>
        <li>Each tool page ends with a list of the sources behind it.</li>
        <li>We do not publish made-up statistics, invented studies or unsupported claims. If we cannot support a statement, we leave it out or word it with care.</li>
      </ul>

      <h2>How our calculators work</h2>
      <p>Calculators use published rules, such as standard cycle-length arithmetic or the licensed time windows for medicines. Each page describes the rule it uses, shows a worked example and states what the result cannot tell you. Calculators give estimates for typical patterns. They do not know your health history. What you enter stays in your browser and is not saved or sent anywhere.</p>

      <h2>Who writes and checks our content</h2>
      <p>Content is written and maintained by the Verm editorial team. We use AI tools to help draft and rewrite some pages. AI-assisted text is never published as it comes. It goes through our editorial checks, including checks for length, structure, risky health wording, placeholders, repeated text and duplicate titles, and it is compared with the sources before release.</p>
      <p>We do not claim that every page has been reviewed by a doctor. A medical reviewer is shown on a page only when a named, qualified clinician has really reviewed that page, with their credentials and the date of review. If a page does not show a reviewer, it has not been clinically reviewed, and our <Link href="/medical-disclaimer" prefetch={false}>medical disclaimer</Link> applies in full.</p>

      <h2>High-risk topics</h2>
      <p>Some topics carry more risk if they are misread, for example emergency contraception, missed contraceptive pills, sexually transmitted infections, test results, vaccines and symptoms in pregnancy. For these we use cautious wording, avoid doses and treatment instructions, state urgent warning signs and send people to a clinician or pharmacist.</p>

      <h2>Updates and corrections</h2>
      <ul>
        <li>Pages show when they were last updated. We update a page when guidance changes or when we find an error.</li>
        <li>If you find a mistake, tell us through the <Link href="/contact" prefetch={false}>contact page</Link>. We check the claim against the sources and correct confirmed errors as soon as we can.</li>
        <li>Where a correction changes the meaning of a page in an important way, we update the page date.</li>
      </ul>

      <h2>Advertising and independence</h2>
      <p>The site carries some advertising on content pages, shown only after you give consent. Advertisers and partners cannot pay to change, add or remove content, and ads never appear inside Ava&rsquo;s chat, the dashboard or the sign-in page. We do not recommend a product because we are paid to. If that ever changes, the page will say so clearly.</p>

      <h2>Your data</h2>
      <p>We never use the health information you enter in a calculator for advertising. Read the <Link href="/privacy" prefetch={false}>privacy policy</Link> and the <Link href="/cookie-policy" prefetch={false}>cookie policy</Link> for details.</p>
    </InfoPage>
  );
}
