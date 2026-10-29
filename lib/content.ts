// All site copy lives here — swap `lang` to add Polish support.
// To add PL: duplicate the `en` block below, translate, then wire
// up a language context/hook and pass `lang` to the page.

export const content = {
  en: {
    nav: {
      name: 'Olaf Otrząsek',
      dark: 'Dark',
      light: 'Light',
    },
    hero: {
      positioning: 'Hey, I\u2019m Olaf. I just like making things better.',
      body: 'I\u2019ve been doing it as a product designer for over 7 years. I find opportunities by digging into data and talking to people, and for the past year I\u2019ve shipped them with\u00a0',
      bodyClaude: 'Claude Code',
      bodyMid: '. Since\u00a0',
      bodyEdrone: 'edrone',
      bodyEnd: ' had no PMs, I also took on that role, so I covered the product from vision to launch. Over my 3.5 years there, the product drove ARR from $444k to $1.1M.',
      contactLead: 'Email me at ',
      contactOr: ' or call ',
      contactBridge: '. ',
      closingLead: 'My\u00a0',
      closingResume: 'resume is right here',
      closingMid: ', and I’m on ',
      closingLinkedin: 'LinkedIn',
      closingEnd: ' too.',
    },
    contact: {
      email: 'olafotrzasek@gmail.com',
      phone: '+48\u00a0732\u00a0188\u00a0613',
      phoneRaw: '+48732188613',
      copy: 'copy',
      open: 'open',
      copied: '\u2713\u00a0Copied',
    },
    sections: {
      projects: 'Selected Projects',
      experience: 'Experience',
    },
    projects: {
      viewCaseStudy: 'View case study',
    },
  },
  // pl: { ... } — TODO: Polish translations
} as const

export type Lang = keyof typeof content
export const defaultLang: Lang = 'en'
