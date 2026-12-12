// Every project here is real work supplied by Charan. See CONTENT_SOURCES.md for provenance.
export const projects = [
  {
    id: 'youtube',
    kind: 'automation',
    label: 'AI automation',
    title: 'The Content Engine',
    summary: 'An n8n workflow that takes a video from Google Drive and prepares its title, description, SEO tags and a short-form script, then publishes and notifies the team.',
    image: 'content-engine-workflow.jpg', width: 722, height: 372,
    alt: 'The Content Engine workflow in the n8n editor: schedule trigger, Google Drive, AI title and description, SEO tags, social formatting, short script, YouTube, Slack and WhatsApp',
    tags: ['n8n', 'OpenAI', 'Google Drive', 'YouTube'],
    intro: 'A multi-step n8n workflow for the repetitive work between finishing a video and getting it ready to share.',
    challenge: 'Making a video is only half the job. Titles, descriptions, metadata, short-form ideas and publishing updates all need doing, and they need to stay consistent with each other.',
    steps: ['A scheduled trigger picks up new videos from Google Drive.', 'AI drafts a title, description, SEO tags and a short-form script.', 'The workflow uploads to YouTube and sends a summary to Slack and WhatsApp.'],
    note: 'Screenshot from the n8n editor. The walkthrough further down the page explains each step.',
    diagram: 'youtube-workflow.svg', original: 'youtube-workflow-original.jpeg'
  },
  {
    id: 'muses',
    kind: 'automation',
    label: 'AI automation',
    title: 'Hidden Muses',
    summary: 'A daily research workflow that finds underexplored stories, emails them as a digest and logs every story so it never sends the same one twice.',
    image: 'hidden-muses-original.jpeg', width: 1280, height: 649,
    alt: 'Hidden Muses workflow in the n8n editor: daily trigger, already-sent stories, exclusion list, story discovery, digest formatting, Gmail and a no-repeat log',
    tags: ['n8n', 'AI research', 'Gmail', 'Google Sheets'],
    intro: 'An automated story hunter that finds fresh ideas, turns them into an email digest and remembers what it has already shared.',
    challenge: 'Finding interesting stories every day turns into a research chore. A useful digest needs new material each time and a reliable way to avoid repeats.',
    steps: ['Every day, load the stories that were already sent.', 'Build an exclusion list, then let AI search for new stories.', 'Format and email the digest, and log each new story for next time.'],
    note: 'Screenshot from the n8n editor, with a simplified map of the same flow below.',
    diagram: 'hidden-muses.svg', original: 'hidden-muses-original.jpeg'
  },
  {
    id: 'scitisense',
    kind: 'website',
    label: 'Website',
    title: 'Scitisense Futurize',
    summary: 'A business website for a research and technology company, with interactive scenes that make a broad technical offering easy to follow.',
    image: 'scitisense-hero.webp', width: 1890, height: 916,
    alt: 'Scitisense Futurize home page hero: “Complex ideas. Made intelligent.”',
    tags: ['Business website', 'Interactive', 'Research & tech'],
    intro: 'A website presenting scientific research, technology services, training and consultancy as one clear story.',
    challenge: 'Make a wide technical offering understandable, with an engaging introduction and obvious paths to services and contact.',
    steps: ['Open with a focused hero and a connected-systems visual.', 'Explain the work with interactive scenes and a three-step process.', 'Guide visitors to the right expertise and a conversation.'],
    note: 'The video is a screen recording of the live site, with sound removed.',
    url: 'https://www.scitisensefuturize.in/', linkText: 'Visit scitisensefuturize.in', video: 'scitisense-walkthrough.mp4'
  },
  {
    id: 'akbar',
    kind: 'website',
    label: 'Website',
    title: 'Akbar’s portfolio',
    summary: 'A personal portfolio with a portrait-led hero, rotating role titles and a set of interactive doors into the work.',
    image: 'akbar-hero.webp', width: 1884, height: 908,
    alt: 'Akbar’s portfolio hero: “Hi, I’m Akbar” beside his portrait',
    tags: ['Personal brand', 'Portfolio', 'Motion'],
    intro: 'A personal portfolio that introduces Akbar with an expressive hero, changing role titles and a memorable set of doors into his work.',
    challenge: 'Give a many-sided personal brand one recognisable home, while keeping work, background and contact easy to find.',
    steps: ['Build the introduction around a portrait and a rotating role headline.', 'Invite exploration with themed, interactive doors.', 'Keep work, about and contact one click away.'],
    note: 'The video is a screen recording of the live site, with sound removed.',
    url: 'https://akbar-teal.vercel.app/', linkText: 'Visit Akbar’s portfolio', video: 'akbar-walkthrough.mp4'
  }
];

