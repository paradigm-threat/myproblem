import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import Link from "next/link";
import { PublicChatShell } from "@/components/chat/PublicChatShell";
import { DocumentLang } from "@/components/DocumentLang";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { resolveChannel } from "@/lib/chat/channels";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const IL_CHANNEL = resolveChannel("il-general");

const PAGE_URL = `${SITE_URL}/il`;

const EXAMPLES = [
  "למה המזגן מטפטף מים בתוך הבית?",
  "איך מארגנים חיפוש שכונתי אחרי חתול שנעלם?",
  "מה כדאי לבדוק לפני שמזמינים אינסטלטור בגלל ניקוז איטי?",
  "איך מכינים מידע מסודר לפני פנייה לבעל מקצוע?",
] as const;

const TITLE = "MyProblem ישראל | עזרה קהילתית בחינם ופתרון בעיות בעזרת AI";
const DESCRIPTION =
  "קבלו עזרה בחינם בבעיות יומיומיות. שאלו קהילה ציבורית, שתפו עצות וגלו פתרונות שה־AI מארגן. בלי הרשמה.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: { "he-IL": PAGE_URL, en: SITE_URL, "x-default": SITE_URL },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    locale: "he_IL",
    alternateLocale: ["en_US"],
    images: [OG_IMAGE],
  },
  other: {
    "contact:email": CONTACT_EMAIL,
    // Room UI defaults to Hebrew here unless the visitor picked a language.
    "clevertree:default-lang": "he",
  },
};

const HTML_LANG_BOOT =
  "document.documentElement.lang='he';document.documentElement.dir='rtl';";

