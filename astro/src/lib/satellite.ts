export type SatelliteContent = {
  error?: string;
  localization: {
    hero: {
      campfire: string;
      subtitle: string;
      hostedAt: string;
      emailPlaceholder: string;
      ctaPrimary: string;
      ctaSecondary: string;
      ctaSecondaryPrefix: string;
      ctaSecondarySuffix: string;
      videoLabel?: string;
      mapLabel: string;
    };
    nav: {
      [key: string]: string;
    };
    steps: {
      step1: string;
      step2: string;
      step3: string;
      step4: string;
      guideButton: string;
    };
    letter: {
      greeting: string;
      paragraph1: string;
      paragraph2: string;
      paragraph3: string;
      paragraph4: string;
      closing: string;
      signature: string;
    };
    schedule: {
      title: string;
    };
    sponsors: {
      title: string;
    };
    signatures: {
      title: string;
    };
    footer: {
      tagline: string;
      copyright: string;
      description: string;
      closing: string;
      links: {
        text: string;
        href: string;
      }[];
    };
  };
  event: {
    city: string;
    date: string;
    venue: {
      name: string;
      link: string;
    };
    schedule: {
      days: {
        date: string;
        items: {
          time: string;
          activity: string;
        }[];
      }[];
    };
    sponsors: {
      cards: {
        sponsor: string;
        logo: string;
        link: string;
      }[];
    };
    signatures?:
      | false
      | {
          img: string;
        };
    faq: {
      title: string;
      participant: {
        title: string;
        questions: {
          question: string;
          answer: string;
        }[];
        buttonText: string;
      };
      organizer?: {
        title: string;
        questions: {
          question: string;
          answer: string;
        }[];
        buttonText: string;
      };
    };
  };
};

