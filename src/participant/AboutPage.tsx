import { FEEDBACK_INTRO, FEEDBACK_TITLE, FOOTER_NOTE } from '../brand';

/**
 * Participant guide: how to give feedback, exactly what is collected, and how
 * personal details are handled. Every statement here describes the system as
 * built — keep it in sync when behaviour changes (see docs/participant-guide.md).
 */

const IMG = (name: string) => `${import.meta.env.BASE_URL}help/${name}.webp`;

const STEPS: { img: string; title: string; text: string; alt: string }[] = [
  { img: '1-privacy-notice', title: '1. Open the link and read the privacy notice',
    text: 'The first screen tells you why we ask for your details and how they are handled. There is no account or password.',
    alt: 'Opening screen with the privacy notice' },
  { img: '2-your-details', title: '2. Enter your name and your mobile number or email',
    text: 'Use either one — and use the same one every time, so the app recognises you. “Remember me on this device” is optional and off by default.',
    alt: 'Name and mobile/email fields with the Continue button' },
  { img: '3-register-once', title: '3. First time only: choose your course and give consent',
    text: 'Pick your course/cohort and tick the consent box. On later visits this step is skipped.',
    alt: 'Registration screen with course selection and the consent tick-box' },
  { img: '4-choose-session', title: '4. Choose a session',
    text: 'Only sessions your instructor has opened for feedback are listed. Sessions you have already rated show “Submitted ✓”.',
    alt: 'List of open sessions, one already submitted' },
  { img: '5-rate', title: '5. Rate each statement',
    text: 'Pick 1 (strongly disagree) to 5 (strongly agree) for every statement. The button shows how many you have answered.',
    alt: 'Rating screen with the session title and 1–5 buttons' },
  { img: '6-comment-submit', title: '6. Add a comment if you like, then submit',
    text: 'The comment is optional. Please don’t write your name or anyone’s personal details in it.',
    alt: 'Optional comment box and the Submit button' },
  { img: '7-thank-you', title: '7. Done',
    text: 'You’ll see a thank-you screen. You can give feedback for another open session straight away.',
    alt: 'Thank-you screen' },
];

const TOC: [string, string][] = [
  ['about-short', 'In short'], ['about-steps', 'How to give feedback (with screenshots)'], ['about-collect', 'What we collect'],
  ['about-use', 'How your feedback is used'], ['about-who', 'Who can see what'], ['about-protect', 'How your details are protected'], ['about-where', 'Where it is stored'],
  ['about-choices', 'Your choices'], ['about-faq', 'Questions'],
];