export const flows = {
  content: {
    name: 'The Content Engine',
    steps: [
      { node: 'Google Drive', title: 'A new video arrives', body: 'On a schedule, the workflow checks Google Drive for new video files.', output: 'A video file, ready to process', tip: 'Every later step works from this one source, so nothing drifts out of sync.' },
      { node: 'OpenAI', title: 'AI drafts the words', body: 'AI writes a title, a description, SEO tags and a short-form script from the video.', output: 'Title, description, tags and a short script', tip: 'You review the drafts for accuracy and tone before anything goes live.' },
      { node: 'YouTube', title: 'Publishing is handled', body: 'The prepared video and its metadata are sent to YouTube.', output: 'A video with complete metadata', tip: 'Publishing permissions and review rules are set up with you.' },
      { node: 'Slack + WhatsApp', title: 'The team hears about it', body: 'A summary goes to Slack and WhatsApp so everyone knows what was published.', output: 'An update in the apps your team already uses', tip: 'No one has to copy links around by hand.' }
    ]
  },
  stories: {
    name: 'Hidden Muses',
    steps: [
      { node: 'Google Sheets', title: 'Remember what was sent', body: 'Each morning the workflow loads every story it has already shared.', output: 'A list of previous stories', tip: 'A research workflow is only useful if it remembers yesterday.' },
      { node: 'AI research', title: 'Look somewhere new', body: 'An exclusion list steers AI-assisted research toward stories that haven’t been covered.', output: 'Fresh story candidates', tip: 'The exclusion list keeps repeats out of the next digest.' },
      { node: 'Formatter', title: 'Make it readable', body: 'The best stories are formatted into a short email digest.', output: 'A clean, skimmable digest', tip: 'Sources and relevance are checked as part of the flow.' },
      { node: 'Gmail + log', title: 'Send and log', body: 'The digest is emailed and each story is logged so it is never sent twice.', output: 'A sent digest and an updated history', tip: 'Tomorrow’s run starts from today’s log.' }
    ]
  }
};

export const contact = {
  email: 'charansanipinni96@gmail.com',
  whatsapp: 'https://wa.me/919394083525',
  phoneDisplay: '+91 93940 83525'
};

export const socials = [
  ['LinkedIn', 'https://www.linkedin.com/in/charan-sanipinni-650233379'],
  ['Instagram', 'https://www.instagram.com/charan_sanipinni/'],
  ['Threads', 'https://www.threads.com/@charan_sanipinni'],
  ['X', 'https://x.com/CharanSanipinni'],
  ['Facebook', 'https://www.facebook.com/GrowWithCharan']
];

// Charan's own photos, cropped and compressed in public/assets/photos.
export const gallery = [
  { src: 'pier-golden.webp', w: 1600, h: 720, shape: 'wide', alt: 'Charan on the cliffs at golden hour, looking out at an old pier over a turquoise sea' },
  { src: 'rock-sit.webp', w: 760, h: 1013, shape: 'tall', alt: 'Charan sitting on rust-coloured rocks above the sea, looking towards the pier' },
  { src: 'sea-stand.webp', w: 760, h: 1140, shape: 'tall', alt: 'Charan standing at the edge of a sea wall with turquoise water behind him' },
  { src: 'pier-look.webp', w: 1600, h: 720, shape: 'wide', alt: 'Charan sitting on the rocks and looking back over his shoulder, with the pier behind' },
  { src: 'golden-back.webp', w: 760, h: 1013, shape: 'tall', alt: 'Charan seen from behind, watching the pier under a golden evening sky' },
  { src: 'road-walk.webp', w: 760, h: 1013, shape: 'tall', alt: 'Charan in a denim shirt walking down a tree-lined road' },
  { src: 'sea-back.webp', w: 760, h: 1140, shape: 'tall', alt: 'Charan seen from behind, hands on hips, facing the open sea' }
];
