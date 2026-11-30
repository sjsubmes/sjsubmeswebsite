
export const LOGO = `/media/e17d3761-bf22-481a-8e38-fc745eeb2c78/8d002efc4a-BMES_SJSU_Uppercase.png`;
export const MAILING_LIST =
  "https://docs.google.com/forms/d/e/1FAIpQLSflY2_V4PoyMEztgXF8CmT8kzj449KU6meSKOtRb8mXp1VmPQ/viewform?usp=sharing&ouid=117092964906919073325";

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sjsubmes" },
  { label: "Email", href: "mailto:sjsubmes@gmail.com" },
  { label: "Instagram", href: "http://instagram.com/sjsu.bmes" },
  { label: "Discord", href: "https://discord.gg/8tXsR5mAYZ" },
  { label: "Facebook", href: "https://www.facebook.com/sjsubmes/" },
] as const;

export type NavLink = { label: string; slug: string };
export type NavItem = { label: string; slug?: string; children?: NavLink[] };

export const NAV: NavItem[] = [
  { label: "Home", slug: "" },
  { label: "Membership", slug: "membership" },
  {
    label: "Events",
    children: [
      { label: "Bay Area Biomedical Device Conference", slug: "babmd-conference" },
      { label: "Newsletter", slug: "fall-2014-newsletter" },
      { label: "Past Event Gallery", slug: "past-event-gallery" },
    ],
  },
  {
    label: "Committees",
    children: [
      { label: "Alumni Mentorship Program", slug: "alumni-mentorship-program" },
      { label: "Classic Mentorship Program", slug: "cmp" },
      { label: "Outreach", slug: "outreach" },
    ],
  },
  { label: "The Team", slug: "the-team" },
  {
    label: "Resources",
    children: [
      { label: "Clubroom", slug: "clubroom" },
      { label: "Resume Guides", slug: "resume-guides" },
      { label: "LinkedIn Guides", slug: "linkedin-guides" },
      { label: "Requesting Stole", slug: "requesting-stole" },
      { label: "Chapter Development Reports", slug: "cdr" },
    ],
  },
  {
    label: "Officer Positions",
    children: [{ label: "Roles and Responsibilities", slug: "roles-and-responsibilities" }],
  },
  { label: "Constitution", slug: "new-page" },
  { label: "Chapter Hall", slug: "chapter-hall" },
];

export type PageMeta = { title: string; section: string; banner?: string };

