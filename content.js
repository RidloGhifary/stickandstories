/* =====================================================================
   STICK & STORIES: the only file you edit week to week.

   NEW EPISODE: copy one block in "episodes", paste it at the TOP, edit.
   The top block is automatically the featured "latest episode".
   "youtube": paste any YouTube link (watch, youtu.be or shorts).
   Leave it "" and the buttons open your channel instead.
   ===================================================================== */
window.SITE = {
  name: "Stick & Stories",
  tagline: "Timeless stories, history, and miracles brought to life through simple 2D stick-figure animation. New animated episodes every week.",

  episodes: [
    {
      title: "How One Staff Split the Sea | The Complete Story of Prophet Musa (Animated)",
      hook: "An army behind, the sea ahead, and one staff raised between them.",
      image: "assets/ep-musa.jpg",
      youtube: "https://www.youtube.com/embed/h6mf4FKNUK4"
    }
  ],

  // Vertical 9:16 clips. "url": a direct video or image file. "image": optional cover.
  shorts: [
    { title: "Chased to the Shore", label: "Chapter 1", image: "assets/short-1.jpg", url: "https://d0u6xi2xhl.ufs.sh/f/tNNft0ZqBvqZpduD1QfSBlLEw4J8WA0mKNa1qjdxD5kfgIGt" },
    { title: "Nowhere Left to Run", label: "Chapter 2", image: "assets/short-2.jpg", url: "https://d0u6xi2xhl.ufs.sh/f/tNNft0ZqBvqZbtxotnXVEflSh7pAY9dPkBLsawr5F2gmcy8i" },
    { title: "One Staff, Raised", label: "Chapter 3", image: "assets/short-3.jpg", url: "https://d0u6xi2xhl.ufs.sh/f/tNNft0ZqBvqZz07bfcn2yXLFhVUAJkmP80YSlxbsnw3G1Z5g" },
    { title: "A Path Through the Sea", label: "Chapter 4", image: "assets/short-4.jpg", url: "https://d0u6xi2xhl.ufs.sh/f/tNNft0ZqBvqZro552xMVeDp8zJY4M5lPafnsOAUH6FGCTWyg" }
  ],

  // Support link shown in the footer. Leave url "" to hide it.
  support: { label: "Buy me a coffee", note: "Keep the stories coming.", url: "https://buymeacoffee.com/stickandstories" },

  comingNext: { title: "The next story is being drawn", note: "A new episode arrives every week." },

  socials: [
    { id: "youtube",   name: "YouTube",   handle: "@watchstickandstories", what: "Full animated films", note: "Complete stories from beginning to end.", action: "Watch on YouTube",   url: "https://www.youtube.com/@watchstickandstories" },
    { id: "tiktok",    name: "TikTok",    handle: "@stickandstories2",     what: "Daily bite-sized chapters", note: "Short chapters and clips.",        action: "Follow on TikTok",    url: "https://www.tiktok.com/@stickandstories2" },
    { id: "instagram", name: "Instagram", handle: "@watchstickandstories", what: "Reels and art",       note: "Frames and drawings from the stories.",   action: "See the art",         url: "https://www.instagram.com/watchstickandstories" },
    { id: "facebook",  name: "Facebook",  handle: "stickandstories",       what: "Full clips and community", note: "Watch, share and talk it over.",    action: "Join on Facebook",    url: "https://www.facebook.com/stickandstories" }
  ]
};
