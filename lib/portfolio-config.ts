// ─────────────────────────────────────────────────────────────
// Edit everything about your portfolio here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  // Shown as the big morphing logo + the navbar wordmark.
  logo: "MXD",
  // Big name in the hero.
  name: "Alexandru Moldovan - SIBIU, ROMANIA",
  // Titlul complet aici, așa cum îl vrei afișat în Hero
  title: "Visual Graphic Designer & Video Editor",
  // A few lines of summary.
  summary:
  "I'm a video editor with a strong focus on creating clean, smooth animations and high-quality long-form and short-form content for content creators and brands. Over the past few years, I've had the opportunity to work with multiple creators across different niches, turning raw footage into engaging videos that keep viewers interested from start to finish.",
  photo: "/works/profile.png",
}

// Contact buttons in the navbar.
export const contact = {
  // Full LinkedIn profile URL.
  linkedin: "https://www.linkedin.com/in/alexandru-david-moldovan-416a67255/",
  // Adăugăm github aici pentru a elimina eroarea din ScrollNav
  github: "https://github.com/mxd04", 
  // Your email address.
  email: "alex.mxldo@gmail.com",
  // Phone in international format with no symbols.
  phone: "+40752753039",
}

export type Work = {
  title: string
  type: "image" | "video"
  src: string
  poster?: string
}

export const works: Work[] = [
  { title: "Work 1", type: "video", src: "/works/1.mp4" },
  { title: "Work 2", type: "video", src: "/works/vw.mp4" },
  { title: "Work 3", type: "video", src: "/works/2.mp4" },
  { title: "Work 4", type: "video", src: "/works/3.mp4" },
  { title: "Work 5", type: "video", src: "/works/4.mp4" },
  { title: "Work 6", type: "video", src: "/works/5.mp4" },
  { title: "Work 1", type: "video", src: "/works/6.mp4" },
  { title: "Work 2", type: "video", src: "/works/7.mp4" },
  { title: "Work 3", type: "video", src: "/works/8.mp4" },
  { title: "Work 4", type: "video", src: "/works/9.mp4" },
  { title: "Work 5", type: "video", src: "/works/10.mp4" },
  { title: "Work 6", type: "video", src: "/works/11.mp4" },
  { title: "Work 3", type: "video", src: "/works/12.mp4" },
  { title: "Work 4", type: "video", src: "/works/13.mp4" },
  { title: "Work 5", type: "video", src: "/works/14.mp4" },
  { title: "Work 6", type: "video", src: "/works/15.mp4" },
  { title: "Work 1", type: "video", src: "/works/16.mp4" },
  { title: "Work 2", type: "video", src: "/works/17.mp4" },
  { title: "Work 3", type: "video", src: "/works/18.mp4" },
  { title: "Work 4", type: "video", src: "/works/19.mp4" },
  { title: "Work 5", type: "video", src: "/works/20.mp4" },
  { title: "Work 1", type: "image", src: "/works/1.jpg" },
  { title: "Work 2", type: "image", src: "/works/2.jpg" },
  { title: "Work 3", type: "image", src: "/works/3.jpg" },
  { title: "Work 4", type: "image", src: "/works/4.jpg" },
  { title: "Work 5", type: "image", src: "/works/5.jpg" },
  { title: "Work 6", type: "image", src: "/works/6.jpg" },
  { title: "Work 1", type: "image", src: "/works/7.jpg" },
  { title: "Work 2", type: "image", src: "/works/8.jpg" },
  { title: "Work 3", type: "image", src: "/works/9.jpg" },
  { title: "Work 4", type: "image", src: "/works/10.jpg" },
  { title: "Work 5", type: "image", src: "/works/11.jpg" },
  { title: "Work 6", type: "image", src: "/works/12.jpg" },
  { title: "Work 1", type: "image", src: "/works/13.jpg" },
  { title: "Work 2", type: "image", src: "/works/14.jpg" },
  { title: "Work 3", type: "image", src: "/works/15.jpg" },
  { title: "Work 4", type: "image", src: "/works/16.jpg" },
  { title: "Work 5", type: "image", src: "/works/1.png" },
  { title: "Work 6", type: "image", src: "/works/2.png" },
  { title: "Work 5", type: "image", src: "/works/3.png" },
  { title: "Work 6", type: "image", src: "/works/4.png" },
  { title: "Work 5", type: "image", src: "/works/5.png" },
  { title: "Work 6", type: "image", src: "/works/6.png" },
  { title: "Work 5", type: "image", src: "/works/7.png" },
  { title: "Work 6", type: "image", src: "/works/8.png" },
  { title: "Work 6", type: "image", src: "/works/9.png" },
  
]