export default function AboutPage() {
  return (
    <main className="container about">
      <header className="app-header">
        <p className="about-kicker">{FEEDBACK_TITLE}</p>
        <h1>How your feedback is handled</h1>
        <p className="intro">{FEEDBACK_INTRO}</p>
        <p className="muted">What we collect, why, how it is used, who can see it — and how to give feedback.</p>
      </header>

      <nav className="about-toc card" aria-label="On this page">
        <strong>On this page</strong>
        <ol>
          {TOC.map(([id, label]) => (
            <li key={id}>
              <a href={`#/about`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); document.getElementById(id)?.focus({ preventScroll: true }); }}>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="about-short" tabIndex={-1} className="card">
        <h2>In short</h2>
        <ul className="about-list">
          <li>It takes about <strong>one minute</strong> per session.</li>
          <li>We ask for your <strong>name</strong> and <strong>mobile number or email</strong> once, only so the app recognises you next time.</li>
          <li>Your ratings and comment are stored against an <strong>internal code</strong> (like P012), not your name.</li>
          <li><strong>Reports never show names, mobile numbers or emails.</strong> Averages appear only once enough people have responded.</li>
          <li>Feedback is <strong>confidential and anonymised</strong>. It is used for analysis, consolidated reporting, discussion and institutional review, to improve course delivery and learning effectiveness. Anonymised reports may be shared with participants and relevant authorities.</li>
          <li>Data is held under the responsibility of <strong>Dr Subbiah</strong>.</li>
          <li>We don’t use advertising or tracking cookies, and we don’t collect your location.</li>
        </ul>
      </section>

      <section id="about-steps" tabIndex={-1}>
        <h2 className="about-h2">How to give feedback</h2>
        <ol className="about-steps">
          {STEPS.map((s) => (
            <li key={s.img} className="about-step card">
              <figure>
                <img src={IMG(s.img)} alt={s.alt} width={720} height={1225} />
              </figure>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="muted small">Screenshots use made-up example details.</p>
      </section>

      <section id="about-collect" tabIndex={-1} className="card">
        <h2>What we collect</h2>
        <div className="table-wrap">
          <table className="data about-table">
            <thead><tr><th scope="col">What</th><th scope="col">When</th><th scope="col">Why</th><th scope="col">Appears in reports?</th></tr></thead>
            <tbody>
              <tr><td data-label="What"><strong>Your name</strong></td><td data-label="When">Once, when you register</td><td data-label="Why">To recognise you in later sessions</td><td data-label="Appears in reports?">Never</td></tr>
              <tr><td data-label="What"><strong>Mobile number or email</strong> (one of them)</td><td data-label="When">Each visit, to recognise you</td><td data-label="Why">To recognise you, so you register only once</td><td data-label="Appears in reports?">Never</td></tr>
              <tr><td data-label="What"><strong>Course / cohort</strong></td><td data-label="When">Once, when you register</td><td data-label="Why">To show you the right sessions</td><td data-label="Appears in reports?">Yes (course name only)</td></tr>
              <tr><td data-label="What"><strong>Consent</strong> (the tick-box)</td><td data-label="When">Once, when you register</td><td data-label="Why">Record that you agreed</td><td data-label="Appears in reports?">No</td></tr>
              <tr><td data-label="What"><strong>Ratings</strong> (1–5 per statement)</td><td data-label="When">Each session</td><td data-label="Why">To see how sessions land and improve them</td><td data-label="Appears in reports?">Yes — as averages, without your name</td></tr>
              <tr><td data-label="What"><strong>Comment</strong> (optional)</td><td data-label="When">Each session, if you write one</td><td data-label="Why">Anything you want to add</td><td data-label="Appears in reports?">Yes — the text as written, without your name</td></tr>
              <tr><td data-label="What"><strong>Date and time</strong> of each response</td><td data-label="When">Automatically</td><td data-label="Why">To group feedback by session and period</td><td data-label="Appears in reports?">Yes, without your name</td></tr>
              <tr><td data-label="What"><strong>Internal code</strong> (e.g. P012)</td><td data-label="When">Created automatically</td><td data-label="Why">Links your feedback to you without using your name</td><td data-label="Appears in reports?">Not shown in summaries</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>We do not collect:</strong> passwords, your location, photos, contacts, device identifiers, or browsing activity. There are no advertising or analytics trackers.</p>
      </section>

      <section id="about-use" tabIndex={-1} className="card">
        <h2>How your feedback is used</h2>
        <ul className="about-list">
          <li>Your feedback is kept <strong>confidential and anonymised</strong>.</li>
          <li>It may be used for <strong>analysis, consolidated reporting, discussion and institutional review</strong>, to improve course delivery and learning effectiveness.</li>
          <li><strong>Reports may be shared with participants and relevant authorities.</strong> Reports never contain names, mobile numbers or emails, and averages only appear once enough people have responded.</li>
          <li>Data collected is held under the responsibility of <strong>Dr Subbiah</strong>. Noise &amp; Notation is a free, non-commercial content-sharing initiative, not a registered company or business.</li>
        </ul>
      </section>

      <section id="about-who" tabIndex={-1} className="card">
        <h2>Who can see what</h2>
        <div className="table-wrap">
          <table className="data about-table">
            <thead><tr><th scope="col">Who</th><th scope="col">What they can see</th></tr></thead>
            <tbody>
              <tr><td data-label="Who"><strong>Other participants</strong></td><td data-label="What they can see">Nothing of yours. You only ever see your own screens.</td></tr>
              <tr><td data-label="Who"><strong>Course team</strong> (people who run the sessions)</td><td data-label="What they can see">Averages and charts; individual ratings and comments labelled only with an internal code, not a name.</td></tr>
              <tr><td data-label="Who"><strong>Course owner</strong> only</td><td data-label="What they can see">The list that links codes to names and contacts — used only when needed (for example, to merge two registrations or to act on your request). Contacts are hidden even from them until deliberately shown.</td></tr>
              <tr><td data-label="Who"><strong>Participants and relevant authorities</strong></td><td data-label="What they can see">Anonymised reports only (averages, charts and comments without names), if a report is shared with them.</td></tr>
              <tr><td data-label="Who"><strong>Anyone else</strong></td><td data-label="What they can see">Nothing. Your name and contact details are never shared, sold or used for marketing.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="about-protect" tabIndex={-1} className="card">
        <h2>How your details are protected</h2>
        <ul className="about-list">
          <li><strong>Kept apart:</strong> your name and contact are stored separately from your feedback; your feedback only carries your internal code.</li>
          <li><strong>Small-group protection:</strong> averages for a session or question are hidden until a minimum number of people have responded, so a small group can’t be singled out.</li>
          <li><strong>Locked down:</strong> the feedback form can only register you, list open sessions and save your feedback — it cannot read anyone’s name, contact or feedback. Only signed-in course staff can view feedback, and only the owner can view the names list. These rules are enforced by the database itself, not just the screens.</li>
          <li><strong>Encrypted in transit:</strong> everything between your device and the app travels over HTTPS.</li>
          <li><strong>One response per session:</strong> once you have submitted for a session, no second response can be added for you and yours can’t be edited.</li>
        </ul>
      </section>

      <section id="about-where" tabIndex={-1} className="card">
        <h2>Where it is stored</h2>
        <ul className="about-list">
          <li><strong>Feedback and details:</strong> a database run by Supabase, hosted in <strong>Singapore</strong> (cloud region ap-southeast-1).</li>
          <li><strong>The website itself</strong> is served by GitHub Pages. Its pages contain no personal data.</li>
          <li><strong>Fonts</strong> are loaded from Google Fonts, so your browser contacts Google’s servers (which see your IP address, as with most websites).</li>
          <li><strong>On your device:</strong> only if you tick “Remember me on this device”, your name and contact are saved in this browser so you don’t retype them.</li>
        </ul>
      </section>

      <section id="about-choices" tabIndex={-1} className="card">
        <h2>Your choices</h2>
        <ul className="about-list">
          <li><strong>Mobile or email:</strong> you choose which one to give. Use the same one each time.</li>
          <li><strong>Comment:</strong> always optional.</li>
          <li><strong>Remember me:</strong> off by default. To forget your details on a device, tap <em>Not you?</em> or untick the box. Don’t use it on shared computers.</li>
          <li><strong>Consent:</strong> required to register. If you don’t agree, don’t register — just let your instructor know.</li>
          <li><strong>Correct or remove your details:</strong> ask your instructor. They can update your details, merge two registrations, or remove them.</li>
        </ul>
      </section>

      <section id="about-faq" tabIndex={-1} className="card">
        <h2>Questions</h2>
        <dl className="about-faq">
          <dt>I don’t see my session.</dt>
          <dd>Sessions appear once your instructor opens them for feedback. Tap <strong>Refresh</strong> at the top of the page, and check the course selected.</dd>
          <dt>I used a different email or mobile than last time.</dt>
          <dd>The app treats it as a new person and asks you to register. Ask your instructor to merge the two — and use one consistently from now on.</dd>
          <dt>Can I change my feedback after submitting?</dt>
          <dd>No. Each person gives one response per session, and it can’t be edited.</dd>
          <dt>It says my access is disabled.</dt>
          <dd>Please contact your instructor. Feedback you gave earlier is not affected.</dd>
          <dt>Who do I contact?</dt>
          <dd>Your instructor, or via <a href="https://noiseandnotation.com/" target="_blank" rel="noreferrer">noiseandnotation.com</a>.</dd>
        </dl>
      </section>

      <p className="about-footnote">{FOOTER_NOTE}</p>

      <p className="about-back">
        <a className="btn primary" href="#/">Give feedback</a>
        <button type="button" className="btn" onClick={() => window.print()}>Print / save as PDF</button>
      </p>
    </main>
  );
}
