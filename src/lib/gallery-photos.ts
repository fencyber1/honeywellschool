/**
 * Curated photographs of Honeywell School's Airport Residential Area branch.
 * Kept in one place so captions, alt text, crops and the editorial grid layout
 * stay consistent between the gallery page and future photo stories.
 */

export type GalleryPlate = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Tailwind object-position utility when a crop needs to favour part of the frame. */
  position?: string;
  /** Column span inside the 12-column editorial grid at sm and up. */
  span: string;
  /** Aspect ratio: 4:3 on small screens, editorial ratio from sm up. */
  aspect: string;
  /** Optional top offset for a stepped, magazine-style rhythm. */
  stagger?: string;
};

export type GalleryCategory =
  | "Learning through play"
  | "Words, numbers & the world"
  | "Outdoor play & movement"
  | "Campus & community";

export type GalleryChapter = {
  category: GalleryCategory;
  number: string;
  title: string;
  intro: string;
  plates: readonly GalleryPlate[];
};

const LANDSCAPE = "aspect-[4/3] sm:aspect-[3/2]";

function plate(
  n: number,
  caption: string,
  alt: string,
  width: number,
  height: number,
  layout: { span: string; aspect: string; stagger?: string; position?: string },
): GalleryPlate {
  return {
    src: `/gallery/airport/airport-${String(n).padStart(2, "0")}.jpg`,
    caption,
    alt,
    width,
    height,
    ...layout,
  };
}

