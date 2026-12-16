export const websiteContent = {
  brand: {
    name: "13 Dimensions Studio",
    descriptor: "3D & Visualization · Software Development",
  },
  home: {
    eyebrow: "3D & Visualization · Software Development",
    headline: "Established in 3D. Building for what’s next.",
    introduction: "13 Dimensions Studio brings established 3D & Visualization expertise together with modern Software Development to create considered visual and digital work.",
    primaryAction: "Explore Our Work",
    secondaryAction: "Start a Project",
    featuredHeading: "Selected Work",
    featuredIntroduction: "Explore selected 3D projects and discover the Studio's software development practice.",
    featuredAction: "View All Work",
  },
  showreel: {
    heading: "Showreel",
    description: "A glimpse into our visual production capabilities in 3D animation, modeling, and visualization.",
    caption: "This showreel highlights selected work created through our 3D visualization and animation services.",
    backgroundVideo: "/media/showreel-background.mp4",
    finalVideo: "/media/showreel-final.mp4",
    poster: "/media/showreel-poster.webp",
    imageAlt: "Aerial view of a 3D-rendered urban environment",
  },
  services: {
    heading: "Services",
    introduction: "Our work brings together established 3D & Visualization expertise and modern Software Development.",
    groups: [
      {
        title: "3D & Visualization",
        introduction: "Visual work shaped through modeling, animation, and carefully considered detail.",
        services: [
          { title: "3D Modeling & Design", description: "Detailed 3D models and assets for visual projects." },
          { title: "3D Animation & Motion", description: "Animated visuals for products, spaces, and ideas." },
          { title: "Architectural Visualization", description: "Visual presentations of architectural spaces and environments." },
          { title: "Product Visualization", description: "Product imagery created to show form, materials, and detail." },
          { title: "Industrial & Technical Visualization", description: "Clear visual presentations of equipment, systems, and technical subjects." },
          { title: "3D Environment & Scene Design", description: "Designed environments and scenes for visual storytelling and presentation." },
          { title: "3D Rendering & Visualization", description: "Finished imagery that presents 3D work with clarity and impact." },
        ],
      },
      {
        title: "Software Development",
        introduction: "Digital products and systems designed around the needs of each project.",
        services: [
          { title: "Web Development", description: "Websites and web applications shaped around project goals." },
          { title: "Mobile App Development", description: "Mobile applications for useful, focused digital experiences." },
          { title: "Custom Software Development", description: "Software built to address specific operational or product needs." },
          { title: "Backend, API & Data Systems", description: "The services and data foundations that support digital products." },
          { title: "AI Solutions & AI Agents", description: "AI-powered applications and agents for practical use cases." },
          { title: "Automation & Workflow Solutions", description: "Connected workflows that reduce repetitive manual work." },
        ],
      },
    ],
    inquiry: "Have a different requirement? Tell us about your project.",
  },
  portfolio: {
    heading: "Selected Work",
    introduction: "Explore the Studio's 3D visualization portfolio and software development work.",
    visual: {
      title: "3D & Visualization",
      introduction: "Selected 3D work across product, architecture, and technical visualization.",
    },
    digital: {
      title: "Software Development",
      introduction: "Selected software development projects. Project assets and case studies will be added as they are prepared.",
    },
    note: "Selected projects from 13 Dimensions Studio.",
    action: "Discuss a Similar Project",
  },
  about: {
    credibilityStats: [
      { value: "30+", label: "Years Combined Experience" },
      { value: "50+", label: "Visual Projects Produced" },
      { value: "2024", label: "Founded" },
      { value: "3", label: "Countries" },
    ],
  },
  contact: {
    heading: "Have a Project in Mind?",
    introduction: "Tell us what you’re looking to create. Share a few details and we’ll be in touch about the next step.",
    email: "13dimensions.studio@gmail.com",
    disciplines: ["3D & Visualization", "Software Development", "Multidisciplinary"],
    helper: "Required fields must be completed. Add a Google Drive, Figma, or Dropbox link if you have a brief.",
    success: "Thank you. Your inquiry has been sent.",
    error: "Please try again, or email the Studio directly.",
  },
  footer: {
    socialLinks: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/13dimensions.studio" },
      { label: "Instagram", href: "https://www.instagram.com/13dimensions.studio/" },
      { label: "Facebook", href: "https://www.facebook.com/13dimensions.studio/" },
      { label: "Behance", href: "https://www.behance.net/13dimensionsstudio" },
      { label: "GitHub", href: "https://github.com/13dimensionsstudio" },
    ],
    copyright: "© 2026 13 Dimensions Studio. All Rights Reserved.",
  },
} as const;