const PHOENIX_DATA: {
  slug: string;
  recordId: string;
  data: SatelliteContent;
  active: boolean;
} = {
  slug: "phoenix",
  recordId: "recSrakXd1napVKai",
  active: true,
  data: {
    localization: {
      hero: {
        campfire: "CAMPFIRE",
        subtitle: "Game jam for high schoolers in 200+ cities",
        hostedAt: "Hosted @ ",
        emailPlaceholder: "you@hackclub.com",
        ctaPrimary: "SIGN UP!",
        ctaSecondary: "flagship event",
        ctaSecondaryPrefix: "Looking for our ",
        ctaSecondarySuffix: "?",
        videoLabel: "watch the video",
        mapLabel: "find another event near you",
      },
      nav: {
        faq: "FAQ",
        steps: "Steps",
        schedule: "Schedule",
        "games-made": "Games Made",
      },
      schedule: {
        title: "SCHEDULE",
      },
      sponsors: {
        title: "Our sponsors",
      },
      signatures: {
        title: "Signatures",
      },
      steps: {
        step1: "Sign up for a **Campfire** near you",
        step2:
          "Grab **friends** (or make new friends!) and __form a__ **team of 2-3**",
        step3: "Learn from **workshops**, enjoy __free food and merch!__",
        step4: "**Build** your game & **publish** it on itch.io!",
        guideButton: "READ MORE",
      },
      letter: {
        greeting: "Dear Hackers, Musicians, and Artists,",
        paragraph1:
          "Welcome to Hack Club's newest adventure. This winter we invite you to join us for Campfire, the world's biggest Game Jam happening simultaneously in 200 cities.",
        paragraph2: "Hack Club wants you to make a game this winter.",
        paragraph3:
          "Don't consider yourself a game dev? No problem - we have tons of online and in-person workshops for you to make your first game!",
        paragraph4:
          "This winter, we invite you to learn something new, make something you're really proud of, meet new friends, and go on an incredible adventure together.",
        closing: "With love,",
        signature: "The Campfire Team",
      },
      footer: {
        tagline: "made with love by Hack Club & Open Sauce",
        copyright: "© 2026 Hack Club. 501(c)(3) nonprofit (EIN: 81-2908499)",
        description:
          "Hack Club is a 501(c)(3) nonprofit and network of 60k+ technical high schoolers. We believe you learn best by building so we're creating community and providing grants so you can make awesome projects. In the past few years, we've partnered with GitHub to run ",
        closing:
          "At Hack Club, students aren't just learning, they're shipping.",
        links: [
          { text: "Hack Club", href: "https://hackclub.com/" },
          { text: "Slack", href: "https://hackclub.com/slack" },
          { text: "Clubs", href: "https://hackclub.com/clubs" },
          { text: "Code of Conduct", href: "https://hackclub.com/conduct/" },
        ],
      },
    },
    event: {
      city: "Phoenix",
      date: "Feb 28 - Mar 1, 2026",
      venue: {
        name: "HeatSync Labs",
        link: "https://maps.app.goo.gl/1FgEXfLLJR39SsHg6",
      },
      schedule: {
        days: [
          {
            date: "Feb 28th",
            items: [
              { time: "1 PM", activity: "Doors open" },
              { time: "1 PM - 1:45 PM", activity: "Icebreakers" },
              { time: "2 PM - 2:45 PM", activity: "Opening Ceremony" },
              { time: "3:15 PM - 4:15 PM", activity: "Godot Workshop" },
              { time: "4:15 PM - 6:30 PM", activity: "Coding!" },
              { time: "7 PM - 8 PM", activity: "Dinner and Project help" },
              { time: "8:30 PM - 9:30 PM", activity: "Just Dance" },
              { time: "9:30 PM - 6 AM", activity: "Coding & Sleep" },
            ],
          },
          {
            date: "Mar 1st",
            items: [
              { time: "6:30 AM - 7:30 AM", activity: "Breakfast" },
              { time: "8 AM - 10:30 AM", activity: "Finish game" },
              { time: "11:00 AM - 12:30 PM", activity: "Voting" },
              {
                time: "12:30 PM - 1 PM",
                activity: "Closing Ceremony & Prizes",
              },
            ],
          },
        ],
      },
      sponsors: {
        cards: [
          {
            sponsor: "Hack Club",
            logo: "https://assets.hackclub.com/flag-standalone-wtransparent.svg",
            link: "https://hackclub.com",
          },
        ],
      },
      signatures: false,
      faq: {
        title: "FAQ",
        participant: {
          title: "Participant",
          questions: [
            {
              question: "What is a game jam?",
              answer:
                "A game jam is an event where you build a game from scratch in a short time period! It's all about creativity, teamwork, and having fun while learning new skills.",
            },
            {
              question: "Am I eligible?",
              answer:
                "If you're a high schooler (or younger), you're eligible! No prior experience required - just bring your enthusiasm and willingness to learn.",
            },
            {
              question: "But I've never hacked before!",
              answer:
                "Perfect! Game jams are designed for beginners. You'll have workshops, mentors, and teammates to help you every step of the way.",
            },
            {
              question: "All this, for free?",
              answer:
                "Yes! Everything is completely free - venue, food, swag, workshops, and prizes. Hack Club covers all costs so you can focus on creating.",
            },
            {
              question: "What do I need to bring?",
              answer:
                "Just bring yourself, a laptop, charger, and any personal items you need. We'll provide food, drinks, and everything else!",
            },
          ],
          buttonText: "Check out the parent guide",
        },
        organizer: {
          title: "Organizer",
          questions: [
            {
              question: "Can I organize a Campfire in my city?",
              answer:
                "Absolutely! We're always looking for passionate organizers. If you're ready to bring the magic of game development to your community, we'd love to help.",
            },
            {
              question: "What are the steps to organizing?",
              answer:
                "First, apply through our organizer form. Then we'll guide you through venue booking, team building, workshop planning, and day-of coordination.",
            },
            {
              question: "Do we get funding?",
              answer:
                "Yes! Hack Club provides funding for venue, food, swag, and other event costs. We want to remove financial barriers for amazing events.",
            },
            {
              question: "Do we get volunteer hours?",
              answer:
                "Many schools accept organizing hours as community service. Check with your school's requirements - we can provide documentation.",
            },
            {
              question: "Can I join an organizing team?",
              answer:
                "Of course! Many cities have organizing teams. Reach out to organizers in your area or apply to join an existing team.",
            },
          ],
          buttonText: "Apply to be an organizer",
        },
      },
    },
  },
};

const HARDCODED_SATELLITES: Record<string, typeof PHOENIX_DATA> = {
  phoenix: PHOENIX_DATA,
};

export async function getSatelliteSlugs(): Promise<string[]> {
  return Object.keys(HARDCODED_SATELLITES);
}

export async function getSatelliteData(slug: string) {
  return HARDCODED_SATELLITES[slug] || null;
}