export const galleryChapters: readonly GalleryChapter[] = [
  {
    category: "Learning through play",
    number: "01",
    title: "Learning through play",
    intro:
      "Hands-on discovery in our classrooms — sorting, building, threading, pretending and learning together.",
    plates: [
      plate(
        23,
        "Play cakes and counting",
        "A Honeywell pupil in a green uniform concentrating as she builds play cakes with straws and beads",
        1280,
        853,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        6,
        "Sorting and stacking",
        "A toddler in an orange polo shirt sorting colourful translucent cups at a classroom table",
        667,
        1000,
        { span: "sm:col-span-5", aspect: "aspect-[4/3] sm:aspect-[4/5]", stagger: "sm:mt-10" },
      ),
      plate(
        18,
        "Patterning",
        "A pupil in glasses concentrating on a patterning board with coloured counters",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        1,
        "Puzzles and problem-solving",
        "Two young Honeywell pupils concentrating on wooden shape puzzles with an alphabet wall behind them",
        1000,
        667,
        { span: "sm:col-span-4", aspect: "aspect-[4/3] sm:aspect-square", stagger: "sm:mt-10" },
      ),
      plate(
        7,
        "Curious minds",
        "A young girl in a green checked uniform standing at a classroom table with an alphabet wall behind her",
        800,
        1000,
        { span: "sm:col-span-4", aspect: "aspect-[4/3] sm:aspect-[4/5]" },
      ),
      plate(
        30,
        "Circle time",
        "A teacher leading a circle-time session with pupils seated on colourful chairs",
        1280,
        853,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        16,
        "Beads and fine motor skills",
        "A teacher and child threading beads and pipe cleaners together at a red table",
        667,
        1000,
        { span: "sm:col-span-5", aspect: "aspect-[4/3] sm:aspect-[4/5]", stagger: "sm:mt-10" },
      ),
      plate(
        19,
        "Building blocks",
        "Children at a classroom table building with red, yellow and blue play blocks",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        14,
        "In the classroom",
        "A girl and a boy in uniforms sitting at a red classroom table beside wooden shelving",
        1000,
        667,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        8,
        "Colours and shapes",
        "A teacher sitting with toddlers at a blue table exploring colourful cups and shape play",
        1000,
        667,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        35,
        "Splish, splash",
        "A teacher helping young children pour and play at a green water tub",
        1280,
        1600,
        { span: "sm:col-span-4", aspect: "aspect-[4/3] sm:aspect-[4/5]", position: "object-[50%_35%]" },
      ),
      plate(
        15,
        "Sensory play",
        "A toddler in an orange polo shirt playing at a table with a green basin and stacking cups",
        1000,
        667,
        { span: "sm:col-span-4", aspect: "aspect-[4/3]" },
      ),
      plate(
        17,
        "Cutting and creating",
        "A boy in a green polo shirt cutting paper with scissors at a green classroom table",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-10" },
      ),
      plate(
        27,
        "The play kitchen",
        "Children in green uniforms busy at a classroom play kitchen",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        28,
        "Playing shop",
        "A child in a red shirt playing shop with a basket of pineapples and tins",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        26,
        "Play café",
        "Two children in green shirts playing with toy food and a toy laptop at a red table",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        31,
        "Learning together",
        "Pupils in green uniforms working in groups at tables during a lesson",
        1280,
        853,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        29,
        "Pretend play",
        "A toddler in a green polo behind a red table with a pineapple and toy food props",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        32,
        "Building with chairs",
        "A girl in a green uniform stacking blue classroom chairs",
        1280,
        853,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
    ],
  },
  {
    category: "Words, numbers & the world",
    number: "02",
    title: "Words, numbers & the world",
    intro: "Early writing, phonics, number play and first explorations of the world around us.",
    plates: [
      plate(
        25,
        "Jolly Phonics",
        "A teacher at a whiteboard of Jolly Phonics letters holding up an illustrated storybook",
        1280,
        854,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        11,
        "Focused writing",
        "A pupil in glasses and a green checked uniform concentrating on her writing at a desk",
        667,
        1000,
        { span: "sm:col-span-5", aspect: "aspect-[4/3] sm:aspect-[4/5]", stagger: "sm:mt-10" },
      ),
      plate(
        20,
        "Around the world",
        "A teacher showing a globe to pupils gathered around her, with a number chart on the wall behind",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        21,
        "Hands-on geography",
        "Pupils gathered around a table using blue and green cut-outs beside a globe",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        22,
        "Numbers at the table",
        "A young boy at a blue table working with number cards",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-10" },
      ),
      plate(
        9,
        "Writing together",
        "Two pupils in green uniforms writing and drawing in their workbooks at a wooden table",
        1000,
        667,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        5,
        "Guided discovery",
        "A teacher and two young children working on a tabletop activity with paper and art materials",
        1000,
        1000,
        { span: "sm:col-span-5", aspect: "aspect-[4/3] sm:aspect-square", stagger: "sm:mt-10" },
      ),
      plate(
        24,
        "Letter matching",
        "A teacher and a young child matching letter cards on a table",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        13,
        "Drawing and colouring",
        "Three young pupils drawing with crayons on paper at a table",
        1000,
        800,
        { span: "sm:col-span-4", aspect: "aspect-[4/3]" },
      ),
      plate(
        12,
        "Kings and queens for the day",
        "Two children wearing handmade crowns playing with paper crafts at a table",
        1000,
        800,
        { span: "sm:col-span-4", aspect: "aspect-[4/3]", stagger: "sm:mt-8" },
      ),
    ],
  },
  {
    category: "Outdoor play & movement",
    number: "03",
    title: "Outdoor play & movement",
    intro: "Running, climbing, water play and make-believe in the fresh air, every day.",
    plates: [
      plate(
        34,
        "Water play",
        "Children gathered around a red table playing with water and colourful water toys outdoors",
        1280,
        854,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        2,
        "Morning movement",
        "Children in orange and green PE kit jogging across the school yard with a teacher",
        1000,
        800,
        { span: "sm:col-span-5", aspect: "aspect-[4/3]", stagger: "sm:mt-10" },
      ),
      plate(
        37,
        "Climbing confidence",
        "A toddler in a floral top climbing on a yellow and blue playground play structure",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        38,
        "Soft-play adventure",
        "A toddler in a floral top climbing over blue soft-play blocks indoors",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        4,
        "Slide smiles",
        "Two toddlers sitting together on a blue slide in the outdoor play area",
        1000,
        667,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        36,
        "Hand in hand",
        "Two young children in colourful clothes holding hands outside the classroom door",
        1280,
        854,
        { span: "sm:col-span-7", aspect: LANDSCAPE },
      ),
      plate(
        3,
        "Uniform days",
        "Four Honeywell pupils in green and orange uniforms standing together in the school yard",
        1000,
        667,
        { span: "sm:col-span-5", aspect: "aspect-[4/3]", stagger: "sm:mt-10" },
      ),
      plate(
        33,
        "Outdoor moments",
        "Two toddlers in colourful clothes sitting together on the grass beside the outdoor track",
        1280,
        854,
        { span: "sm:col-span-6", aspect: LANDSCAPE },
      ),
      plate(
        39,
        "Outdoors at Honeywell",
        "A teacher and children at an outdoor table beside a Honeywell School crest sign, with playground equipment behind",
        1280,
        853,
        { span: "sm:col-span-6", aspect: LANDSCAPE, stagger: "sm:mt-10" },
      ),
    ],
  },
  {
    category: "Campus & community",
    number: "04",
    title: "Campus & community",
    intro:
      "Our Airport Residential Area campus and the workshops that bring our school community together.",
    plates: [
      plate(
        10,
        "Our Airport campus",
        "The green entrance gate and crest sign of Honeywell School in Airport Residential Area, Accra",
        1280,
        959,
        { span: "sm:col-span-7", aspect: "aspect-[4/3]" },
      ),
      plate(
        50,
        "A ready classroom",
        "A bright, tidy Honeywell classroom with an alphabet wall chart, number frieze and chairs",
        1280,
        854,
        { span: "sm:col-span-5", aspect: LANDSCAPE, stagger: "sm:mt-10" },
      ),
      plate(
        41,
        "Presenting to the team",
        "A facilitator presenting to seated adults in a covered outdoor training area",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        45,
        "Circle discussion",
        "Adults seated in a circle of plastic chairs having a group discussion in the yard",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        46,
        "Facilitator at work",
        "A facilitator speaking and gesturing during a workshop on the school premises",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        49,
        "The Honeywell community",
        "A group photo of Honeywell School staff and community members outside the school",
        1280,
        854,
        { span: "sm:col-span-8", aspect: LANDSCAPE },
      ),
      plate(
        43,
        "Sharing ideas",
        "A workshop facilitator in a navy top speaking and gesturing outdoors",
        1280,
        853,
        { span: "sm:col-span-4", aspect: "aspect-[4/3] sm:aspect-square", stagger: "sm:mt-10" },
      ),
      plate(
        42,
        "Listening and learning",
        "Adults seated on plastic chairs listening and taking notes during a workshop",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        47,
        "Taking notes",
        "Adults listening attentively and taking notes during a session",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE, stagger: "sm:mt-8" },
      ),
      plate(
        48,
        "Together we learn",
        "Adults smiling and participating in a group workshop session",
        1280,
        854,
        { span: "sm:col-span-4", aspect: LANDSCAPE },
      ),
      plate(
        40,
        "Workshop session",
        "A facilitator speaking during a workshop in front of a colourful painted wall",
        1280,
        853,
        { span: "sm:col-span-5", aspect: LANDSCAPE },
      ),
      plate(
        44,
        "A lively discussion",
        "A woman in a green shawl gesturing as she speaks during a group workshop",
        1280,
        854,
        { span: "sm:col-span-7", aspect: LANDSCAPE, stagger: "sm:mt-10" },
      ),
    ],
  },
] as const;

export const galleryCategories: readonly GalleryCategory[] = galleryChapters.map(
  (chapter) => chapter.category,
);

export const totalGalleryPhotos = galleryChapters.reduce(
  (sum, chapter) => sum + chapter.plates.length,
  0,
);
