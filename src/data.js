// ---------------------------------------------------------------
// All of the site's editable content lives here.
// Change dates, topics, prices and links in this one file.
// ---------------------------------------------------------------

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Topics', id: 'topics' },
  { label: 'Webcasts', id: 'webcasts' },
  { label: 'Mini Courses', id: 'courses' },
  { label: 'Contact', id: 'contact' },
];

// Form submissions are emailed to nurturingwithnana@gmail.com by FormSubmit (formsubmit.co).
// The code below is FormSubmit's alias for that address, so the address itself
// isn't in the site's code. It was activated from the FormSubmit email.
export const formEndpoint = 'https://formsubmit.co/ajax/da44c9e7f705e1c086966c6f99a0df00';

export const links = {
  email: 'nurturingwithnana@gmail.com',
  instagram: 'https://www.instagram.com/nurturingwithnana/',
  instagramHandle: '@nurturingwithnana',
  facebook: 'https://www.facebook.com/jana.webb.hyatt/',
  facebookName: 'Jana Webb Hyatt',
  pinterest: '', // leave empty to hide the icon
  youtube: 'https://www.youtube.com/@Nurturingwithnana',
  youtubeHandle: '@Nurturingwithnana',
  venmo: 'https://venmo.com/u/Jana-Hyatt',
  venmoHandle: '@Jana-Hyatt',
};

// ---- Goal 1: topic library (Instagram posts link here) ----------
// Each topic gets its own link: yoursite.com/#topic-<slug>
// Put that link in the matching Instagram post or bio.
export const topics = [
  {
    slug: 'first-teacher',
    tag: 'Teaching',
    title: "Parents are a child's first teacher",
    summary: "Long before any classroom, children learn at home. Nana shares why you are your child's first teacher.",
    video: 'https://photos.app.goo.gl/cm7fUDueajMbQRSj7',
    print: '#',
    color: 'var(--tan-soft)',
  },
  {
    slug: 'bedtime',
    tag: 'Routines',
    title: 'Peaceful bedtimes in a busy house',
    summary: 'The simple wind-down routine that got eight kids to sleep (most nights).',
    video: 'https://youtube.com/shorts/a4Y1e6JmKyo',
    print: '#',
    color: 'var(--blush)',
  },
  {
    slug: 'dinner-jobs',
    tag: 'Responsibility',
    title: 'Dinner Job Options',
    summary: 'Some ideas to organize dinner jobs.',
    video: '#',
    print: './printables/dinner-job-options.pdf',
    color: 'var(--pink)',
  },
  {
    slug: 'siblings',
    tag: 'Siblings',
    title: 'When siblings squabble',
    summary: 'Turning everyday fights into lessons in kindness and repair.',
    video: '#',
    print: '#',
    color: 'var(--tan-soft)',
  },
  {
    slug: 'mealtime',
    tag: 'Mealtime',
    title: 'The family table',
    summary: 'Conversation starters and easy meals that bring everyone together.',
    video: '#',
    print: '#',
    color: 'var(--pink)',
  },
  {
    slug: 'big-feelings',
    tag: 'Emotions',
    title: 'Big feelings, little people',
    summary: 'Calm words to use when your child is overwhelmed.',
    video: '#',
    print: '#',
    color: 'var(--tan-soft)',
  },
  {
    slug: 'screen-time',
    tag: 'Modern Life',
    title: 'Screens & the simple life',
    summary: 'Gentle family rules for devices, from toddlers to teens.',
    video: '#',
    print: '#',
    color: 'var(--blush)',
  },
];

// ---- Goal 2: free webcasts --------------------------------------
export const webcastDetails = {
  cost: 'Free',
  where: 'Live on Zoom (recording sent to everyone who signs up)',
  length: '45 minutes',
};

export const webcasts = [
  {
    season: 'Winter',
    when: 'January 28, 2027',
    date: 'Thursday · 7:00 pm Mountain Time',
    otherZones: '9 pm Eastern · 8 pm Central · 6 pm Pacific',
    topic: 'Helping Children Make Choices',
  },
  {
    season: 'Fall',
    when: 'September 30, 2027',
    date: 'Thursday · 7:00 pm Mountain Time',
    otherZones: '9 pm Eastern · 8 pm Central · 6 pm Pacific',
    topic: 'Helping Children Make Choices, Part\u00a02',
  },
];

// ---- Goal 3: online mini courses --------------------------------
export const courseDetails = {
  title: "The 4 C's of Parenting",
  price: '$50',
  payment: 'Pay via Venmo',
  where: 'Live on Zoom (not recorded, so come ready to join in)',
  schedule: '4 Thursday evenings',
  length: '45 minutes of teaching + 15–20 minutes of Q&A each week',
};