export default function HebrewHomePage() {
  return (
    <div className={`lang-he ${heebo.variable}`} lang="he" dir="rtl">
      <script dangerouslySetInnerHTML={{ __html: HTML_LANG_BOOT }} />
      <DocumentLang lang="he" dir="rtl" />
      <a className="skip-link" href="#main">
        דילוג לתוכן הראשי
      </a>

      <SiteHeader variant="home" />

      <main id="main">
        <section
          className="hero hero-chat"
          aria-labelledby="hero-heading"
          id="room"
        >
          <div className="hero-bar">
            <div className="site hero-bar-inner">
              <p className="eyebrow">פיילוט ישראל · עזרה ציבורית בחינם</p>
              <h1 id="hero-heading" className="hero-title">
                עזרה שייכת לכולם.
              </h1>
              <p className="hero-lead">
                שאלו, שתפו את מה שאתם יודעים ופתרו יחד בעיות יומיומיות. אנשים
                תורמים עצות, וה־AI מארגן את הממצאים ואת הפתרונות האפשריים.
              </p>
              <p className="hero-trust">
                עזרה ציבורית בחינם. בלי הרשמה. בלי דירוגים בתשלום.
              </p>
              <div className="cta-row hero-ctas">
                <a className="btn-primary" href="#room-composer">
                  בקשו עזרה
                </a>
                <a className="btn-secondary" href="#networkers">
                  עזרו למישהו
                </a>
              </div>
            </div>
          </div>
          <div className="site hero-chat-room" id="room-composer">
            <PublicChatShell channel={IL_CHANNEL} compact />
          </div>
        </section>

        <div className="site marketing">
          <section id="explore" aria-labelledby="explore-heading">
            <h2 id="explore-heading">דוגמאות לשאלות</h2>
            <p className="section-lead">
              בעיות יומיומיות עובדות הכי טוב: בית, שכונה, חיות מחמד וצעדים
              מעשיים להמשך.
            </p>
            <ul className="example-chips">
              {EXAMPLES.map((q) => (
                <li key={q}>
                  <a className="chip example-chip" href="#room-composer">
                    {q}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="how-it-works" aria-labelledby="how-heading">
            <h2 id="how-heading">איך זה עובד</h2>
            <ol className="steps">
              <li>
                <strong>שואלים</strong>
                <p>מתארים את הבעיה בחדר העזרה הציבורי. לא צריך חשבון.</p>
              </li>
              <li>
                <strong>אנשים מייעצים</strong>
                <p>שכנים, עוזרים ועסקים מקומיים משתפים את מה שהם יודעים.</p>
              </li>
              <li>
                <strong>ה־AI מארגן</strong>
                <p>
                  ה־AI מקבץ מידע קשור, מסכם ממצאים ומסמן שאלות פתוחות, בלי
                  להכריע מי צודק.
                </p>
              </li>
            </ol>
          </section>

          <section id="businesses" aria-labelledby="businesses-heading">
            <h2 id="businesses-heading">עסק טוב הוא שכן טוב.</h2>
            <p className="section-lead">
              שתפו את הידע שלכם עם הקהילה. ענו כשנוח לכם, בנו אמון דרך עזרה
              אמיתית, והתחברו לאנשים שאולי צריכים את השירות שלכם.
            </p>
            <p>בלי מנוי. בלי לידים בתשלום. בלי חובה להגיב.</p>
            <figure className="section-graphic">
              <ThemeArt
                base="/businesses"
                alt="עסק מקומי עונה על שאלות של הקהילה"
                width={1024}
                height={512}
              />
            </figure>
            <div className="cta-row">
              <Link className="btn-primary" href="/businesses" hrefLang="en">
                לעסקים (באנגלית)
              </Link>
              <a className="btn-secondary" href="#room-composer">
                הצטרפו לשיחה
              </a>
            </div>
          </section>

          <section
            className="relay-promo"
            id="networkers"
            aria-labelledby="networkers-heading"
          >
            <h2 id="networkers-heading">
              היו האנשים שמחברים בין אנשים לעזרה.
            </h2>
            <p className="section-lead">
              כבר עוזרים לאנשים בקבוצות שכונתיות או בקהילות ברשת? הצטרפו
              כ־<strong>Networker</strong>: אספו בעיות, ארגנו מידע שימושי ועזרו
              לאנשים למצוא את הצעד הבא, בלי לבקש מהם לעזוב את הקהילות שבהן הם
              כבר נמצאים.
            </p>
            <p>
              בסרט <em>ספיידרמן: השיבה הביתה</em>, נד לידס נשאר מאחורי הקלעים
              ליד המחשב ומעדכן את הגיבור עד שהמשימה מושלמת. הכומר וויל ניקולס
              קורא לתפקיד הזה ״הבחור בכיסא״ (the guy in the chair) במאמר שכתב
              ב־2020 על עזרה לאנשים לעבור לעולם המקוון.{" "}
              <a
                href="https://oddrev.com/2020/03/20/my-hero-ned-leeds-the-guy-in-the-chair/"
                target="_blank"
                rel="noopener noreferrer"
                hrefLang="en"
              >
                היו הבחור בכיסא!
              </a>
            </p>
            <figure className="section-graphic">
              <ThemeArt
                base="/networkers-guy-in-chair"
                ext="jpg"
                alt="Networker ליד שולחן עבודה, מתאם עזרה קהילתית"
                width={1024}
                height={576}
              />
            </figure>
            <div className="cta-row">
              <Link className="btn-primary" href="/networkers" hrefLang="en">
                על Networkers (באנגלית)
              </Link>
            </div>
          </section>

          <section id="about" aria-labelledby="about-heading">
            <h2 id="about-heading">פשוט כברירת מחדל. עוצמתי כשצריך.</h2>
            <p className="section-lead">
              מתחילים בחוויה פשוטה, וכלים מתקדמים זמינים כשצריך אותם. העזרה
              הציבורית נשארת חינמית: בלי פרסומות, בלי דירוגים בתשלום ובלי
              הגבלות מלאכותיות על פיצ׳רים.
            </p>
            <h3>ציבורי מול פרטי</h3>
            <ul>
              <li>
                <strong>עזרה ציבורית היא בחינם.</strong> כל אחד יכול להשתתף בלי
                חשבון ובלי תשלום. שיחות ציבוריות אינן חסויות, אז אל תשתפו מידע
                אישי רגיש.
              </li>
              <li>
                <strong>עזרה פרטית מתוכננת</strong> למי שצריך שיחה חסויה.
                התשלום יכסה פרטיות, תשתית ועיבוד, ולא ישמש חומת תשלום על AI טוב
                יותר.
              </li>
            </ul>
            <p>
              ה־AI מארגן עזרה, לא דעות. הוא עלול לטעות, והארגון שלו אינו ערובה
              לניטרליות או לדיוק.
            </p>
          </section>

          <section id="regions" aria-labelledby="regions-heading">
            <h2 id="regions-heading">הערוץ של ישראל</h2>
            <p className="section-lead">
              החדר בעמוד הזה הוא <code dir="ltr">{IL_CHANNEL.ircChannel}</code>,
              ערוץ MyProblem של ישראל. יש לו לוח ארגון משלו, נפרד מהפיילוט
              בג׳ורג׳יה (ארה״ב). כל אחד, מכל מקום, מוזמן להשתמש בו.
            </p>
            <p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("MyProblem ישראל")}`}
              >
                כתבו לנו
              </a>
              {" · "}
              <Link href="/" hrefLang="en" lang="en">
                English
              </Link>
            </p>
          </section>
        </div>
      </main>

      <SiteFooter locale="he" />
    </div>
  );
}
