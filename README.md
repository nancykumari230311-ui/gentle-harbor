# Gentle Harbor

Build a hyper-minimalist, mobile-first neurodivergent crisis and focus web app with zero clutter, zero pop-ups, and generous spacing.



1. Top Sensory Control Bar (Sticky at top):

- Color Theme Toggle (3 options): "Soft Sage" (muted sage green & warm cream), "Warm Paper" (low-glare sepia), and "Astigmatism Dark" (deep charcoal #18181B with soft off-white text #E4E4E7—strictly avoid harsh pure black #000000 or pure white #FFFFFF to prevent halation). Default should be charcoal background with warm cream text 

- Font Toggle (3 options): "Clean Sans", set this as default then"Dyslexia Friendly" (wide letter-spacing and clear character shapes),  open dyslexic and "Soft Rounded".



2.  " I am Overwhelmed" Panic Button on the top near those controls , don't make the colour pure harsh red but calm colour 

- Short headline: "Zero clutter. Instant calm."

- Large, high-visibility, calming full-width button: "I'm Overwhelmed — Open Calm Mode" that switches immediately to the Overwhelmed Relief View.



3. Overwhelmed Relief View (All tools on one clean screen, no scrolling needed): 

Options are below and default colour should be deap teal or muted terracotta but asscesbilty bar always stays on top so they can choose the colour option again if they want to 

- Guided Breathing Circle: Smooth expanding/contracting 4-4-4 box breathing animation with Start/Pause.

- Interactive Touch Sandbox: Full-width soothing canvas where dragging a finger creates slow, fading pastel ripples (automatically hides if "Hide Visuals" is toggled on).

- Instant Web Audio Soundboard: Real synthesized audio generated via browser Web Audio API (no external MP3s needed) with toggle buttons for "Rain", "Brown Noise", and "Soft Wind" plus a volume slider. Doesn't have Autoplay asks for permission to play the sound gives some options to choose from.

Visual stim - floating jellyfish with calm ocean sound 

Should be a big not the big exit button that opens back to home page

- "Speak Grounding Steps" Button: Uses browser SpeechSynthesis API to calmly read a 4-step 5-4-3-2-1 grounding exercise aloud.

- Country Helpline Selector: Dropdown for India, USA, UK, Canada, and Australia showing real free crisis/mental health numbers with one-tap "Call Now" links.

On home page on the side there should be named as action cards where - 

Below the "I'm Overwhelmed" button on the main view, add a clean "What Do You Need Right Now?" This is the action cards section built around a transdiagnostic UX pattern (sorted by immediate struggle, not diagnosis):



1. Plain-English Struggle Filter Buttons (Include the everyday explanation in brackets right on the button/header):

- "Time Blindness (always late, losing track of time)"

- "Task Paralysis (stuck, can't start anything)"

- "Sensory Overload (everything feels too loud or bright)"

- "Emotional Flood (sudden panic, anger, or overwhelm)"



2. Micro-Solution Cards (4 Lines Maximum):

- Each selected struggle displays 2 practical, zero-fluff action cards.

- Strictly enforce a maximum of 4 short lines per card (6 to 8 words per line max) so there is zero reading fatigue.

- Populate every card with real, actionable neurodivergent strategies:

  * Time Blindness card:

    "1. Set one 10-minute visual timer.

     2. Put on shoes to signal focus mode.

     3. Touch only the first tiny step.

     4. Stop immediately when the chime rings."

  * Task Paralysis card:

    "1. Pick a task taking under 2 minutes.

     2. Count down out loud: 5-4-3-2-1.

     3. Move just one hand toward it.

     4. Give yourself permission to stop early."

  * Sensory Overload card:

    "1. Dim your screen or close your eyes.

     2. Drop your shoulders away from ears.

     3. Put on brown noise or earplugs.

     4. Stay in a quiet corner for 5 minutes."

  * Emotional Flood card:

    "1. Splash cold water on your face.

     2. Exhale twice as long as you inhale.

     3. Name 3 solid objects you can see.

     4. Delay any big decisions until tomorrow."

- Add a prominent "Listen" speaker button on every card using browser SpeechSynthesis API so the user can hear the 4 lines read aloud without reading. But it should not be Autoplay asks first 

-

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c173b8c1-4f4d-4649-8eac-b674f9235092).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
