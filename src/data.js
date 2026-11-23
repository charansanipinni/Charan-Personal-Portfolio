export const projectData = {
  youtube: {
    category: 'AI AUTOMATION / CONTENT OPERATIONS', title: 'The Content Engine', image: 'youtube-workflow-original.jpeg', phoneScreenshot: true, diagram: 'youtube-workflow.svg', alt: 'Original n8n YouTube Content Engine workflow',
    intro: 'A multi-step n8n workflow that connects video files with AI-assisted content preparation, publishing, and team updates. Built around the repetitive work that sits between making a video and getting it ready to share.',
    challenge: 'Content creation involves more than recording. Titles, descriptions, metadata, short-form ideas, and publishing updates all need to stay connected.',
    steps: ['Start with a scheduled trigger and videos from Google Drive.', 'Prepare a title, description, SEO tags, and a short-form script with AI.', 'Connect the prepared content to YouTube and send Slack or WhatsApp updates.'],
    note: 'Architecture based on the supplied n8n workflow: scheduled Drive input, AI metadata and script preparation, YouTube publishing, Slack and WhatsApp notifications. Original n8n editor screenshot. Explore a simplified map below; the interactive walkthrough demonstrates the architecture.'
  },
  muses: {
    category: 'AI AUTOMATION / RESEARCH', title: 'Hidden Muses', image: 'hidden-muses-original.jpeg', diagram: 'hidden-muses.svg', alt: 'Original n8n Hidden Muses story discovery workflow',
    intro: 'An automated story-hunting workflow designed to discover underexplored ideas, turn them into an email digest, and remember what has already been shared.',
    challenge: 'Finding interesting stories can become a daily research loop. A useful digest needs fresh material and a reliable way to avoid sending the same ideas again.',
    steps: ['Load previously sent stories on a daily schedule.', 'Build an exclusion list before AI-assisted story discovery.', 'Format the digest, email it, and log the new stories for the next run.'],
    note: 'Based on my supplied “Hidden Muses — Underhyped Story Hunter” workflow reference. Original n8n editor screenshot, with a simplified map below to make the sequence easier to follow.'
  },
  scitisense: {
    category: 'WEBSITE / RESEARCH & TECHNOLOGY', title: 'Scitisense Futurize', image: 'scitisense-hero.webp', alt: 'Scitisense Futurize hero captured from the supplied recording',
    intro: 'A business website presenting scientific research, technology services, training, and consultancy through a clear visual story. The supplied walkthrough shows the hero, interactive scenes, process, and collaborators.',
    challenge: 'Make a broad technical offering understandable, with an engaging introduction and clear paths into services and contact.',
    steps: ['Introduce the company through a focused hero and connected-systems visual.', 'Use interactive scenes and a three-step process to explain the work.', 'Guide visitors toward relevant expertise and a conversation.'],
    note: 'Project supplied by Charan. The image and silent walkthrough are taken from his recording. Details describe the visible website; the company’s own metrics are not portfolio outcome claims.',
    url: 'https://www.scitisensefuturize.in/', linkText: 'Visit Scitisense Futurize', video: 'scitisense-walkthrough.mp4'
  },
  akbar: {
    category: 'WEBSITE / PERSONAL PORTFOLIO', title: 'Akbar’s digital home', image: 'akbar-hero.webp', alt: 'Akbar’s portfolio hero captured from the supplied recording',
    intro: 'A personal portfolio that introduces Akbar through an expressive portrait-led hero, changing role titles, and a memorable set of doors into his work.',
    challenge: 'Give a multifaceted personal brand a recognizable home while helping visitors find work, background, and contact information.',
    steps: ['Build the introduction around a portrait and an adaptable role headline.', 'Use themed interactive doors to invite exploration of the portfolio.', 'Keep work, about, and contact destinations easy to reach.'],
    note: 'Project supplied by Charan. Both the hero preview and the silent walkthrough come from the supplied website recording.',
    url: 'https://akbar-teal.vercel.app/', linkText: 'Visit Akbar’s portfolio', video: 'akbar-walkthrough.mp4'
  },
  travel: {
    category: 'CLIENT COLLABORATION / WEBSITE', title: 'A safer way to explore', image: 'tatsyana-hero.webp', alt: 'Supplied screenshot of Tatsyana’s travel coaching website',
    intro: 'A website collaboration with Tatsyana Wade, a solo travel coach and content creator. Her platform brings together travel safety guidance, a free guide, and a way for visitors to connect with her.',
    challenge: 'Translate a creator’s existing vision into a clear online home that introduces her work and helps visitors find the next step.',
    steps: ['Collaborate around the client’s vision for her new website.', 'Support a digital presence for travel safety and coaching.', 'Bring the project to launch, as shared in Tatsyana’s public recommendation.'],
    note: 'The hero image is the website screenshot supplied for this portfolio. Tatsyana’s recommendation and feedback are available in the client section below.',
    url: 'https://tatsyana.store', linkText: 'Visit Tatsyana’s website'
  }
};

export const flowExamples = {
  content: [
    ['A video becomes the starting point.', 'A scheduled workflow looks for video files in Google Drive.', 'INPUT / GOOGLE DRIVE', 'A new video file', 'The same starting point keeps the preparation steps connected.'],
    ['One source. Several useful drafts.', 'AI prepares a title, description, SEO tags, and a short-form script.', 'DRAFTS / AI PREPARATION', 'Title + description + tags + short script', 'Review the drafts for accuracy and tone before publishing.'],
    ['Ready for the publishing step.', 'The workflow connects the prepared material to YouTube.', 'DESTINATION / YOUTUBE', 'Video and publishing metadata', 'Publishing permissions and review rules belong in the final setup.'],
    ['Keep the people in the loop.', 'Slack and WhatsApp nodes connect the workflow to team updates.', 'HANDOFF / NOTIFICATIONS', 'An update in the tools your team uses', 'The workflow reference shows these connections; this demo does not send messages.']
  ],
  stories: [
    ['Start with a little memory.', 'A daily trigger loads the stories already shared.', 'INPUT / STORY HISTORY', 'Previously sent stories', 'A useful research workflow remembers yesterday.'],
    ['Give discovery a clear boundary.', 'An exclusion list guides AI-assisted story discovery toward fresh ideas.', 'RESEARCH / DISCOVERY', 'New story candidates', 'The exclusion list helps keep repeat ideas out of the next digest.'],
    ['Turn research into a readable digest.', 'The selected stories are formatted for an email update.', 'DRAFT / EMAIL DIGEST', 'A concise collection of story ideas', 'Review sources and relevance as part of the production workflow.'],
    ['Send, then remember.', 'The workflow connects email delivery with logging newly shared stories.', 'HANDOFF / EMAIL + LOG', 'A digest and an updated story history', 'This illustrated walkthrough uses sample labels and sends no email.']
  ]
};
