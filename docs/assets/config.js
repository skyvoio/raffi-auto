/*
 * Raffi Auto Corp. — site configuration (edit this file, no rebuild needed).
 *
 * FORMS
 *   GitHub Pages cannot run server code, so forms post to a static form
 *   handler such as Formspree (https://formspree.io) or Web3Forms.
 *   1. Create a form at your provider and copy its endpoint URL,
 *      e.g. "https://formspree.io/f/abcdwxyz".
 *   2. Replace each "YOUR_FORM_ENDPOINT" below with that URL (one form can
 *      serve all three, or use a separate endpoint per form).
 *   Until replaced, the forms will NOT send. They tell visitors to call
 *   905-683-5897 or email raffi@raffiauto.com instead.
 *
 *   estimatePhotoUploads: set true ONLY if your provider/plan accepts file
 *   uploads (Formspree requires a paid plan for attachments). When false the
 *   estimate form asks people to email photos instead.
 *
 * HERO DRONE VIDEO
 *   Drop a compressed file (< 15 MB) at assets/drone/hero-drone.mp4
 *   (optionally hero-drone.webm), then set heroVideo.enabled to true.
 *   While false, no video request is made and the poster image is shown.
 *
 * HOMEPAGE YOUTUBE VIDEO
 *   Set youtubeUrl to a YouTube watch, youtu.be, shorts, or embed URL.
 *   The homepage validates the domain and uses the clip as a muted, looping
 *   background. The poster remains visible when reduced motion is requested.
 *
 * HOURS
 *   Published hours appear on the Contact page and footer.
 */
window.RAFFI_CONFIG = {
  forms: {
    estimate: "YOUR_FORM_ENDPOINT",
    contact: "YOUR_FORM_ENDPOINT",
    feedback: "YOUR_FORM_ENDPOINT"
  },
  estimatePhotoUploads: false,
  heroVideo: {
    enabled: false,
    mp4: "./assets/drone/hero-drone.mp4",
    webm: "" // e.g. "./assets/drone/hero-drone.webm"
  },
  youtubeUrl: "https://www.youtube.com/watch?v=vtTlIQtI08k&list=PLc-0ED1bGnRE",
  hours: [
    { days: "Mon–Fri", time: "8:00 AM – 5:00 PM" },
    { days: "Sat", time: "9:00 AM – 3:00 PM" },
    { days: "Sun", time: "Closed" }
  ]
};