export const PAGES: Record<string, PageMeta> = {
  membership: { title: "Membership", section: "Join", banner: `/media/87ccfa43-15ab-4701-8f50-450b91c59710/2736eb5652-Clubroom-DSLR-1-v2.jpg` },
  "babmd-conference": { title: "Bay Area Biomedical Device Conference", section: "Events", banner: `/media/5ca55c4f-6683-4abc-9a35-f41a231d7eb9/b77dffe1fe-0403_10BMES_7977_28129.jpg` },
  "fall-2014-newsletter": { title: "Newsletter", section: "Events", banner: `/media/2a65519b-673a-489d-bbb4-170f25448596/9ed3bbb02f-newspaper-jon-s.jpg` },
  "past-event-gallery": { title: "Past Event Gallery", section: "Events", banner: `/media/a6ae75f2-3fe1-48d1-b900-d9fff6ae59d6/b4f95d330f-Spartan_Showcase_Slides_8.png` },
  "alumni-mentorship-program": { title: "Alumni Mentorship Program", section: "Committees" },
  cmp: { title: "Classic Mentorship Program", section: "Committees", banner: `/media/f49b152f-57ad-40f6-9c4e-819a3a6cb2ac/b9baa9767b-2015-11-20_22.30.02.jpg` },
  outreach: { title: "Outreach", section: "Committees", banner: `/media/3e23d69a-0201-42c6-9b14-a04b4695af7f/1138af7c24-Ohlone_College-17.jpg` },
  "the-team": { title: "Executive Board and Officers", section: "The Team", banner: `/media/d1583690-17d4-45c0-812b-902ff02074aa/883fc95092-conference.jpeg` },
  clubroom: { title: "Clubroom", section: "Resources", banner: `/media/2d5f2546-5cb0-42d6-94f1-294f62b3239b/ad0069e39e-16849712221_879aa8db48_k.jpg` },
  "resume-guides": { title: "Resume Guides", section: "Resources", banner: `/media/e8a621d0-5dc2-4e88-9b8d-5045b8ef533d/74cf6c3a16-san-jose_50353869536_o.jpg` },
  "linkedin-guides": { title: "LinkedIn Guides", section: "Resources", banner: `/media/030045de-b567-435e-983f-5cac90353241/7f6a888d4e-unsplash-image-SYTO3xs06fU.jpg` },
  "requesting-stole": { title: "Requesting Stole", section: "Resources", banner: `/media/c4e94b08-3af3-44fc-aed6-e1611985bd24/16fa941a3d-stole.jpg` },
  cdr: { title: "Chapter Development Reports", section: "Resources", banner: `/media/a86d6e7b-57a9-42c4-91d7-1a7dbec59b81/af698a0ef2-ADJ_sjsu-gate-dschmitz-111417-3154_flat-2.jpg` },
  "roles-and-responsibilities": { title: "Roles and Responsibilities", section: "Officer Positions", banner: `/media/22d9a8a9-123d-46a9-858f-1f264bc3d6b9/201aaf17c8-job-descriptions.jpg` },
  "new-page": { title: "Constitution", section: "Chapter", banner: `/media/dd80217e-cc69-4571-8e6f-a5f02c4d59d9/667b8ad516-Lands_end-6297.jpg` },
  "chapter-hall": { title: "Chapter Hall", section: "Chapter", banner: `/media/15c16e5d-a5e2-43ee-9ed9-6388cd947aed/1836332be7-image-asset.jpeg` },
};

export const HOME_IMAGES = {
  collage: `/media/8fb96814-b2ee-48be-b719-97349a0815de/91af7836d5-The_Photo_Collage.pptx_3.png`,
  showcase: `/media/4709831b-f159-45b4-b7f0-fb70367a8302/9a840b2660-Spartan_Showcase_Slides_18.png`,
  conference: `/media/038d2538-89c9-40b8-878a-d5d67d69584d/3b87835390-Bello_Design_BMES_Conference.png`,
  poster: `/media/39dd7e3d-594c-495c-8144-89315e2cbe96/fbfbd3826e-SJSU-BMES_-_Jacquelyn_Nguyen.jpg`,
  awards: `/media/6e0aaab0-2cc8-4db6-a429-29329f1273be/62d6bf2821-Picture11.jpg`,
  mailing: `/media/76d07e74-6dc7-44ae-8f9e-7143ed1483fd/b9a151f042-67_expanded_gallery3.jpg`,
  group: `/media/5db247ae-8b63-4e80-8b7e-d01746b95676/85dff2f531-0403_10BMES_8003.webp`,
  gallery: [
    `/media/7d1b4100-f5bb-47b9-90e6-602a19eff02b/525d1ad898-BMESClubroomNoodleEvent.jpg`,
    `/media/870a744a-487e-4f85-a0c8-b5d80aff0363/068232ef9f-WestPak_Group_Photo.jpg`,
    `/media/ab54c427-2368-4e2f-bf3f-ccea26191437/a41aa63514-AnshAuraTennis.jpg`,
    `/media/5140a2c0-ddff-4143-b49b-cc529f6ea036/82444a2d26-2025_BayAreaConferenceGroupPhoto.JPG`,
    `/media/1882db34-6c4c-4f04-b275-2f39d6377bc6/6d16560615-ESJ_Event14_Oct3.jpg`,
    `/media/1de0e738-8976-442d-be98-5410b879cf8a/55695d3c79-HikingTrip.jpg`,
  ],
};

export const CALENDAR_SRC =
  "https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America/Los_Angeles&src=c2pzdWJtZXNAZ21haWwuY29t&color=%230B8043&title=SJSU+BMES+Calendar&showPrint=0";
