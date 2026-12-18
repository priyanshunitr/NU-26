// Official Nitrutsav 2027 links, taken from https://www.nitrutsav.in/
const SITE = "https://www.nitrutsav.in";

export interface LegalLink {
  label: string;
  href: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
}

export const LINKS = {
  events: `${SITE}/events`,
  mun: `${SITE}/register/mun`,
  merch: `${SITE}/merch`,
  team: `${SITE}/team#contact`,
  brochure:
    "https://drive.google.com/drive/folders/1mhJPIqkhvivsAPsKli1a7xEq2tXqdt91",
  instagram: "https://www.instagram.com/nitrutsav_nitr",
  whatsapp: "https://whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q",
  dsc: "https://gdsc-nitr.netlify.app/",
  legal: [
    { label: "Terms & Conditions", href: `${SITE}/terms-and-conditions` },
    { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
    { label: "Refund Policy", href: `${SITE}/refund-policy` },
    { label: "Code of Conduct", href: `${SITE}/code-of-conduct` },
  ] satisfies LegalLink[],
};

export const CONTACTS: ContactPerson[] = [
  { name: "Shiba Nanda Sethy", role: "Convenor", phone: "+91 76828 66577" },
  { name: "Sidheshwar Mahananda", role: "Convenor", phone: "+91 63718 72187" },
  {
    name: "Debadutta Nayak",
    role: "Organising Team",
    phone: "+91 78550 34580",
  },
  {
    name: "Shrinmaya Mallick",
    role: "Organising Team",
    phone: "+91 72052 73401",
  },
];

export const ADDRESS =
  "SRICCE Office, National Institute of Technology Rourkela, Sector-02, Rourkela, Sundargarh, Odisha 769008";