// Course introduction, shown above the four C's
export const courseIntro = {
  paragraphs: [
    'Parenting is more of an art than a science. If you were to ask an accomplished artist how they created their masterpiece they may be able to share with you some of the basic principles, but applying those principles and making them come alive in the masterpiece takes time. The artist needs to practice and refine that skill to truly perfect it. It is much the same when learning the true principles of parenting. Also, just as each artist will have their own personal style each parent will have their own way of expressing these true principles.',
    'Keeping those ideas in mind, here are a few principles of powerful parenting you may like to consider.',
  ],
  motto: 'There are many right ways to be a parent.',
};

// The four C's: one per week of the course
export const fourCs = [
  {
    week: 1,
    c: 'Connection',
    motto: 'Always connect before you correct.',
    paragraphs: [
      'Connecting with your children is the foundation to a successful relationship and is the place where every parent should begin. It is also known as bonding, or creating a secure attachment. This connection begins from the first moment you hold your child. Look deeply into his or her eyes. Speak to your child and hold them close to you. These moments create connections and are the foundation of learning. You are beginning the process of programming the brain. If the child constantly has his or her needs met, more mental energy can be dedicated to learning and processing the information. If instead the basic needs are not met consistently, energy and attending are diverted from learning to surviving. The focus is narrowed and experiences that would otherwise be the building blocks of knowledge are ignored in order to focus on survival.',
      'How does this information affect us in our daily interactions? Before you want to impart new information to your child, take the time to make sure their basic needs are met. Are they hungry, tired, angry, hurt or lonely? If so, resolve these issues first. Feed them, give them a moment to rest, listen to their concerns, hold them. When the basic needs are met then teach them. Always connect before you correct.',
    ],
  },
  {
    week: 2,
    c: 'Correction',
    motto: 'Is not the same as punishment.',
    paragraphs: [
      'Correcting helps the child see the natural negative consequences of their choices. It is not administering arbitrary punishment. That is not to say that punishment is never an option that should be used, but correction should be used first and more often. The most likely result of punishment is a feeling of animosity that grows between parent and child. Left unchecked this will drive a wedge in the relationship that can eventually destroy the relationship.',
      "Correction helps the child understand the consequences that they cannot see but you as their parent can. It is helpful to ask the child to think through what would happen if they continue the behavior. This is also a good exercise for the parent. This will help the parent and the child understand if the behavior is truly unhelpful or if it simply caters to the preferences of the parent. If the actions are unhelpful, identify with the child why. Then invite them to come up with all the possible ways they could have reacted to the situation. Explore many different options both positive and negative. Then ask the child to predict the most likely outcome of each option. In doing this you're helping the child's brain make the connection between cause and effect, and learn the very important lesson that choices have consequences. Then ask the child to choose which outcome they want. Then ask which action or option they should select in order to receive that outcome or consequence. This will reinforce to the child that they are responsible for their life and the choices and consequences belong to them.",
    ],
  },
  {
    week: 3,
    c: 'Consistency',
    motto: 'They need to feel secure and understand what will never change.',
    paragraphs: [
      'This is possibly one of the least understood principles of parenting. Sometimes as parents we feel that if we are lenient with the rules our young child will know how much we love them and be grateful for our generosity to them. But in reality the opposite is true. If we are ever changing the rules and arbitrarily granting exceptions they begin to lose that certainty that would give them confidence in us and confidence in the system.',
      "This is not an argument in support of cruelty or refusing to listen and incorporate our children's desires and preferences. Listening to our children is crucial and these conversations should be built into the system; not come about because our children are crying or begging for a change. Before decisions are made it should be understood that all ideas and opinions will be a part of the decision making process.",
      "Don't be too quick to set the rules or decide what will or will not happen. Once a schedule has been set or decisions have been made, kindly but consistently enforce and reinforce those norms to create the consistency that will lead to confidence in you as the parent and in the system. Establish regular times where the norms are evaluated and adjusted in order to allow input.",
    ],
  },
  {
    week: 4,
    c: 'Culture',
    motto: 'Parenting is like being the Captain of a large cruise ship.',
    paragraphs: [
      'These principles, applied consistently over time will create your family culture. Being a parent is like being the Captain of a large cruise ship. Large, seismic shifts in family life run the risk of capsizing the boat but small changes in direction you would like to go, over time lead to a dramatically different destination. Consider carefully what you would like to establish as your family culture. This culture becomes a powerful force of its own. Regardless of what anyone within the family decides to do, the family culture can set a course and drive the actions of the members in the family. It will create for your children a sense of what is "Normal". It will also establish the default response in our children.',
      'We are ultimately responsible for our own actions but our family culture will be the pre-set response that we will have to intentionally adjust if in later life we realize the preset actions are counterproductive. Be mindful of what you are creating as a family culture. Take the time when your family is young to make the necessary adjustments as you learn and grow together. Unresolved problems will linger until they are identified, addressed and overcome. Work together with all members of the family to decide what the family culture should be.',
    ],
  },
];

export const courseSessions = [
  { name: 'February Session', dates: ['Feb 4', 'Feb 11', 'Feb 18', 'Feb 25'], year: 2027 },
  { name: 'October Session', dates: ['Oct 7', 'Oct 14', 'Oct 21', 'Oct 28'], year: 2027 },
];
