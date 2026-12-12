/** Blog posts and Netflix-style shelf entries */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string };

export interface BlogPost {
  slug: string;
  title: string;
  eyebrow: string;
  excerpt: string;
  cover: string;
  date: string;
  readTime: string;
  body: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "business-broker-marketing-become-the-broker-they-already-trust",
    title: "Business Broker Marketing: Become the Broker They Already Trust",
    eyebrow: "AUTHORITY",
    excerpt:
      "How Alanto AI turns your expertise into 24/7 authority — so sellers already trust you before the first call.",
    cover: "/blog/become-the-broker-they-already-trust.jpg",
    date: "December 2026",
    readTime: "12 MIN READ",
    body: [
      {
        type: "p",
        text: "For most established business brokers, the problem is not a lack of experience.",
      },
      {
        type: "p",
        text: "It is that most of that experience disappears the moment the broker leaves the room.",
      },
      {
        type: "p",
        text: "You may have spent 10, 20, or 30 years learning how businesses are valued, why transactions fall apart, how sellers should prepare, which buyers are serious, and how to protect a business owner through one of the biggest financial decisions of their life.",
      },
      {
        type: "p",
        text: "But when a potential seller searches your name at 11:40 PM, how much of that expertise can they actually see?",
      },
      { type: "p", text: "That is the real digital authority problem." },
      {
        type: "p",
        text: "Modern business broker marketing should not simply make you more visible.",
      },
      {
        type: "p",
        text: "It should make a business owner feel like they already know why they should trust you before the first phone call ever happens.",
      },
      {
        type: "p",
        text: "That is where a Digital Twin authority system becomes useful.",
      },

      { type: "h2", text: "The Real Problem With Business Broker Marketing" },
      { type: "p", text: "Most brokerages already do some form of marketing." },
      { type: "p", text: "They have a website." },
      { type: "p", text: "They post listings." },
      { type: "p", text: "They have a LinkedIn profile." },
      {
        type: "p",
        text: "They may have a Google Business Profile, reviews, email campaigns, paid advertising, or content produced by corporate.",
      },
      { type: "p", text: "Those things are useful." },
      {
        type: "p",
        text: "But they often fail to answer the question a serious seller is actually asking:",
      },
      {
        type: "quote",
        text: "Why should I trust this specific broker with my company?",
      },
      { type: "p", text: "Business brokerage has two very different audiences." },
      { type: "p", text: "Buyers are searching for opportunities." },
      { type: "p", text: "Sellers are searching for confidence." },
      {
        type: "p",
        text: "A buyer may care about industry, cash flow, asking price, location, and financing.",
      },
      { type: "p", text: "A seller is evaluating something much more personal." },
      {
        type: "ul",
        items: [
          "Can this person understand what I built?",
          "Can I trust them with confidential information?",
          "Will they represent my business properly?",
          "Do they actually understand transactions like mine?",
          "Will they still know what to do when something goes wrong?",
        ],
      },
      {
        type: "p",
        text: "That is why generic brokerage marketing has a ceiling.",
      },
      { type: "p", text: "A corporate logo cannot replace personal authority." },
      { type: "p", text: "A listing feed cannot communicate judgment." },
      {
        type: "p",
        text: "And a few generic LinkedIn posts cannot reproduce decades of experience.",
      },

      { type: "h2", text: "Business Broker Marketing Has Two Jobs" },
      { type: "p", text: "A strong growth system should do two things." },
      {
        type: "p",
        text: "First, it should help create conversations with business owners.",
      },
      {
        type: "p",
        text: "That can come through referrals, outbound calling, email, LinkedIn, partnerships, paid campaigns, networking, or search.",
      },
      {
        type: "p",
        text: "Second, it should strengthen what happens after somebody hears your name.",
      },
      { type: "p", text: "This second part is often ignored." },
      { type: "p", text: "A business owner gets referred to you." },
      { type: "p", text: "They receive your email." },
      { type: "p", text: "They see your name on LinkedIn." },
      { type: "p", text: "They hear your voicemail." },
      { type: "p", text: "Then they search you." },
      {
        type: "p",
        text: "At that moment, your online presence becomes part of the sales process.",
      },
      {
        type: "p",
        text: "If they find a basic brokerage profile, several old posts, and a generic company website, they still know very little about how you think.",
      },
      {
        type: "p",
        text: "If instead they find useful videos, articles, answers, seller education, transaction insights, and a clear point of view associated with your name, something changes.",
      },
      { type: "p", text: "The first call is no longer completely cold." },
      { type: "p", text: "Trust has already started forming." },

      {
        type: "image",
        src: "/blog/digital-twin-works-24-7.jpg",
        alt: "Your Digital Twin works 24/7",
      },

      { type: "h2", text: "Your Digital Twin Should Work When You Are Not Working" },
      {
        type: "p",
        text: "An experienced broker has a limited number of hours.",
      },
      {
        type: "p",
        text: "Your knowledge does not need to have the same limitation.",
      },
      { type: "p", text: "A Digital Twin is not meant to replace you." },
      { type: "p", text: "It should extend you." },
      {
        type: "p",
        text: "The goal is to take the questions you already answer every week and turn your real knowledge into useful digital assets.",
      },
      { type: "p", text: "For example:" },
      {
        type: "p",
        text: "A seller asks how long a business sale normally takes.",
      },
      { type: "p", text: "You answer it once." },
      { type: "p", text: "That answer can become a video." },
      { type: "p", text: "The video can become an article." },
      { type: "p", text: "The article can become a short LinkedIn post." },
      {
        type: "p",
        text: "The same knowledge can become an FAQ on your website.",
      },
      { type: "p", text: "It can become part of a seller education page." },
      {
        type: "p",
        text: "It can appear when somebody searches for information related to selling a business.",
      },
      { type: "p", text: "You are still the expert." },
      {
        type: "p",
        text: "The system simply gives your expertise more places to exist.",
      },
      {
        type: "p",
        text: "Instead of creating content from nothing every week, the broker becomes the source.",
      },
      { type: "p", text: "The infrastructure handles the multiplication." },

      {
        type: "h2",
        text: "What Should a Business Broker Digital Twin Actually Talk About?",
      },
      {
        type: "p",
        text: "This is where many AI content systems go wrong.",
      },
      {
        type: "p",
        text: "The goal is not to publish endless motivational content about entrepreneurship.",
      },
      {
        type: "p",
        text: "Your content should answer the questions that serious business owners already have.",
      },
      { type: "p", text: "Topics might include:" },
      {
        type: "h3",
        text: "How do I know when my business is ready to sell?",
      },
      {
        type: "p",
        text: "Explain the difference between wanting to exit and actually being prepared for a transaction.",
      },
      { type: "h3", text: "What makes a business more valuable?" },
      {
        type: "p",
        text: "Talk about clean financials, customer concentration, management dependence, recurring revenue, margins, documentation, and transferability.",
      },
      { type: "h3", text: "How long does selling a business take?" },
      {
        type: "p",
        text: "Set realistic expectations around preparation, marketing, buyer qualification, due diligence, financing, and closing.",
      },
      {
        type: "h3",
        text: "Should I tell employees that I am considering a sale?",
      },
      {
        type: "p",
        text: "Explain the confidentiality issues and why timing matters.",
      },
      { type: "h3", text: "What happens during a business valuation?" },
      {
        type: "p",
        text: "Teach owners what determines value instead of simply advertising a free valuation.",
      },
      { type: "h3", text: "What causes deals to fall apart?" },
      {
        type: "p",
        text: "This is where an experienced broker can demonstrate judgment that a generic marketing agency cannot manufacture.",
      },
      { type: "h3", text: "How do I choose a business broker?" },
      {
        type: "p",
        text: "This is one of the most valuable questions you can answer because the content itself becomes proof of your expertise.",
      },
      { type: "p", text: "A serious seller does not need 100 posts." },
      { type: "p", text: "They need enough evidence to think:" },
      {
        type: "quote",
        text: "This person understands what I am about to go through.",
      },

      {
        type: "image",
        src: "/blog/trust-starts-before-the-first-call.jpg",
        alt: "Trust starts before the first call",
      },

      { type: "h2", text: "Trust Starts Before the First Call" },
      {
        type: "p",
        text: "There is an important difference between lead generation and authority.",
      },
      { type: "p", text: "Lead generation gets someone into your world." },
      {
        type: "p",
        text: "Authority changes how they perceive you once they arrive.",
      },
      {
        type: "p",
        text: "Imagine two brokers contact the same owner.",
      },
      {
        type: "p",
        text: "Broker A has a normal website and a LinkedIn profile.",
      },
      {
        type: "p",
        text: "Broker B has a clear personal authority page, several educational videos, articles answering seller questions, strong reviews, transaction insights, and a consistent point of view.",
      },
      { type: "p", text: "Both may be equally competent." },
      {
        type: "p",
        text: "But the owner cannot see competence directly.",
      },
      { type: "p", text: "They see evidence." },
      { type: "p", text: "That evidence reduces uncertainty." },
      {
        type: "p",
        text: "This is especially important in business brokerage because many sellers only sell a company once in their lives.",
      },
      {
        type: "p",
        text: "They are entering a process they do not fully understand.",
      },
      {
        type: "p",
        text: "The broker who educates them before asking for the listing begins the relationship differently.",
      },

      { type: "h2", text: "Why Referrals Still Need Digital Authority" },
      {
        type: "p",
        text: "Referrals are one of the strongest sources of seller opportunities in business brokerage.",
      },
      {
        type: "p",
        text: "But a referral does not mean the seller skips research.",
      },
      { type: "p", text: "A CPA may say:" },
      { type: "quote", text: "Call David. He is a good broker." },
      { type: "p", text: "The owner then searches David." },
      {
        type: "p",
        text: "That search can either strengthen the referral or weaken it.",
      },
      {
        type: "p",
        text: "Digital authority works extremely well with referrals because it helps turn borrowed trust into direct trust.",
      },
      { type: "p", text: "The CPA introduces you." },
      {
        type: "p",
        text: "Your digital presence explains why the introduction made sense.",
      },
      {
        type: "p",
        text: "This is also why content does not need to replace outbound prospecting.",
      },
      { type: "p", text: "It can make outbound stronger." },
      { type: "p", text: "A broker can still call owners." },
      { type: "p", text: "A team can still send emails." },
      { type: "p", text: "You can still build referral relationships." },
      {
        type: "p",
        text: "But now every channel leads back to an environment designed to validate your expertise.",
      },

      {
        type: "image",
        src: "/blog/from-expertise-to-authority-engine.jpg",
        alt: "From expertise to authority engine",
      },

      { type: "h2", text: "From Expertise to an Authority Engine" },
      {
        type: "p",
        text: "The useful way to think about this is not “social media management.”",
      },
      { type: "p", text: "Think of it as an authority engine." },
      {
        type: "p",
        text: "Your raw material is everything already inside your head.",
      },
      {
        type: "ul",
        items: [
          "Your experience.",
          "Your opinions.",
          "Your transaction stories.",
          "Your answers.",
          "Your frameworks.",
          "Your mistakes.",
          "Your understanding of buyers and sellers.",
          "Your knowledge of a local market or industry.",
        ],
      },
      {
        type: "p",
        text: "That raw material is captured and transformed into a connected digital presence.",
      },
      {
        type: "p",
        text: "At Alanto AI, the model is built around several layers.",
      },
      { type: "h3", text: "1. Expertise capture" },
      {
        type: "p",
        text: "We learn how you think, how you speak, what you believe, and how you answer common seller questions.",
      },
      { type: "h3", text: "2. Digital Twin creation" },
      {
        type: "p",
        text: "Your voice, knowledge, positioning, and visual presence become the foundation for scalable content.",
      },
      { type: "h3", text: "3. Authority content" },
      {
        type: "p",
        text: "Your expertise becomes videos, articles, seller answers, educational pages, and short-form content.",
      },
      { type: "h3", text: "4. Search visibility" },
      {
        type: "p",
        text: "The content is structured around real questions business owners search before and during the decision to sell.",
      },
      { type: "h3", text: "5. Distribution" },
      {
        type: "p",
        text: "Your authority is placed across the surfaces where prospects are likely to investigate you.",
      },
      { type: "h3", text: "6. Conversion" },
      {
        type: "p",
        text: "Every useful piece of content eventually gives the right owner a simple next step.",
      },
      { type: "p", text: "A private conversation." },
      {
        type: "p",
        text: "Not every reader will become a seller today.",
      },
      { type: "p", text: "That is fine." },
      {
        type: "p",
        text: "The objective is to become memorable enough that when selling becomes real, your name is already familiar.",
      },

      { type: "h2", text: "Why Generic AI Content Is Not Enough" },
      {
        type: "p",
        text: "AI has made producing content extremely easy.",
      },
      { type: "p", text: "That has created a new problem." },
      {
        type: "p",
        text: "Most AI content sounds like AI content.",
      },
      {
        type: "p",
        text: "It is technically correct, professionally written, and completely forgettable.",
      },
      {
        type: "p",
        text: "Established professionals do not need more generic information attached to their name.",
      },
      {
        type: "p",
        text: "They need their actual expertise translated into digital form.",
      },
      { type: "p", text: "There is a huge difference between:" },
      {
        type: "quote",
        text: "Here are five tips for selling your business.",
      },
      { type: "p", text: "and:" },
      {
        type: "quote",
        text: "Here is what I have seen repeatedly destroy otherwise good transactions after representing business owners in this market.",
      },
      { type: "p", text: "The second statement has a person behind it." },
      { type: "p", text: "That is what authority requires." },
      {
        type: "p",
        text: "AI should make an expert more scalable.",
      },
      {
        type: "p",
        text: "It should not make an expert more generic.",
      },

      { type: "h2", text: "What Should You Measure?" },
      {
        type: "p",
        text: "Do not judge an authority system only by likes.",
      },
      {
        type: "p",
        text: "A business broker does not need to become an influencer.",
      },
      { type: "p", text: "The useful questions are different." },
      {
        type: "ul",
        items: [
          "Are more prospects searching your name?",
          "Are referred sellers spending time with your content?",
          "Are prospects mentioning videos or articles during calls?",
          "Are more people returning to the website?",
          "Are seller-focused pages getting discovered through search?",
          "Are outbound prospects more familiar with you before meetings?",
          "Are prospects arriving with fewer basic trust questions?",
          "Are you building an owned library of expertise that becomes more valuable over time?",
        ],
      },
      {
        type: "p",
        text: "The goal is not attention for the sake of attention.",
      },
      { type: "p", text: "The goal is to reduce the distance between:" },
      { type: "quote", text: "Who is this broker?" },
      { type: "p", text: "and:" },
      {
        type: "quote",
        text: "This is the person I want to speak with.",
      },

      { type: "h2", text: "You Do Not Need to Become a Content Creator" },
      {
        type: "p",
        text: "This is probably the biggest objection experienced brokers have.",
      },
      {
        type: "quote",
        text: "I do not have time to make content.",
      },
      { type: "p", text: "Good." },
      {
        type: "p",
        text: "You should not spend your best hours becoming a full-time content creator.",
      },
      {
        type: "p",
        text: "Your highest value work is advising clients, winning listings, managing transactions, building relationships, and closing deals.",
      },
      {
        type: "p",
        text: "The system should work around that reality.",
      },
      {
        type: "p",
        text: "You already create valuable intellectual property every day.",
      },
      { type: "p", text: "It happens in phone calls." },
      { type: "p", text: "Meetings." },
      { type: "p", text: "Emails." },
      { type: "p", text: "Valuation discussions." },
      { type: "p", text: "Seller objections." },
      { type: "p", text: "Buyer negotiations." },
      { type: "p", text: "Due diligence problems." },
      {
        type: "p",
        text: "The opportunity is to capture that knowledge once and let infrastructure turn it into something reusable.",
      },
      {
        type: "p",
        text: "That is fundamentally different from sitting in front of your phone every morning wondering what to post.",
      },

      {
        type: "h2",
        text: "The Broker of the Future Will Be Searchable Before They Are Reachable",
      },
      {
        type: "p",
        text: "The business brokerage industry remains deeply relationship driven.",
      },
      {
        type: "p",
        text: "That is unlikely to disappear.",
      },
      {
        type: "p",
        text: "But the way relationships begin is changing.",
      },
      {
        type: "p",
        text: "A future seller may first encounter you through:",
      },
      {
        type: "ul",
        items: [
          "Google.",
          "LinkedIn.",
          "YouTube.",
          "An AI search engine.",
          "An article.",
          "A referral.",
          "A short video.",
          "An email.",
          "A podcast clip.",
          "A question you answered six months earlier.",
        ],
      },
      {
        type: "p",
        text: "They may consume several pieces of your thinking before you ever know they exist.",
      },
      { type: "p", text: "That creates an opportunity." },
      {
        type: "p",
        text: "Your reputation no longer has to exist only inside your personal network.",
      },
      { type: "p", text: "Your expertise can become discoverable." },
      {
        type: "p",
        text: "And once it is discoverable, it can keep working long after you close your laptop.",
      },

      {
        type: "h2",
        text: "Is a Digital Twin Right for Every Business Broker?",
      },
      { type: "p", text: "No." },
      {
        type: "p",
        text: "If you are brand new, still learning the industry, or do not yet have meaningful expertise to capture, you probably need experience more than infrastructure.",
      },
      {
        type: "p",
        text: "Alanto is designed primarily for established professionals who already possess the knowledge but have not yet translated that knowledge into a scalable digital asset.",
      },
      { type: "p", text: "It makes the most sense if:" },
      {
        type: "ul",
        items: [
          "You already have transaction experience.",
          "Your reputation matters to winning business.",
          "You want more seller conversations.",
          "You receive referrals but your online presence does not fully support them.",
          "You do not have time to become a full-time content creator.",
          "You want your personal authority to exist beyond individual meetings.",
          "You believe your expertise is one of your biggest competitive advantages.",
        ],
      },
      {
        type: "p",
        text: "If that describes you, your problem may not be that you need more expertise.",
      },
      {
        type: "p",
        text: "You may simply need your existing expertise to work harder.",
      },

      {
        type: "h2",
        text: "Your Expertise Should Not Disappear When You Leave the Room",
      },
      {
        type: "p",
        text: "You spent years building judgment that cannot be downloaded from a course.",
      },
      { type: "p", text: "You learned it from deals." },
      { type: "p", text: "Clients." },
      { type: "p", text: "Mistakes." },
      { type: "p", text: "Negotiations." },
      { type: "p", text: "Due diligence." },
      { type: "p", text: "Broken transactions." },
      { type: "p", text: "Successful exits." },
      { type: "p", text: "Difficult conversations." },
      {
        type: "p",
        text: "That experience should not only exist when you are physically speaking to someone.",
      },
      {
        type: "p",
        text: "Alanto AI builds Digital Twin infrastructure for established business brokers and business owners who want to turn real expertise into an always-active authority system.",
      },
      { type: "p", text: "The objective is simple." },
      {
        type: "p",
        text: "When the right business owner finally decides:",
      },
      { type: "quote", text: "I think it may be time to sell." },
      {
        type: "p",
        text: "you should not be introducing yourself from zero.",
      },
      { type: "p", text: "They should already know who you are." },
    ],
  },
];

/** Extra empty slots so the shelf feels like a Netflix row ready for more. */
export const BLOG_COMING_SOON = 4;

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
