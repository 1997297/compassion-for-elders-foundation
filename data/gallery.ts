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
    id: "sample-companionship-courtyard",
    src: "/images/gallery/gallery-01-companionship.jpg",
    alt: "A young community volunteer sitting on a garden bench reading together with a smiling elderly Nigerian grandmother.",
    caption: "Sample imagery: Quiet companionship and shared reading outdoors",
    category: "Companionship",
    published: true,
    displayOrder: 1,
    isSample: true,
  },
  {
    id: "sample-wellness-check",
    src: "/images/gallery/gallery-02-wellness-check.jpg",
    alt: "A friendly health volunteer calmly checking blood pressure for a smiling older Nigerian man in a bright community space.",
    caption: "Sample imagery: Reassuring wellbeing check-ins and health awareness",
    category: "Health & Wellbeing",
    published: true,
    displayOrder: 2,
    isSample: true,
  },
  {
    id: "sample-shared-meal",
    src: "/images/gallery/gallery-03-shared-meal.jpg",
    alt: "Elderly Nigerian men and women gathered around a wooden table sharing fresh fruit and warm tea with community volunteers.",
    caption: "Sample imagery: Shared meals and welcoming community fellowship",
    category: "Community Outreach",
    published: true,
    displayOrder: 3,
    isSample: true,
  },
  {
    id: "sample-garden-walk",
    src: "/images/gallery/gallery-04-garden-walk.jpg",
    alt: "An older Nigerian woman smiling peacefully while walking along a sunlit tree-lined garden path with a caring companion.",
    caption: "Sample imagery: Gentle mobility support and morning walks",
    category: "Companionship",
    published: true,
    displayOrder: 4,
    isSample: true,
  },
  {
    id: "sample-intergenerational-story",
    src: "/images/gallery/gallery-05-storytelling.jpg",
    alt: "An elderly Nigerian grandfather sharing stories warmly with an attentive circle of younger adults in a sunlit lounge.",
    caption: "Sample imagery: Intergenerational dialogue and honouring elders' wisdom",
    category: "Intergenerational",
    published: true,
    displayOrder: 5,
    isSample: true,
  },
  {
    id: "sample-outreach-baskets",
    src: "/images/gallery/gallery-06-care-package.jpg",
    alt: "Two Nigerian community volunteers thoughtfully packing woven baskets with fresh produce and household essentials.",
    caption: "Sample imagery: Preparing essential care packages for outreach visits",
    category: "Community Outreach",
    published: true,
    displayOrder: 6,
    isSample: true,
  },
];

export function getPublishedGalleryItems(): GalleryItem[] {
  return galleryItems
    .filter((item) => item.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
