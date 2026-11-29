export type GalleryCategory =
  | "All"
  | "Companionship"
  | "Community Outreach"
  | "Health & Wellbeing"
  | "Intergenerational";

/**
 * Gallery item schema designed to map cleanly to a future CMS / Supabase
 * `gallery_items` table (`published`, `category`, `display_order`, `image_url`, etc.).
 */
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  published: boolean;
  displayOrder: number;
  isSample: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Companionship",
  "Community Outreach",
  "Health & Wellbeing",
  "Intergenerational",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "outreach-home-visit",
    src: "/images/gallery/real-01-home-visit.jpg",
    alt: "A Compassion for Elders Foundation representative speaking warmly with an elderly Nigerian man seated outside his home with an outreach care bag.",
    caption: "Warm home visit and compassionate conversation with an elder",
    category: "Companionship",
    published: true,
    displayOrder: 1,
    isSample: false,
  },
  {
    id: "outreach-blood-pressure-check",
    src: "/images/gallery/real-02-wellness-check.jpg",
    alt: "Community health volunteers checking an older Nigerian woman's blood pressure while a Foundation team member sits beside her offering reassurance.",
    caption: "Community health outreach: blood pressure check and reassurance",
    category: "Health & Wellbeing",
    published: true,
    displayOrder: 2,
    isSample: false,
  },
  {
    id: "outreach-care-package-delivery",
    src: "/images/gallery/real-03-care-package.jpg",
    alt: "Compassion for Elders Foundation team members presenting an Every Elder Matters care package bag to an elderly woman in her home.",
    caption: "Delivering outreach care packages directly to elders at home",
    category: "Community Outreach",
    published: true,
    displayOrder: 3,
    isSample: false,
  },
  {
    id: "outreach-companionship-listening",
    src: "/images/gallery/real-04-companionship.jpg",
    alt: "Foundation volunteers in branded maroon shirts sitting attentively beside an elderly Nigerian woman during a personal home visit.",
    caption: "Attentive listening and companionship during an elder visit",
    category: "Companionship",
    published: true,
    displayOrder: 4,
    isSample: false,
  },
  {
    id: "outreach-community-gathering-woman",
    src: "/images/gallery/real-05-community-gathering.jpg",
    alt: "An older Nigerian woman with a walking cane standing alongside Foundation volunteers at a community gathering.",
    caption: "Standing alongside older women with dignity at a community gathering",
    category: "Intergenerational",
    published: true,
    displayOrder: 5,
    isSample: false,
  },
  {
    id: "outreach-medical-volunteer-prep",
    src: "/images/gallery/real-06-medical-team.jpg",
    alt: "Volunteer nurses and medical clinicians organizing health screening supplies at an outreach station.",
    caption: "Volunteer nurses and clinicians preparing medical supplies for outreach",
    category: "Health & Wellbeing",
    published: true,
    displayOrder: 6,
    isSample: false,
  },
  {
    id: "outreach-community-gathering-elder",
    src: "/images/gallery/real-07-community-elder.jpg",
    alt: "An older Nigerian gentleman in traditional attire standing alongside Foundation representatives at a community outreach gathering.",
    caption: "Community fellowship and respect for elders during outreach",
    category: "Community Outreach",
    published: true,
    displayOrder: 7,
    isSample: false,
  },
  {
    id: "outreach-health-screening",
    src: "/images/gallery/real-08-health-screening.jpg",
    alt: "A healthcare volunteer performing a gentle glucose screening check for a seated older Nigerian woman.",
    caption: "On-site wellbeing screening and health awareness check-in",
    category: "Health & Wellbeing",
    published: true,
    displayOrder: 8,
    isSample: false,
  },
];

export function getPublishedGalleryItems(): GalleryItem[] {
  return galleryItems
    .filter((item) => item.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
