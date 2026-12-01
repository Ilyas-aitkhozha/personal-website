export type Subject = { title: string; text: string };

export type SiteContent = {
  nav: { home: string; education: string; experience: string; beyond: string; contact: string };
  navLabel: string; langLabel: string; languageOptions: { kk: string; ru: string; en: string }; skip: string; menuOpen: string; menuClose: string; footer: { copyright: string; privacy: string }; 
  meta: { description: string };
  titles: { home: string; education: string; experience: string; beyond: string; contact: string; notFound: string };
  home: { label: string; name: string[]; role: string; intro: string; buttons: { experience: string; contact: string }; facts: string[]; photoAlt: string };
  education: { label: string; heading: string; kicker: string; university: string; school: string; subjectsHeading: string; subjects: Subject[] };
  experience: { label: string; heading: string; workHeading: string; job: string; bullets: string[]; projectsHeading: string; projectName: string; projectMeta: string; role: string; text: string; tags: string[]; link: string; linkUrl: string; certHeading: string; cert: string };
  beyond: { label: string; heading: string; hobbiesHeading: string; hobbies: string[]; activitiesHeading: string; activities: string; plansHeading: string; plans: string };
  contact: { label: string; heading: string; intro: string; links: { label: string; text: string; href: string; external: boolean }[]; form: { heading: string; name: string; message: string; submit: string; hint: string }; errors: { name: string; message: string }; mailSubject: string; privacyHeading: string; privacy: string };
  notFound: { heading: string; link: string };
};
