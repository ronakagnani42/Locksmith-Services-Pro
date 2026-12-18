// Supply & install services (Gate Automation, Automatic Door Arms).
// Fields left empty are hidden on the page until real content is added,
// so nothing fake shows on the live site.
import { Fence, DoorClosed, type LucideIcon } from "lucide-react";

export type InstallService = {
  id: string;
  title: string;
  icon: LucideIcon;
  shortDesc: string;
  tagline: string;
  intro: string[];
  /** e.g. "£1,950". Leave null until the client confirms; the page shows "Free quote" instead. */
  priceFrom: string | null;
  priceNote: string;
  /** Put images in public/images/<id>/ and list paths here. */
  heroImage?: string;
  beforeAfter: { before: string; after: string; caption: string }[];
  types: { title: string; desc: string }[];
  brands: string[];
  faqs: { q: string; a: string }[];
};

export const installServices: InstallService[] = [
  {
    id: "gate-automation",
    title: "Gate Automation",
    icon: Fence,
    shortDesc: "Electric gates supplied, fitted and maintained.",
    tagline: "Electric gates, supplied and installed across London.",
    intro: [
      "We turn manual driveway and car-park gates into automatic ones, or supply and fit a complete new electric gate. Every job starts with a free site survey so the motor, safety devices and access controls suit your gate, your ground and how often it is used.",
      "Our engineers fit swing and sliding gate kits, intercoms, keypads and remote fobs, and we install the photocells and safety edges the regulations require. After installation we offer servicing and repairs so the gate keeps working.",
    ],
    priceFrom: null,
    priceNote: "Price depends on gate size, weight and the access controls you choose. Your fixed quote follows the free survey.",
    heroImage: undefined,
    beforeAfter: [],
    types: [
      { title: "Swing gate automation", desc: "Underground or ram-arm motors for single and double swing gates." },
      { title: "Sliding gate automation", desc: "Rack-and-pinion motors for driveways where gates can't swing." },
      { title: "Access control", desc: "Video intercoms, keypads, GSM phone openers and remote fobs." },
      { title: "Safety and compliance", desc: "Photocells, safety edges and force testing to current standards." },
      { title: "Repairs and servicing", desc: "Fault finding, motor replacement and planned maintenance." },
      { title: "Commercial and car-park gates", desc: "Heavy-duty operators and barriers for high-use sites." },
    ],
    brands: ["FAAC", "BFT", "CAME", "Nice", "Beninca", "Roger Technology"],
    faqs: [
      { q: "Can my existing gates be automated?", a: "Usually, yes. At the free survey we check the gate's condition, hinges, weight and the ground so we can tell you if it can take a motor or needs repairs first." },
      { q: "How long does installation take?", a: "Most residential automation kits are fitted in one to two days. New gates and groundwork take longer, and we'll give you a timeline with the quote." },
      { q: "Do I need planning permission?", a: "Often not for replacing or automating existing gates, but height limits and listed buildings can apply. We'll flag anything to check with your council." },
      { q: "Are electric gates safe for children and pets?", a: "We fit photocells and safety edges that stop and reverse the gate if something is in the way, and we force-test the gate before handover." },
      { q: "What happens in a power cut?", a: "Every gate we fit has a manual release, and battery backup is available so the gate keeps working during an outage." },
      { q: "Do you service gates you didn't install?", a: "Yes. We repair and service most major brands, whoever fitted them." },
    ],
  },
  {
    id: "automatic-door-arms",
    title: "Automatic Door Arms",
    icon: DoorClosed,
    shortDesc: "Automatic door operators for shops, offices and accessible entrances.",
    tagline: "Automatic swing-door operators, supplied and installed.",
    intro: [
      "An automatic door arm opens your existing swing door at the push of a button, a wave sensor or a fob. It makes entrances easier for wheelchair users, parents with buggies and deliveries, and helps businesses meet Equality Act duties.",
      "We supply and fit low-energy and full-power operators for shops, offices, surgeries, schools and blocks of flats. We survey the door first, then fit, set up and safety-test the operator and show your staff how to use it.",
    ],
    priceFrom: null,
    priceNote: "Price depends on the door, the operator and the activation method. Your fixed quote follows the free survey.",
    heroImage: undefined,
    beforeAfter: [],
    types: [
      { title: "Low-energy operators", desc: "Gentle, quiet opening for accessible entrances and offices." },
      { title: "Full-power operators", desc: "Faster cycles for busy shops and public buildings." },
      { title: "Push pads and sensors", desc: "Wireless push buttons, touchless wave sensors and motion sensors." },
      { title: "Access control", desc: "Link to fobs, keypads, intercoms or your fire alarm." },
      { title: "Fire door integration", desc: "Operators that release and close safely when the alarm sounds." },
      { title: "Repairs and servicing", desc: "Fault finding and maintenance on most makes of door operator." },
    ],
    brands: ["GEZE", "dormakaba", "ASSA ABLOY", "Record", "TORMAX", "Gilgen"],
    faqs: [
      { q: "Can you fit an operator to my existing door?", a: "In most cases, yes. We check the door, frame and hinges at the survey, and recommend any changes needed before fitting." },
      { q: "Will it help with Equality Act requirements?", a: "An automatic operator is one of the most effective ways to make an entrance accessible. We can advise on push-pad positions and opening speeds." },
      { q: "Can the door still be used manually?", a: "Yes. Low-energy operators let the door be pushed open by hand, and they close safely afterwards." },
      { q: "Does it work with a fire alarm?", a: "We can connect the operator to your fire panel so fire doors close, or escape doors open, when the alarm sounds." },
      { q: "How long does fitting take?", a: "A single operator is usually fitted, set up and tested in half a day to a day." },
      { q: "Do you offer maintenance contracts?", a: "Yes. Regular servicing keeps the operator safe and reliable, and we can service units we didn't install." },
    ],
  },
];

export const findInstallService = (id: string | undefined) =>
  installServices.find((s) => s.id === id);
