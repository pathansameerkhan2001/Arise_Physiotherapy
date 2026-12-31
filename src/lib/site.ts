import type { StaticImageData } from "next/image";
import activityShelf from "@/images/activity-shelf.jpg";
import ballPit from "@/images/ball-pit.jpg";
import drKeerthi from "@/images/dr-keerthi.jpg";
import drSunil from "@/images/dr-sunil.jpg";
import electrotherapy from "@/images/electrotherapy.jpg";
import exerciseBike from "@/images/exercise-bike.jpg";
import iftUnit from "@/images/ift-unit.jpg";
import playArea from "@/images/play-area.jpg";
import reception from "@/images/reception.jpg";
import roboticGlove from "@/images/robotic-glove.jpg";
import therapyCorner from "@/images/therapy-corner.jpg";
import treadmill from "@/images/treadmill.jpg";
import treatmentBed from "@/images/treatment-bed.jpg";
import treatmentRoom from "@/images/treatment-room.jpg";
import vrHeadset from "@/images/vr-headset.jpg";
import type { IconName } from "@/components/Icon";

export const site = {
  name: "ARISE Physiotherapy & Child Development Center",
  tagline: "Move Better. Live Better.",
  description:
    "Comprehensive physiotherapy and child development services for all age groups, with expert care and advanced technology.",
  phone: "+91 86397 91191",
  tel: "tel:+918639791191",
  street: "Opposite Bahar Cafe, R.S. Road",
  city: "Kadapa",
  region: "Andhra Pradesh",
  instagram: "https://www.instagram.com/arise_rehabilitation_kadapa/",
  days: "Monday – Sunday",
  hours: "10:00 AM – 10:00 PM",
  maps:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "ARISE Physiotherapy & Child Development Center, Opposite Bahar Cafe, R.S. Road, Kadapa, Andhra Pradesh",
    ),
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};

export const whatsapp = (text: string) =>
  `https://wa.me/918639791191?text=${encodeURIComponent(text)}`;

export const nav = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "team", label: "Our Team" },
  { id: "facilities", label: "Facilities" },
  { id: "life-at-arise", label: "Reels" },
  { id: "stories", label: "Patient Stories" },
  { id: "contact", label: "Contact" },
];

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position used when the photo is cropped to its frame. */
  position?: string;
};

export type Service = {
  title: string;
  description: string;
  icon: IconName;
  photo: Photo;
};

export const services: Service[] = [
  {
    title: "Physiotherapy",
    description: "Pain management, mobility improvement, rehabilitation and recovery.",
    icon: "run",
    photo: { src: treatmentBed, alt: "Height-adjustable treatment bed at ARISE", position: "70% 60%" },
  },
  {
    title: "Pediatric Physiotherapy",
    description: "Support for children's movement, posture, balance and motor development.",
    icon: "children",
    photo: { src: playArea, alt: "Children's climbing frame and alphabet floor mat at ARISE", position: "50% 70%" },
  },
  {
    title: "Speech Therapy",
    description: "Support for speech, language and communication development.",
    icon: "speech",
    photo: { src: activityShelf, alt: "Shelf of learning games and activity materials at ARISE", position: "0% 50%" },
  },
  {
    title: "Occupational Therapy",
    description: "Support for fine motor skills, sensory processing and daily living activities.",
    icon: "puzzle",
    photo: { src: ballPit, alt: "Colorful sensory ball pit at ARISE", position: "50% 70%" },
  },
  {
    title: "Behavioral Therapy",
    description: "Support for behavior, emotional regulation and social skills.",
    icon: "group",
    photo: { src: therapyCorner, alt: "Children's therapy corner with an elephant wall painting at ARISE", position: "50% 68%" },
  },
  {
    title: "Women's Health Physiotherapy",
    description: "Specialized physiotherapy support for women's health needs.",
    icon: "female",
    photo: { src: treatmentRoom, alt: "Treatment room with privacy curtains at ARISE", position: "85% 50%" },
  },
  {
    title: "AI & VR-Based Rehabilitation",
    description: "Technology-assisted rehabilitation to support engaging, guided therapy.",
    icon: "vr",
    photo: { src: vrHeadset, alt: "VR rehabilitation headset and controllers at ARISE", position: "50% 22%" },
  },
];

export const team: { name: string; role: string; photo: Photo }[] = [
  { name: "Dr. Sunil", role: "Physiotherapist", photo: { src: drSunil, alt: "Dr. Sunil, Physiotherapist at ARISE", position: "53% 50%" } },
  { name: "Dr. Keerthi", role: "Physiotherapist", photo: { src: drKeerthi, alt: "Dr. Keerthi, Physiotherapist at ARISE", position: "49% 50%" } },
];

export type GalleryItem = Photo & { title: string; shape: "large" | "tall" | "small" };

/** Each row pair fills a 4-column grid exactly: large = 2x2, tall = 1x2, small = 1x1. */
export const gallery: GalleryItem[] = [
  { shape: "large", title: "Children's therapy and play area", src: playArea, alt: "Bright room with climbing frames, small chairs and an alphabet floor mat" },
  { shape: "tall", title: "Clinic reception", src: reception, alt: "ARISE reception with a wood-finish desk and slatted walls" },
  { shape: "tall", title: "VR rehabilitation headset", src: vrHeadset, alt: "White VR headset with two hand controllers and carry case" },
  { shape: "tall", title: "Treadmill", src: treadmill, alt: "Treadmill beside the children's play mat" },
  { shape: "small", title: "Sensory ball pit", src: ballPit, alt: "Ball pit filled with colorful balls", position: "50% 65%" },
  { shape: "large", title: "Physiotherapy treatment room", src: treatmentBed, alt: "Two treatment beds with a wood-panelled wall" },
  { shape: "small", title: "Activity and learning materials", src: activityShelf, alt: "Shelf of games and toys beside two hula hoops" },
  { shape: "tall", title: "Robotic rehabilitation glove", src: roboticGlove, alt: "Robotic rehabilitation glove worn on a hand" },
  { shape: "tall", title: "Exercise bike", src: exerciseBike, alt: "Upright exercise bike" },
  { shape: "tall", title: "Electrotherapy station", src: electrotherapy, alt: "Two trolleys holding electrotherapy units" },
  { shape: "small", title: "Treatment bays", src: treatmentRoom, alt: "Treatment beds separated by curtains" },
  { shape: "small", title: "IFT unit", src: iftUnit, alt: "Physio IFT electrotherapy unit" },
];

/**
 * Real patient stories only. Add an entry after the patient (or a child's
 * parent or guardian) has given written permission to publish it.
 */
export type Story = { quote: string; name: string; permission: "written" };
export const stories: Story[] = [];
