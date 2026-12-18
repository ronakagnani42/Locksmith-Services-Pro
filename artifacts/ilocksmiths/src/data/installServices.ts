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
  /** Different wording for ilocksmiths.london so the two domains don't compete on Google. */
  london: Pick<InstallService, "tagline" | "intro" | "types" | "faqs" | "priceNote">;
};

export const installServices: InstallService[] = [
  {
    id: "gate-automation",
    title: "Automatic Gates & Barriers",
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
    london: {
      tagline: "Automatic gates for London homes, mews and car parks.",
      intro: [
        "Getting in and out of a London driveway is easier when the gate opens itself. Our team automates existing gates and installs new electric gates for houses, mews properties, blocks of flats and business car parks across the capital.",
        "We start with a no-charge survey to check the gate, the posts and where power can run. Then we recommend a motor and the controls you want, whether that's a phone app, a keypad or a video intercom. Once it's fitted we test every safety feature and stay on call for servicing and breakdowns.",
      ],
      priceNote: "Every gate is different, so we price after the free survey. You get a written, fixed price before any work is booked.",
      types: [
        { title: "Swing gates", desc: "Hidden in-ground motors or visible arms for one or two leaves." },
        { title: "Sliding gates", desc: "Track-mounted motors for tight London driveways." },
        { title: "Intercoms and keypads", desc: "Let visitors in from your phone, a keypad or a video screen." },
        { title: "Safety checks", desc: "Photocells, safety edges and force tests at every installation." },
        { title: "Breakdowns and maintenance", desc: "Call-outs and service visits for most gate motors." },
        { title: "Blocks and business sites", desc: "Heavy-use gates and barriers for flats and car parks." },
      ],
      faqs: [
        { q: "Can you add a motor to the gate I already have?", a: "Most solid, level gates can be automated. Our survey checks the hinges, weight and posts and tells you honestly whether yours is suitable." },
        { q: "How much disruption is there?", a: "A standard automation kit usually takes a day or two. If cabling needs digging in, we'll explain the work and tidy up afterwards." },
        { q: "Will the council need to approve it?", a: "Automating an existing gate rarely needs permission. New gates over a certain height, or on listed or conservation-area properties, may. We'll point out anything you should check." },
        { q: "Is an automatic gate safe around children?", a: "Yes, when it's fitted properly. Sensors stop and reverse the gate if anything is in its path, and we test the closing force before we leave." },
        { q: "Can I still open the gate if the power goes off?", a: "Yes. There's always a key-operated manual release, and we can add a backup battery." },
        { q: "Someone else installed my gate. Can you still repair it?", a: "Yes. We work on most makes of gate motor, whoever fitted them." },
      ],
    },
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
    london: {
      tagline: "Hands-free door openers for London shops, offices and flats.",
      intro: [
        "A door operator lets anyone through your entrance without pulling a heavy door. It's a simple upgrade for London businesses, surgeries and residential blocks that want a step-free, accessible way in.",
        "We fit the operator to your existing door wherever we can, so there's no need for a new entrance. After a free survey we install it, connect your choice of push buttons, sensors or access control, and safety-test it. Then we look after servicing for as long as you need.",
      ],
      priceNote: "The price depends on your door and how you want it to open. We confirm a fixed price after the free survey.",
      types: [
        { title: "Low-energy openers", desc: "Slow, safe opening for offices, clinics and accessible doors." },
        { title: "High-traffic openers", desc: "Quicker opening for busy retail and public entrances." },
        { title: "Buttons and sensors", desc: "Push pads, touch-free wave sensors and presence detectors." },
        { title: "Door entry links", desc: "Connect to fobs, keypads or a building's intercom." },
        { title: "Fire alarm links", desc: "Doors respond automatically when the alarm goes off." },
        { title: "Servicing and call-outs", desc: "Repairs and maintenance on most operator brands." },
      ],
      faqs: [
        { q: "Do I need a new door?", a: "Usually not. Most operators fit to the door and frame you already have. We check at the survey." },
        { q: "Does an automatic opener make my entrance accessible?", a: "It's one of the biggest improvements you can make for wheelchair users and people with limited strength. We'll advise on button heights and opening speeds." },
        { q: "What if someone wants to open it by hand?", a: "Low-energy openers can still be pushed manually and close gently afterwards." },
        { q: "Can it link to our fire alarm?", a: "Yes. We can wire it to your fire panel so the door behaves correctly in an emergency." },
        { q: "How quickly can it be fitted?", a: "Most single doors are done within a day, often in a morning." },
        { q: "Do you look after operators long term?", a: "Yes. We offer regular service visits and repair call-outs, including on units fitted by others." },
      ],
    },
  },
];

import { extraInstallServices } from "./installServicesExtra";

/** All supply & install pages (used by menus, listings and routing). */
export const allInstallServices: InstallService[] = [...installServices, ...extraInstallServices];

export const findInstallService = (id: string | undefined) =>
  allInstallServices.find((s) => s.id === id);

/** The service with the wording for the current domain applied. */
export const forSite = (s: InstallService, site: "uk" | "london"): InstallService =>
  site === "london" ? { ...s, ...s.london } : s;
