export const MAX_LINES_PER_CARD = 4;
export const MAX_WORDS_PER_LINE = 8;
export const CARDS_PER_STRUGGLE = 2;

export type StruggleId = "time" | "task" | "sensory" | "emotion" | "rejection";

export type Struggle = {
  id: StruggleId;
  name: string;
  /** Everyday explanation, shown in brackets on the button. */
  plain: string;
  cards: { id: string; lines: string[] }[];
};

export const STRUGGLES: Struggle[] = [
  {
    id: "time",
    name: "Time Blindness",
    plain: "always late, losing track of time",
    cards: [
      {
        id: "time-1",
        lines: [
          "Set one 10-minute visual timer.",
          "Put on shoes to signal focus mode.",
          "Touch only the first tiny step.",
          "Stop immediately when the chime rings.",
        ],
      },
      {
        id: "time-2",
        lines: [
          "Set an alarm for leaving, not arriving.",
          "Add 15 minutes to every time guess.",
          "Keep one clock visible in every room.",
          "Pack your bag the night before.",
        ],
      },
    ],
  },
  {
    id: "task",
    name: "Task Paralysis",
    plain: "stuck, can't start anything",
    cards: [
      {
        id: "task-1",
        lines: [
          "Pick a task taking under 2 minutes.",
          "Count down out loud: 5-4-3-2-1.",
          "Move just one hand toward it.",
          "Give yourself permission to stop early.",
        ],
      },
      {
        id: "task-2",
        lines: [
          "Write the task on one sticky note.",
          "Shrink it until it feels almost silly.",
          "Ask someone to sit nearby while working.",
          "Play one song and start before it ends.",
        ],
      },
    ],
  },
  {
    id: "sensory",
    name: "Sensory Overload",
    plain: "everything feels too loud or bright",
    cards: [
      {
        id: "sensory-1",
        lines: [
          "Dim your screen or close your eyes.",
          "Drop your shoulders away from ears.",
          "Put on brown noise or earplugs.",
          "Stay in a quiet corner for 5 minutes.",
        ],
      },
      {
        id: "sensory-2",
        lines: [
          "Press both palms together for ten seconds.",
          "Wrap up in a heavy blanket or hoodie.",
          "Sip cold water slowly through a straw.",
          "Tell one person: I need quiet now.",
        ],
      },
    ],
  },
  {
    id: "emotion",
    name: "Emotional Flood",
    plain: "sudden panic, anger, or overwhelm",
    cards: [
      {
        id: "emotion-1",
        lines: [
          "Splash cold water on your face.",
          "Exhale twice as long as you inhale.",
          "Name 3 solid objects you can see.",
          "Delay any big decisions until tomorrow.",
        ],
      },
      {
        id: "emotion-2",
        lines: [
          "Put one hand flat on your chest.",
          "Say out loud: this feeling will pass.",
          "Walk to another room or step outside.",
          "Text one safe person the word flooded.",
        ],
      },
    ],
  },
  {
    id: "rejection",
    name: "Rejection Spiral / Emotional Flood",
    plain: "a sting that keeps replaying in your head",
    cards: [
      {
        id: "rejection-1",
        lines: [
          "Your brain is reading a sting as total danger\u2014this feeling is loud, not permanent.",
          "Drop your shoulders, unclench your jaw, and exhale slowly for 6 seconds.",
          "Don't reply, apologize, or replay the moment for the next 10 minutes.",
          "Drink cold water or trace a line in the Sandbox until the wave passes.",
        ],
      },
    ],
  },
];

export const GROUNDING_STEPS = [
  "Step one. Look around slowly. Name five things you can see.",
  "Step two. Notice four things you can touch, and three things you can hear.",
  "Step three. Find two things you can smell, and one thing you can taste.",
  "Step four. Take one slow breath. You are here, and this will pass.",
];

/** The same four steps as shown on screen. */
export const GROUNDING_LINES = [
  "Name 5 things you can see.",
  "Touch 4 things. Hear 3 things.",
  "Smell 2 things. Taste 1 thing.",
  "Take one slow breath. You are here.",
];
