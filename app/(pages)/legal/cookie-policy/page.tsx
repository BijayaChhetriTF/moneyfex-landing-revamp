import type { Metadata } from "next";

import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy | MoneyFex",
  description:
    "How MoneyFex uses cookies and similar technologies on its website.",
};

const sections: LegalSection[] = [
  {
    heading: "Cookie Policy",
    paragraphs: [
      "A cookie is a small text file that is downloaded onto ‘terminal equipment’ (e.g. a computer or smartphone) when the user accesses a website. It allows the website to recognise that user’s device and store some information about the user’s preferences or past actions.",
      "This website uses cookies to improve users’ experience while visiting the website. Where applicable, this website uses a cookie control system allowing the user on their first visit to the website to allow or disallow the use of cookies on their computer / device. This complies with recent legislation requirements for websites to obtain explicit consent from users before leaving behind or reading files such as cookies on a user’s computer / device.",
      "The cookies in use to deliver Google Analytics service are described in the table below.",
    ],
    table: {
      headers: ["Cookie", "Title", "Description"],
      rows: [
        [
          "__utma",
          "Google Analytics",
          "These cookies are used to store information, such as what time your current visit occurred, whether you have been to the site before, and what site referred you to the web page",
        ],
        [
          "__utmb",
          "Google Analytics",
          "These cookies contain no personally identifiable information but they will use your computer’s IP address to know from where in the world you are accessing the Internet.",
        ],
        [
          "__utmc",
          "Google Analytics",
          "Google stores the information collected by these cookies on servers in the United States. Google may transfer this information to third-parties where required to do so by law, or where such third-parties process the information on Google’s behalf.",
        ],
        [
          "__utmv",
          // "Google Analytics",
          // "These cookies are used to store information, such as what time your current visit occurred, whether you have been to the site before, and what site referred you to the web page.",
        ],
        [
          "__utmz",
          // "Google Analytics",
          // "These cookies are used to store information, such as what time your current visit occurred, whether you have been to the site before, and what site referred you to the web page.",
        ],
      ],
    },
  },
  {
    heading: "Opt-out",
    paragraphs: [
      "In order to provide website visitors with the choice on how data is collected by Google Analytics, Google has developed the Google Analytics Opt-out Browser Add-on. The add-on communicates with the Google Analytics JavaScript (ga.js) to stop data being sent to Google Analytics. The Google Analytics Opt-out Browser Add-on does not affect usage of the website in any other way. A link about Google Analytics Opt-out Browser Add-on is provided below for your convenience.",
      "http://tools.google.com/dlpage/gaoptout?hl=None",
      "For more information about the usage of cookies by Google Analytics, please see the following Google website. Also, a link to the privacy advice for this product is provided below.",
      "http://www.google.com/analytics/learn/privacy.html",
    ],
  },
  {
    heading: "Disabling Cookies",
    paragraphs: [
      "If you would like to restrict the use of cookies, you can control this in your Internet browser using the following links.",
    ],
    links: [
      {
        label:
          "Internet Explorer — http://windows.microsoft.com/en-GB/windows7/Block-enable-or-allow-cookies",
        href: "http://windows.microsoft.com/en-GB/windows7/Block-enable-or-allow-cookies",
      },
      {
        label:
          "Google Chrome — https://support.google.com/chrome/bin/answer.py?hl=en-GB&answer=95647&p=cpn_cookies",
        href: "https://support.google.com/chrome/bin/answer.py?hl=en-GB&answer=95647&p=cpn_cookies",
      },
      {
        label:
          "Mozilla Firefox — http://support.mozilla.org/en-US/kb/Blocking%20cookies",
        href: "http://support.mozilla.org/en-US/kb/Blocking%20cookies",
      },
      {
        label:
          "Apple Safari — http://docs.info.apple.com/article.html?artnum=32467",
        href: "http://docs.info.apple.com/article.html?artnum=32467",
      },
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      summary="How we use cookies and similar technologies, and how you can control them."
      lastUpdated="9 December 2026"
      sections={sections}
    />
  );
}
