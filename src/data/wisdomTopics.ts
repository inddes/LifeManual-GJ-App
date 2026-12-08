import { gitaVerses, type GitaVerse } from './gitaVerses';

export interface ScriptureTeaching {
  verseRef: { chapter: number; verse: number };
  whyItMatters: string;
  applyItToday: string;
}

export interface ReflectionQuestion {
  id: string;
  question: string;
}

export interface PracticeStep {
  number: number;
  text: string;
}

export interface RelatedContentLink {
  label: string;
  description: string;
  link: string;
}

export interface WisdomTopic {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  introduction: string;
  durationLabel: string;
  understanding: {
    heading: string;
    paragraphs: string[];
    transition: string;
  };
  scriptureTeachings: ScriptureTeaching[];
  reflections: ReflectionQuestion[];
  practice: {
    heading: string;
    intro: string;
    steps: PracticeStep[];
    intention: string;
    durationSeconds: number;
  };
  relatedContent: RelatedContentLink[];
}

export const wisdomTopics: Record<string, WisdomTopic> = {
  anxiety: {
    slug: 'anxiety',
    title: 'Anxiety',
    eyebrow: 'Wisdom for Anxiety',
    headline: 'When the future feels heavier than the present',
    introduction:
      'This journey explores Bhagavad Gita teachings related to action and its results, the nature of the restless mind, finding steadiness amid life\u2019s changes, and trusting a perspective larger than our own worries. It is not a treatment for anxiety. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why does uncertainty disturb the mind?',
      paragraphs: [
        'Anxiety often begins with a question we cannot answer: what will happen? The mind races ahead, trying to predict, control, and prepare for outcomes that have not arrived. The more we try to grasp the future, the more it slips through our fingers, and the tighter we hold on.',
        'We confuse our responsibility \u2014 to act wisely, to prepare, to show up \u2014 with an impossible responsibility to guarantee results. When we carry the weight of outcomes we cannot control, the present moment becomes a place we cannot rest in.',
      ],
      transition:
        'The Gita begins by changing where we place our attention: from controlling every outcome to understanding how we act.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'This is the heart of the Gita\u2019s guidance on anxiety. It draws a clear line between what is yours \u2014 the action \u2014 and what is not \u2014 the result. Anxiety thrives when we blur that line, trying to control what was never ours to hold.',
        applyItToday:
          'Pick one situation where you feel anxious about the outcome. Identify the action that is genuinely yours to take. Do it with care, and then consciously set down the weight of the result.',
      },
      {
        verseRef: { chapter: 2, verse: 14 },
        whyItMatters:
          'When anxiety tells you that this feeling will last forever, this verse reminds you that experiences come and go like seasons. Distress is not a permanent condition; it is a passing weather pattern in the mind.',
        applyItToday:
          'The next time anxious sensations arise, notice them as temporary. Say quietly: \u201CThis has come, and it will go.\u201D Let the season pass without fighting it.',
      },
      {
        verseRef: { chapter: 6, verse: 35 },
        whyItMatters:
          'The Gita does not pretend the mind is easy to steady. It calls the mind restless and difficult to restrain \u2014 and then offers a path: practice and detachment. You are not failing because your mind wanders; you are beginning the work every seeker must do.',
        applyItToday:
          'Set aside two minutes to sit quietly. When the mind pulls toward worry, gently bring it back. Do not judge the wandering \u2014 simply return. Each return is the practice.',
      },
      {
        verseRef: { chapter: 9, verse: 22 },
        whyItMatters:
          'Anxiety often comes from feeling that you alone must hold everything together. This verse offers a different ground: when the heart turns toward the Divine with sincerity, you are not carrying the weight alone. What you lack is provided; what you have is preserved.',
        applyItToday:
          'When the burden feels too heavy, try offering it upward. Silently say: \u201CI do what I can; I trust the rest to what is greater than me.\u201D Let that trust be a small experiment, not a demand.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What outcome are you trying hardest to control right now?',
      },
      {
        id: 'r2',
        question: 'What part of this situation is actually within your responsibility?',
      },
      {
        id: 'r3',
        question: 'What might acting sincerely without demanding a particular result look like?',
      },
    ],
    practice: {
      heading: 'A moment to return to the present',
      intro: 'A simple two-minute guided reflection. There is nothing to achieve here \u2014 only a gentle return.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still.' },
        { number: 2, text: 'Notice what outcome your mind is trying to control.' },
        { number: 3, text: 'Bring attention back to the action that is yours to perform now.' },
        { number: 4, text: 'Release, for this moment, the demand to control the result.' },
        { number: 5, text: 'Finish with one quiet intention: \u201CLet me act with sincerity and steadiness.\u201D' },
      ],
      intention: 'Let me act with sincerity and steadiness.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to steady the mind through practice.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  overthinking: {
    slug: 'overthinking',
    title: 'Overthinking',
    eyebrow: 'Wisdom for Overthinking',
    headline: 'When the mind will not stop turning',
    introduction:
      'This journey explores Bhagavad Gita teachings on the restless mind, the pull of attachment, the weight of imagined outcomes, and the practice of returning attention to what is real and within your hands. It is not a treatment for overthinking or any mental health condition. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why does the mind keep replaying what already happened, or rehearsing what has not?',
      paragraphs: [
        'Overthinking often takes the form of looping. A conversation already ended, yet the mind restages it, searching for the line that should have been said differently. A decision sits open, and the mind circles it, listing every possible outcome until choosing feels more dangerous than waiting.',
        'Behind the looping is a quiet demand for certainty. The mind believes that if it thinks long enough, it can guarantee a safe result. But most of what it rehearses never arrives, and the energy spent preparing for phantom futures leaves little for the only moment that is actually here.',
        'Replaying the past and rehearsing the future share one root: attachment to an outcome the mind cannot control. The more tightly we hold to how things must turn out, the more the mind spins, trying to secure what was never ours to guarantee.',
      ],
      transition:
        'The Gita does not ask the mind to simply stop. It asks us to understand what the mind is reaching for, and to redirect that reach toward what is actually ours to do.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 6, verse: 35 },
        whyItMatters:
          'The Gita names the mind directly: restless, moving, hard to hold. It does not pretend the mind will quiet on its own. But it offers a path, two-fold and patient, practice and detachment. The looping mind is not a sign that something is wrong with you; it is the very condition the Gita addresses.',
        applyItToday:
          'When you notice the loop, do not try to force it silent. Instead, return your attention to one simple, concrete thing in this moment, the breath, the task in front of you, the sensation of your feet on the floor. The point is not to stop the thought; it is to practice coming back.',
      },
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'Much of overthinking is the mind trying to control results it was never given. This verse draws the line clearly: the action is yours, the outcome is not. When the mind rehearses every possible result, it is carrying a weight the Gita says was never placed on you.',
        applyItToday:
          'Pick one decision the mind has been circling. Separate it into two columns: what is yours to do, and what is not yours to control. Commit to the first column. Let the second one sit, unresolved, for now.',
      },
      {
        verseRef: { chapter: 2, verse: 14 },
        whyItMatters:
          'The mind often treats a passing worry as a permanent fact. This verse reminds us that experiences, including the thoughts and sensations that trouble us now, come and go like seasons. The distress of overthinking is not a fixed condition; it is weather in the mind.',
        applyItToday:
          'The next time the loop tightens, notice it as something that has come, not something that will stay. Say quietly: this has arrived, and it will pass. Let the season move without needing to resolve every thought it carries.',
      },
      {
        verseRef: { chapter: 9, verse: 27 },
        whyItMatters:
          'Overthinking feeds on undirected attention. This verse offers a redirection: whatever you do, do it as an offering. When the mind has a place to go, a purpose larger than its own worry, it has less room to circle itself.',
        applyItToday:
          'Choose one ordinary task, making tea, writing a line, walking to the door. Before you begin, silently offer it. Do it with full attention, as if it mattered, because in this moment it is the only thing being asked of you.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What conversation or decision is your mind replaying most often right now?',
      },
      {
        id: 'r2',
        question: 'What outcome are you trying to guarantee by thinking it through one more time?',
      },
      {
        id: 'r3',
        question: 'What part of this is genuinely within your control, and what part is not?',
      },
      {
        id: 'r4',
        question: 'Can you notice the looping without judging yourself for it, simply as the mind doing what minds do?',
      },
    ],
    practice: {
      heading: 'A moment to find the one next step',
      intro:
        'A short practice to pause the loop, sort what is yours from what is not, and choose one constructive action. There is nothing to solve here, only a gentle returning.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still. Let the breath settle.' },
        { number: 2, text: 'Notice what the mind is looping on, without trying to stop it.' },
        { number: 3, text: 'Ask: what is genuinely within my control right now?' },
        { number: 4, text: 'Ask: what am I rehearsing that is not mine to determine?' },
        { number: 5, text: 'Choose one small, concrete next step that is yours to take.' },
        { number: 6, text: 'Finish with one quiet intention: Let me do what is mine, and set down the rest.' },
      ],
      intention: 'Let me do what is mine, and set down the rest.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to practice steadying the restless mind.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  anger: {
    slug: 'anger',
    title: 'Anger',
    eyebrow: 'Wisdom for Anger',
    headline: 'When the mind catches fire',
    introduction:
      'This journey explores Bhagavad Gita teachings on the restless mind, the pull of attachment to outcomes, the practice of steadiness, and responding thoughtfully rather than reacting. It is not a treatment for anger or any mental health condition. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why does the mind flare, and what does it cost?',
      paragraphs: [
        'Anger rarely arrives alone. It often rises when something we expected, wanted, or believed we deserved is blocked, threatened, or disrespected. The heat feels like energy, like clarity, like the truth of the moment, and so it is hard to question even as it begins to steer us.',
        'In its grip, speech sharpens. A sentence spoken in anger can travel further and last longer than the feeling that produced it. Decisions made in the heat often serve the emotion rather than the situation, and relationships bear the cost long after the fire has cooled.',
        'The difficulty is not that anger exists. It is that when it speaks for us, we act before we have understood what we are actually responding to, and what we actually want.',
      ],
      transition:
        'The Gita does not ask us to never feel. It asks us to understand what the mind is reaching for when it flares, and to find a steadier place from which to act.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 14 },
        whyItMatters:
          'Anger often treats a passing disturbance as a permanent injury. This verse reminds us that the contacts of the senses bring fleeting perceptions of happiness and distress, coming and going like the seasons. What feels intolerable now is not a fixed condition; it is weather in the mind.',
        applyItToday:
          'The next time the heat rises, notice it as something that has come, not something that will stay. Say quietly: this has arrived, and it will pass. Let the season move without demanding that you answer it right now.',
      },
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'Much of anger is attachment to an outcome we expected. This verse draws the line clearly: the action is yours, the result is not. When anger fixates on how things should have gone, it carries a weight the Gita says was never placed on us.',
        applyItToday:
          'Take one situation where anger is burning. Separate it into two columns: what is yours to do now, and what is not yours to control. Let the second column sit, unresolved, while you turn to the first.',
      },
      {
        verseRef: { chapter: 6, verse: 35 },
        whyItMatters:
          'The Gita names the mind directly: restless, moving, hard to hold. Anger is one of its strongest movements. But the verse offers a path, patient and two-fold, practice and detachment. The flaring mind is not a sign of failure; it is the very condition the Gita addresses.',
        applyItToday:
          'When you notice the heat, do not try to force it silent. Instead, bring attention to one simple, concrete thing in this moment, the breath, the ground beneath you, the sound nearby. The point is not to stop the feeling; it is to practice returning.',
      },
      {
        verseRef: { chapter: 9, verse: 27 },
        whyItMatters:
          'Anger feeds on undirected heat. This verse offers a redirection: whatever you do, do it as an offering. When the mind has a place to go, a purpose larger than its own grievance, it has less room to circle the wound.',
        applyItToday:
          'Choose one ordinary task, writing a line, washing a dish, walking to the door. Before you begin, silently offer it. Do it with full attention, as if it mattered, because in this moment it is the only thing being asked of you.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What situation is your mind circling with heat right now?',
      },
      {
        id: 'r2',
        question: 'What outcome did you expect, that did not arrive?',
      },
      {
        id: 'r3',
        question: 'What might the anger be protecting or defending?',
      },
      {
        id: 'r4',
        question: 'Can you notice the heat rising without judging yourself for it, simply as the mind doing what minds do?',
      },
    ],
    practice: {
      heading: 'A moment to pause before responding',
      intro:
        'A short practice to create space between the heat and your response. This will not fit every situation, and it is not a demand to handle anger alone when help is needed. It is one small way to practice steadiness.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still. Let the breath settle.' },
        { number: 2, text: 'Notice the heat in the body and mind, without trying to push it away.' },
        { number: 3, text: 'Take three slow breaths, letting each exhale be longer than the inhale.' },
        { number: 4, text: 'Ask: what is genuinely within my control right now?' },
        { number: 5, text: 'Choose one constructive next action, however small, that is yours to take.' },
        { number: 6, text: 'Finish with one quiet intention: Let me act with steadiness, not heat.' },
      ],
      intention: 'Let me act with steadiness, not heat.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to practice steadying the restless mind.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  failure: {
    slug: 'failure',
    title: 'Failure',
    eyebrow: 'Wisdom for Failure',
    headline: 'When effort does not lead to the result you hoped for',
    introduction:
      'This journey explores Bhagavad Gita teachings on duty and effort, attachment to results, equanimity in success and failure, perseverance, and the eternal nature of the self. It is not a substitute for professional support in times of crisis. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'What does failure actually take from us, and what does it not?',
      paragraphs: [
        'Failure rarely arrives alone. A career that stalls, a business that does not survive, an exam that goes the wrong way, a relationship that ends, a goal pursued for years that slips out of reach. Alongside each of these comes a quieter weight: the disappointment of effort that produced nothing visible, the question of what it all meant if the result never came.',
        'Comparison deepens the wound. Seeing others succeed where we have struggled can make a setback feel like a verdict rather than an event. The mind quietly constructs a story: they are further along, they are more capable, life is passing me by. The more we measure our progress against someone else\u2019s, the harder it becomes to see our own path clearly.',
        'Perhaps the heaviest part is what failure seems to say about us. When an outcome goes badly, it is easy to conclude that we are the outcome \u2014 that the unsuccessful project, the rejected application, the unfinished pursuit is a measure of who we are. Self-worth gets quietly tied to achievement, and every new attempt carries the terror of confirming the story.',
        'That fear has a cost of its own. The fear of failing again can make trying again feel dangerous, so we shrink our ambitions, postpone decisions, or stop attempting altogether, mistaking the avoidance of disappointment for safety.',
        'But here is what the Gita asks us to see: an outcome, however painful, is an event in time. It is not the self. Your worth was not created by your achievements, and it is not removed by their absence. What remains yours, in success or failure, is the effort you make, the sincerity with which you act, and the steadiness with which you continue.',
      ],
      transition:
        'The Gita does not deny the pain of an unsuccessful outcome. It redirects our attention from what happened to how we act \u2014 and to what in us remains untouched by either.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'This is the Gita\u2019s central teaching on effort and outcome. Krishna tells Arjuna that he has a right to his action, but not to the fruits of action. Failure often feels unbearable because we treat the result as the point of everything we did. This verse separates the two: the effort was genuinely yours; the outcome was shaped by countless factors beyond your control. Detachment from results is not the abandonment of ambition, responsibility, or planning. It is the recognition that the result was never the whole measure of the work.',
        applyItToday:
          'Take one setback you are carrying. Write down two columns: the effort you genuinely made, and the factors beyond your control that shaped the result. Look at the first column and ask: is this effort wasted, or is it part of who I am becoming?',
      },
      {
        verseRef: { chapter: 2, verse: 48 },
        whyItMatters:
          'Krishna names equanimity itself as yoga: remaining balanced in success and failure while acting with full dedication. This is not indifference. It is the capacity to act wholeheartedly and then receive whatever comes without being shattered by it. The mind that is equal in both is not smaller; it is freer to act again.',
        applyItToday:
          'Recall one moment of recent success and one of failure. Notice how differently your sense of worth shifts between them. Then consider: what would it feel like to act with the same care in the next attempt, regardless of which of the two arrives?',
      },
      {
        verseRef: { chapter: 6, verse: 40 },
        whyItMatters:
          'Krishna reassures Arjuna directly: one who does good is never overcome by misfortune, neither here nor hereafter. Sincere spiritual endeavor is never wasted, even when its visible results have not yet appeared. This verse speaks directly to the person whose honest effort has not yet borne fruit \u2014 the endeavor itself has spiritual value, independent of the outcome.',
        applyItToday:
          'If your sincere effort has not produced the result you hoped for, let this verse settle quietly in the mind. The attempt was not meaningless. Nothing offered with sincerity is lost. You may not see its fruit today, but the endeavor itself has already changed you.',
      },
      {
        verseRef: { chapter: 18, verse: 26 },
        whyItMatters:
          'Krishna describes action in the mode of goodness: performed with determination and enthusiasm, free from attachment and ego, and unperturbed by success or failure. Notice that this person still acts \u2014 with energy, with resolve, with full commitment. What has changed is not the effort but the relationship to the result. Setbacks do not define or defeat the one who acts in this spirit.',
        applyItToday:
          'Choose one responsibility you are continuing after a setback. Do it with full determination and enthusiasm, as well as you can \u2014 and consciously set down the demand that it must succeed this time in order to have been worth doing.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'Am I defining my worth by a particular outcome?',
      },
      {
        id: 'r2',
        question: 'What was within my control, and what was beyond it?',
      },
      {
        id: 'r3',
        question: 'What can I learn from this experience without constantly blaming myself?',
      },
      {
        id: 'r4',
        question: 'How can I continue my responsibilities with sincerity and determination?',
      },
      {
        id: 'r5',
        question: 'How might my perspective change if I offered my efforts to Krishna rather than seeking validation through results?',
      },
    ],
    practice: {
      heading: 'Focus on the effort, release the outcome',
      intro:
        'A short guided reflection to meet a setback with steadiness. There is nothing to fix here, and nothing to force. It is a simple practice, accessible even if you have never reflected this way before.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still. Identify a recent setback that is still with you.' },
        { number: 2, text: 'Acknowledge the disappointment honestly. Do not suppress it or rush past it.' },
        { number: 3, text: 'Separate what was genuinely your effort from the circumstances beyond your control.' },
        { number: 4, text: 'Identify one lesson from the experience, without blaming yourself for what happened.' },
        { number: 5, text: 'Choose one constructive action you can take today, however small.' },
        { number: 6, text: 'Reflect on offering that action and its results to Krishna. Finish with one quiet intention: Let me act with sincerity and release the rest.' },
      ],
      intention: 'Let me act with sincerity and release the rest.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to steady the mind through practice.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  relationships: {
    slug: 'relationships',
    title: 'Relationships',
    eyebrow: 'Wisdom for Relationships',
    headline: 'When connection becomes a place of struggle',
    introduction:
      'This journey explores Bhagavad Gita teachings on compassion, humility, selfless action, forgiveness, and equanimity in how we relate to others. It is not a substitute for professional counsel in difficult or unsafe situations. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why do the people closest to us become the hardest to reach?',
      paragraphs: [
        'Relationships, in every form, begin with the hope of connection. A romantic partner, a parent, a child, a close friend, even a colleague at work. We bring to each one a quiet set of expectations about how the other person should act, how they should respond, how they should make us feel. And when those expectations are not met, disappointment arrives, not because the other person has necessarily done something wrong, but because the picture we held has not matched what is in front of us.',
        'Disagreements are rarely about the surface issue. Beneath the argument about what was said or not said, done or not done, there is usually something deeper: the need to be right, the need to be understood first, the need to feel valued. The ego quietly turns a conversation into a contest, and the moment it does, understanding becomes impossible. Both people walk away more certain of their own position, and further from each other.',
        'Attachment adds another layer of difficulty. When we care deeply, it is natural to hold on tightly. But tightness can become possessiveness, the belief that love means control, that caring means the other person must behave as we wish. The tighter we hold, the more the relationship strains, and the more we confuse the fear of losing someone with love itself.',
        'And then there is forgiveness, perhaps the hardest of all. When someone has hurt us, the mind insists that holding the grievance protects us, that letting go means what happened was acceptable. But carrying resentment does not punish the other person; it keeps us bound to the wound, long after the moment has passed.',
        'None of this means we should tolerate harm or abandon healthy boundaries. The challenge is more subtle: to love without controlling, to care without possessiveness, to forgive without excusing what should not be excused, and to communicate with honesty that serves the other person, not merely ourselves.',
      ],
      transition:
        'The Gita does not offer simple formulas for relationships. It offers something deeper: a way of understanding our own heart, so that we can relate to others from steadiness rather than need.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 12, verse: 13 },
        whyItMatters:
          'Krishna describes the qualities of a devotee who is very dear to Him: free from envy, a kind friend to all, compassionate, free from possessiveness and false ego, equal in happiness and distress, and forgiving. These are not abstract virtues. They are the ground on which healthy relationships stand. Envy, possessiveness, and ego are exactly what corrode connection. Compassion and forgiveness are what restore it.',
        applyItToday:
          'Think of one relationship where envy or the need to be right has created distance. Ask yourself: can I approach this person as a friend, without needing to prove myself? Can I let go, for this moment, of the need to be the one who is correct?',
      },
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'In relationships, we often act with a hidden demand: I will do this for you, but you must respond in a particular way. This verse draws the line clearly. The action, the care, the effort, that is yours to offer. The other person\u2019s response is not. When we give without demanding a return, love becomes free rather than transactional.',
        applyItToday:
          'Identify one thing you have been giving in a relationship with a quiet expectation of return. Can you offer it today without that demand? Give it as yours to give, and let the other person\u2019s response remain their own.',
      },
      {
        verseRef: { chapter: 16, verse: 2 },
        whyItMatters:
          'Among the divine qualities Krishna lists are non-violence, truthfulness, freedom from anger, compassion for all beings, gentleness, and aversion to fault-finding. Each of these speaks directly to how we treat the people closest to us. Truthfulness without gentleness becomes cruelty. Compassion without boundaries becomes enabling. The verse holds both together.',
        applyItToday:
          'Reflect on how you speak to someone close to you. Are your words truthful and also gentle? Do you find yourself fault-finding more than appreciating? Choose one interaction today to practice honesty that serves the other person, not merely your own frustration.',
      },
      {
        verseRef: { chapter: 17, verse: 15 },
        whyItMatters:
          'Krishna defines the austerity of speech as words that are truthful, pleasing, beneficial, and do not cause distress. This is a high standard for communication: not silence, not flattery, but honesty tempered by care. It asks us to consider whether what we are about to say is true, whether it is kind, and whether it will help.',
        applyItToday:
          'Before your next difficult conversation, pause and ask three questions: Is it true? Is it kind? Is it helpful? If any answer is no, wait. When all three are yes, speak. This is not about suppressing honesty. It is about letting honesty serve the relationship rather than the moment\u2019s emotion.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'Am I trying to understand the other person, or simply prove that I am right?',
      },
      {
        id: 'r2',
        question: 'Which expectations are causing disappointment in my relationships?',
      },
      {
        id: 'r3',
        question: 'How can I communicate with greater kindness and honesty?',
      },
      {
        id: 'r4',
        question: 'What can I give without demanding something in return?',
      },
    ],
    practice: {
      heading: 'Respond with understanding',
      intro:
        'A short practice to pause after a disagreement, recognize your own emotions and expectations, consider the other person\u2019s perspective, and choose one kind, honest, and constructive response. This is not a demand to tolerate harm or remain in an unsafe situation. It is one small way to practice meeting difficulty with steadiness.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still. Let the breath settle.' },
        { number: 2, text: 'Bring to mind a recent disagreement. Notice the emotions it stirs, without judging them.' },
        { number: 3, text: 'Ask: what expectation of mine was not met in this moment?' },
        { number: 4, text: 'Consider the other person\u2019s perspective. What might they have been feeling or needing?' },
        { number: 5, text: 'Choose one response that is honest, kind, and constructive, something you can actually offer.' },
        { number: 6, text: 'Finish with one quiet intention: Let me meet this person with understanding, not ego.' },
      ],
      intention: 'Let me meet this person with understanding, not ego.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to steady the mind and heart.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  purpose: {
    slug: 'purpose',
    title: 'Purpose',
    eyebrow: 'Wisdom for Purpose',
    headline: 'When you wonder what your life is really for',
    introduction:
      'This journey explores Bhagavad Gita teachings on the eternal self, dharma, our relationship with Krishna, and the deeper purpose of human life. It is written for anyone who has ever asked, why am I here? No prior knowledge of the Gita is needed. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'What am I really searching for when I search for purpose?',
      paragraphs: [
        'Almost everyone, at some point, pauses and asks a question that is hard to put down: Why am I here? It can surface in a quiet moment after a busy day, or in the middle of a life that looks successful from the outside. It is not a sign that something has gone wrong. It may be the most honest question we ever ask.',
        'Part of the search comes from how we see ourselves. From childhood we learn to describe ourselves by what we do and what we have: a profession, a family name, a personality, a circle of friends, a list of achievements. These are real parts of life, but they shift with time. The body changes, careers change, roles change. When identity rests only on things that change, a quiet anxiety follows: if all of this is who I am, what happens when it changes?',
        'There is another puzzle the search reveals. Many people achieve what they set out to achieve and still feel unfulfilled. Earning, achieving and accumulating can be genuinely satisfying for a while, and there is nothing wrong with wanting a good life. But there seems to be a floor to that satisfaction, a place it cannot reach. A question remains beneath it: is this all there is?',
        'The Bhagavad Gita offers a way through these questions, not by dismissing everyday life but by giving it a deeper foundation. It distinguishes between temporary goals, which have their place, and a deeper spiritual purpose, which does not change with circumstances. In the Gita\u2019s teaching, dharma, a Sanskrit word meaning duty or right action in accordance with our spiritual nature, is not about finding the perfect career or following a passion. It is about living in a way that is aligned with what we truly are, and what we are, the Gita says, is more than the roles we play.',
        'And when the question feels heaviest, when you feel lost and cannot see a path, the Gita does not ask you to first find the answer and then live. It invites you to begin where you are: with your responsibilities, your relationships, your daily work, and to discover that these can become part of a spiritual life rather than an obstacle to one.',
      ],
      transition:
        'The Gita does not hand us a purpose the way a map hands us a destination. It changes how we see ourselves, and from that new vision, purpose begins to come into focus.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 20 },
        whyItMatters:
          'This is where the Gita\u2019s answer to the question, who am I, begins. Krishna teaches that the self, the atma or soul, is unborn and eternal: it was never created and can never be destroyed. You are not the body, the profession, the achievements, or the social identity, all of which change. You are the conscious being present through all of those changes. This is not a bleak idea but a liberating one: your worth does not rise and fall with your circumstances.',
        applyItToday:
          'Sit quietly for a moment and list the labels you use for yourself: a job title, a family role, a personality trait. Then ask: which of these has already changed in my lifetime? What has remained constant through all of those changes? Rest your attention on that constant presence.',
      },
      {
        verseRef: { chapter: 15, verse: 7 },
        whyItMatters:
          'Krishna reveals something remarkable about identity: every living being is an eternal fragment of Him. This is the Gaudiya Vaishnava understanding at its core, we belong to the Divine, and our restlessness in this world comes from forgetting that belonging. The feeling that something is missing, even when life is outwardly full, is the soul remembering that it is meant for a relationship greater than anything material.',
        applyItToday:
          'The next time success leaves you feeling unexpectedly empty, do not judge the feeling. Consider it a signal. You are made for something deeper than acquisition. Let that emptiness point you toward the question it is really asking, not what can I get next, but what am I for?',
      },
      {
        verseRef: { chapter: 9, verse: 27 },
        whyItMatters:
          'This verse is where spiritual purpose meets ordinary life. Krishna asks not that we abandon our work, family, or responsibilities, but that we offer whatever we do to Him. A career, a household, a meal cooked for someone, a task done with care, all of it can become an act of devotion. Everyday life does not compete with spiritual purpose; it becomes its vehicle.',
        applyItToday:
          'Choose one ordinary task you will do today anyway, answering an email, preparing food, tidying a room. Before you begin, silently offer it to Krishna. Do it with full attention, and notice how the task feels when it is done as an offering rather than a chore.',
      },
      {
        verseRef: { chapter: 18, verse: 66 },
        whyItMatters:
          'The final instruction of the Gita, and its essence. After teaching duty, action, and knowledge, Krishna asks for something simpler and more intimate: surrender, in Sanskrit sharana, taking shelter of Him in trust. This is not passivity or giving up on life. It is the placing of one\u2019s whole existence, with its questions and imperfections, into a relationship of loving reliance on the Divine. Bhakti, loving devotional service, is what the Gita finally points to as the deepest purpose of human life.',
        applyItToday:
          'Hold one worry about your future, one thing you cannot control. In a quiet moment, imagine placing it deliberately in Krishna\u2019s hands, the way one sets down a heavy bag. This is a small beginning of surrender, a practice of trust rather than a single dramatic act.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'Who am I when I look beyond my achievements, possessions and social roles?',
      },
      {
        id: 'r2',
        question: 'What am I currently pursuing, and why?',
      },
      {
        id: 'r3',
        question: 'Which experiences bring me a deeper sense of meaning?',
      },
      {
        id: 'r4',
        question: 'Am I living primarily for temporary satisfaction or something more lasting?',
      },
      {
        id: 'r5',
        question: 'How could I connect my everyday responsibilities with spiritual growth?',
      },
      {
        id: 'r6',
        question: 'What would change if I began seeing my life as an opportunity to serve Krishna?',
      },
    ],
    practice: {
      heading: 'Live with deeper purpose',
      intro:
        'A short practice to begin living with spiritual consciousness. This is not an exercise that will instantly reveal your entire purpose. It is a first, practical step, one small way to bring the sacred into an ordinary day.',
      steps: [
        { number: 1, text: 'Spend a quiet moment reflecting on what currently gives your life meaning.' },
        { number: 2, text: 'Identify one everyday responsibility or activity you will do today anyway.' },
        { number: 3, text: 'Consider how that activity could become an act of sincere service.' },
        { number: 4, text: 'Set a simple spiritual intention before beginning it.' },
        { number: 5, text: 'Perform the activity with care, attention and sincerity.' },
        { number: 6, text: 'Afterwards, reflect on offering the activity and its results to Krishna.' },
      ],
      intention: 'Let whatever I do today be an offering.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Why am I here? Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to steady the mind for inner reflection.',
        link: '/meditation',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  fear: {
    slug: 'fear',
    title: 'Fear',
    eyebrow: 'Wisdom for Fear',
    headline: 'When the ground beneath you feels uncertain',
    introduction:
      'This journey explores Bhagavad Gita teachings on acting despite uncertainty, the steadiness of the mind, and trusting what is within your hands. It is not a treatment for fear or any mental health condition. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'What is fear reaching for, and what does it cost?',
      paragraphs: [
        'Fear takes many shapes. It can surface as the fear of failing at something we care about, the fear of an uncertain future we cannot see, the fear of being rejected by those whose acceptance we want, the fear of change that threatens what is familiar, or the fear of losing something we hold dear. In each form, the underlying pull is the same: a wish to guarantee a safe outcome in a world that does not offer guarantees.',
        'When fear is loud, it reshapes decisions. It narrows what feels possible, steering us away from the very actions that might move us forward. We hesitate, postpone, or quietly abandon what matters, mistaking the avoidance of discomfort for safety.',
        'The difficulty is not that fear appears. It is that when it speaks for us, we confuse its warning with the truth of what we can and cannot do, and we act smaller than the situation calls for.',
      ],
      transition:
        'The Gita does not promise that fear will vanish. It asks us to understand what the mind is reaching for when it fears, and to find a steadier place from which to act.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'Much of fear is attachment to an outcome we cannot guarantee. This verse draws the line clearly: the action is yours, the result is not. When fear fixates on whether something will succeed, it carries a weight the Gita says was never placed on us.',
        applyItToday:
          'Take one situation where fear is holding you back. Separate it into two columns: what is yours to do, and what is not yours to control. Commit to the first column. Let the second sit, unresolved, for now.',
      },
      {
        verseRef: { chapter: 2, verse: 14 },
        whyItMatters:
          'Fear often treats an uncertain future as a certainty that has already arrived. This verse reminds us that the contacts of the senses bring fleeting perceptions of happiness and distress, coming and going like the seasons. What feels unbearable now is not a fixed condition; it is weather in the mind.',
        applyItToday:
          'When the fear tightens, notice it as something that has come, not something that will stay. Say quietly: this has arrived, and it will pass. Let the season move without needing to resolve every worry it carries.',
      },
      {
        verseRef: { chapter: 6, verse: 35 },
        whyItMatters:
          'The Gita names the mind directly: restless, moving, hard to hold. Fear is one of its strongest movements. But the verse offers a path, patient and two-fold, practice and detachment. The anxious mind is not a sign of failure; it is the very condition the Gita addresses.',
        applyItToday:
          'When you notice the fear rising, do not try to force it silent. Instead, bring attention to one simple, concrete thing in this moment, the breath, the ground beneath you, the sound nearby. The point is not to stop the feeling; it is to practice returning.',
      },
      {
        verseRef: { chapter: 9, verse: 22 },
        whyItMatters:
          'When the future feels heavy, the mind can feel entirely alone in carrying it. This verse offers a different posture: those who worship with single-minded devotion are cared for in full. It does not promise that hardship will not come; it offers trust that one is not facing it unheld.',
        applyItToday:
          'Take one fear about the future and hold it quietly, without demanding an answer. Say to yourself: I will do what is mine to do, and I will trust that I am not alone in what I cannot control. Let the intention settle before you move.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What is the fear that surfaces most often for you right now?',
      },
      {
        id: 'r2',
        question: 'Is it a fear of failure, uncertainty, rejection, change, or the future, or something else?',
      },
      {
        id: 'r3',
        question: 'In this fear, what is genuinely within your control, and what is not?',
      },
      {
        id: 'r4',
        question: 'How might your decisions change if fear did not speak for you?',
      },
    ],
    practice: {
      heading: 'A moment to act despite the fear',
      intro:
        'A short practice to identify one specific fear, sort what is yours from what is not, and take one mindful step. This will not fit every situation, and it is not a demand to face everything alone when help is needed. It is one small way to practice steadiness.',
      steps: [
        { number: 1, text: 'Sit comfortably and become still. Let the breath settle.' },
        { number: 2, text: 'Identify one specific fear that is present for you right now.' },
        { number: 3, text: 'Ask: what part of this is genuinely within my control?' },
        { number: 4, text: 'Ask: what part am I carrying that is not mine to determine?' },
        { number: 5, text: 'Choose one constructive action, however small, that is yours to take.' },
        { number: 6, text: 'Take that action mindfully, with one quiet intention: Let me do what is mine, and set down the rest.' },
      ],
      intention: 'Let me do what is mine, and set down the rest.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to practice steadying the restless mind.',
        link: '/meditation',
      },
      {
        label: 'Visit Step In',
        description: 'Turn wisdom into daily spiritual practice and reflection.',
        link: '/stepin',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  loneliness: {
    slug: 'loneliness',
    title: 'Loneliness',
    eyebrow: 'Wisdom for Loneliness',
    headline: 'When being alone feels like being unseen',
    introduction:
      'This journey explores Bhagavad Gita teachings on the Divine\u2019s presence within the heart, our eternal relationship with Krishna, and the warmth of spiritual association. It is written for anyone who has felt unseen, disconnected, or alone. It is not a treatment for chronic loneliness or any mental health condition, and reaching out for human support is always worthwhile. It is an invitation to sit with timeless wisdom and let it speak to your experience.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'What is loneliness really asking for?',
      paragraphs: [
        'Loneliness does not always look the way we expect it to. It can arrive in a crowded room, in a family home, in a workplace full of colleagues. It can follow the loss of a relationship, a move to a new city, a change in health or circumstance, or the quiet drift of friends moving through different seasons of life. Sometimes it is not the absence of people at all, but the absence of being understood, the sense that no one quite sees who we really are.',
        'It helps to distinguish solitude from loneliness. Solitude can be restful, even nourishing: time alone that we have chosen, where we keep ourselves company. Loneliness is different. It is the ache of wanting connection that is not there, a gap between the connection we have and the connection we need. That ache is not a flaw in us. The need for companionship, affection and meaningful relationships is a genuinely human need, and the Gita does not dismiss it.',
        'Neither does loneliness say anything about the strength of our faith or our spiritual progress. Feeling alone does not mean we have failed spiritually. Some of the deepest spiritual seekers have known profound loneliness. The feeling is a human experience, not a spiritual verdict.',
        'What loneliness is asking for is usually deeper than company. Beneath the wish for people around us is often a wish to be known, to belong, to matter to someone, and to be at peace in our own presence. Those longings deserve to be taken seriously, both in how we care for ourselves and in how we reach toward others.',
        'The Bhagavad Gita speaks into this longing from a direction we might not expect. It does not say that spiritual life replaces human connection. It says something more surprising: that there is a friend present within the heart of every living being, closer than anyone external, who has never stopped caring for us, and that this relationship, far from making us withdraw from people, can give us a steadier foundation from which to seek and cherish human companionship.',
      ],
      transition:
        'The Gita does not promise that loneliness will vanish overnight. It reveals a friendship that has been present all along, and a path toward connection that includes, rather than replaces, the people in our lives.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 5, verse: 29 },
        whyItMatters:
          'Krishna describes Himself as the suhrit, the well-wishing friend of all living beings. This is a striking claim: the Supreme wishes us well, personally and constantly. This friendship is not something we must earn through perfection. It is the Divine\u2019s own disposition toward every soul. For one who feels unseen or uncared for, the Gita offers this anchor: there is one friend whose goodwill toward you has never wavered and never will.',
        applyItToday:
          'In a quiet moment, try speaking to Krishna as a friend rather than a distant deity. Share something honest, a worry, a hope, a complaint even. The Gita\u2019s teaching begins with trust that you are being heard.',
      },
      {
        verseRef: { chapter: 18, verse: 61 },
        whyItMatters:
          'Krishna reveals that the Supreme Lord is situated within the hearts of all living beings. This indwelling presence is known as Paramatma, the Supersoul: the Divine dwelling in the innermost place, nearer to us than our own breath. However empty a room may be, this presence remains. And it is not with us alone; the same Lord dwells in every heart we meet, which quietly changes how we might see everyone around us.',
        applyItToday:
          'The next time you feel alone, pause and place a hand over your heart. Remember that the friend who wishes you well is closer than any distance. This does not erase the wish for human company; it steadies you while you seek it.',
      },
      {
        verseRef: { chapter: 15, verse: 7 },
        whyItMatters:
          'Every living being is an eternal fragment of Krishna. This is the relationship loneliness often points to without our realizing it: the restlessness of the heart is the soul remembering that it belongs to the Divine. Bhakti, the path of loving devotional service, is the Gita\u2019s way of reawakening that relationship, of turning a vague longing for belonging into a living connection with the One to whom we have always belonged.',
        applyItToday:
          'When the feeling of not belonging arises, consider that it may be a homing signal rather than a wound. You were made for a relationship with the Divine. Let the longing lead you gently toward remembrance, prayer, or a moment of offering, rather than toward despair.',
      },
      {
        verseRef: { chapter: 10, verse: 9 },
        whyItMatters:
          'Krishna describes devotees who find deep satisfaction and joy in discussing Him and enlightening one another. This is sadhu-sanga, the company of those on a spiritual path, and the Gita presents it as a genuine source of happiness and connection. Spiritual friendship does not replace human companionship; it adds a dimension to it. Sharing what is most meaningful to us with others who are also seeking is one of the warmest forms of connection a person can know.',
        applyItToday:
          'Consider one small step toward spiritual association: a conversation with someone who shares your values, a gathering, a study group, or even an online community. Connection often begins with one honest exchange about what matters to us.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'When do I feel most lonely, and what kind of connection am I seeking?',
      },
      {
        id: 'r2',
        question: 'Do I sometimes feel disconnected even when surrounded by others?',
      },
      {
        id: 'r3',
        question: 'What qualities do I value in a meaningful friendship?',
      },
      {
        id: 'r4',
        question: 'How might remembering Krishna\u2019s presence change the way I experience solitude?',
      },
      {
        id: 'r5',
        question: 'Is there someone I could reach out to today?',
      },
      {
        id: 'r6',
        question: 'How could I begin developing meaningful spiritual association?',
      },
    ],
    practice: {
      heading: 'From loneliness to connection',
      intro:
        'A short practice to meet loneliness gently and take one small step toward connection, with Krishna and with people. No prior spiritual knowledge is needed. These steps are simply an invitation.',
      steps: [
        { number: 1, text: 'Find a comfortable and quiet place where you will not be interrupted for a few minutes.' },
        { number: 2, text: 'Acknowledge your feelings honestly, without judging yourself for having them.' },
        { number: 3, text: 'Gently reflect on Krishna\u2019s presence within your heart: the friend who wishes you well is nearer than any distance.' },
        { number: 4, text: 'Spend a few minutes remembering Krishna in whatever way feels natural, perhaps by quietly chanting or repeating His name.' },
        { number: 5, text: 'Identify one person you could contact today, or one small act of kindness you could offer someone.' },
        { number: 6, text: 'Consider one small step toward spiritual association, a conversation, a community, a shared practice, and hold it as a possibility rather than a demand.' },
      ],
      intention: 'Let me remember the friend who is always near, and reach toward others with warmth.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to bring steadiness and inner peace.',
        link: '/meditation',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  'work-pressure': {
    slug: 'work-pressure',
    title: 'Work & Pressure',
    eyebrow: 'Wisdom for Work & Pressure',
    headline: 'Carrying your responsibilities with a steadier heart',
    introduction:
      'Whether you are an employee facing deadlines, a business owner carrying a payroll, a student under exam pressure, or a parent holding a household together, the weight of work and responsibility is one of the most constant pressures of modern life. This journey explores Bhagavad Gita teachings on doing one\u2019s duty wholeheartedly while releasing the anxiety of results, transforming everyday work into spiritual practice, and living in a balanced, regulated way. It is not a substitute for professional advice on workplace problems, and it never asks you to accept exploitation or unreasonable demands; it is an invitation to carry the responsibilities you already have with greater steadiness and inner freedom.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why does work weigh so heavily?',
      paragraphs: [
        'Modern working life asks a great deal of us. Deadlines arrive in waves, inboxes refill overnight, and the pressure to perform rarely announces itself before it is felt. For an employee it may be the fear of falling short of expectations; for a business owner, the responsibility for others\u2019 livelihoods; for a student, the weight of a future that depends on results; for a parent, the endless juggling of providing, caring and keeping everything running. The details differ, but the strain is recognizably the same.',
        'Part of the pressure is comparison. We measure our career progress against colleagues, classmates and curated highlights online, and we seek recognition, promotion and approval as proof that our effort means something. Even genuine achievements can feel strangely unfinished: exhaustion after success, restlessness on the weekend, or the sense of running a race whose finish line keeps moving.',
        'Work also refuses to stay in its allotted hours. Many of us carry it home in our heads, replaying conversations, rehearsing tomorrow\u2019s problems and checking messages late into the evening. Balancing work, family and any spiritual or personal life can begin to feel like three demands pulling on the same small piece of us.',
        'None of this means we are weak or ungrateful. Wanting to do our work well, provide for the people we love and be respected for it is natural and worthy of respect. The Gita does not ask us to stop caring about our responsibilities; it speaks to the exhaustion that comes when our sense of worth is chained entirely to outcomes we can never fully control.',
        'The Bhagavad Gita offers a different way to hold the same life: to perform our duties with full sincerity and attention, while releasing the grip of results; to see our everyday work as something that can be offered, not merely endured; and to live in a regulated, balanced way that leaves room for rest, family and spiritual practice. This steadiness does not come from caring less, but from placing our effort on surer ground.',
      ],
      transition:
        'The Gita\u2019s promise is not a lighter workload but a lighter heart: the same duties, performed with devotion instead of dread.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 2, verse: 47 },
        whyItMatters:
          'This is the Gita\u2019s central teaching on action: we have the right to perform our duties, but never to the fruits of those actions. Krishna does not say to work less or care less; He says to give ourselves fully to the effort and release our claim on the outcome. Responsible effort and excessive attachment to results are two different things. The first is our duty; the second is a burden we add on top of it, and one the results were never ours to carry.',
        applyItToday:
          'Take one responsibility you are carrying and separate it into two parts: the sincere effort you can make today, and the outcome you cannot fully control. Give your attention to the first and consciously set down the second, as often as it returns.',
      },
      {
        verseRef: { chapter: 2, verse: 48 },
        whyItMatters:
          'Krishna asks us to perform our duties with evenness of mind, in success and in failure alike. This equanimity, known as yoga-sthah, is not indifference; it is a steadiness that does not collapse in setback or inflate in triumph. For working life it is quietly radical: the review that goes badly and the promotion that goes well both pass through the same unshaken heart, which remains free to do the next thing well.',
        applyItToday:
          'After your next success or setback at work, pause before reacting. Notice how much of your peace rose or fell with the result, and gently remind yourself that your worth was not actually on the scoreboard.',
      },
      {
        verseRef: { chapter: 3, verse: 30 },
        whyItMatters:
          'Krishna asks Arjuna to perform his duties, dedicating all actions to Him, with consciousness resting in the Divine and without expectation of personal gain. This is karma-yoga, the path of transforming ordinary work into spiritual practice. Work offered in this way is not reduced to a productivity technique; it becomes an act of devotion. The same report, the same shift, the same household task, done for Krishna\u2019s satisfaction, carries a different weight and leaves a different residue.',
        applyItToday:
          'Choose one ordinary task in your working day and, before starting it, quietly offer it to Krishna. Let the quality of your attention be the offering, rather than the recognition you receive for it.',
      },
      {
        verseRef: { chapter: 6, verse: 17 },
        whyItMatters:
          'Krishna teaches that a balanced life, temperate in eating, sleeping, working and recreation, becomes the ground on which spiritual practice removes sorrow. Devotion here is not sustained by exhaustion; it is sustained by regulation. Rest, honest recreation, and reasonable hours are not failures of commitment but part of a disciplined life. And this teaching says nothing about accepting unreasonable demands: a life out of balance because of exploitation is precisely what regulation protects us from.',
        applyItToday:
          'Review your week honestly: are eating, sleeping, working and recreation in a livable balance, or is one consuming the rest? Adjust one habit, however small, in the direction of the life Krishna describes.',
      },
      {
        verseRef: { chapter: 18, verse: 46 },
        whyItMatters:
          'Krishna explains that by performing one\u2019s own work, whatever it is, a person can worship the Supreme Lord who is present in all beings. This quietly redefines success. Salary, status and recognition have their place, but they are not the measure of a working life. Work done as worship, with sincerity and as an offering, has value that no appraisal captures and no downturn can take away.',
        applyItToday:
          'At the end of the day, review your work not only by what you achieved but by how you did it: with integrity, attention and goodwill. Let that, more than the scoreboard, be the success you take home.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'Is my sense of self-worth dependent on my professional achievements?',
      },
      {
        id: 'r2',
        question: 'Am I focusing more on my responsibilities or worrying about their results?',
      },
      {
        id: 'r3',
        question: 'Which expectations are creating unnecessary pressure?',
      },
      {
        id: 'r4',
        question: 'Am I making enough time for rest, family and spiritual practice?',
      },
      {
        id: 'r5',
        question: 'How can I perform my work with greater sincerity and less attachment?',
      },
      {
        id: 'r6',
        question: 'How might my working day change if I offered my efforts to Krishna?',
      },
    ],
    practice: {
      heading: 'Transform your working day',
      intro:
        'A short, realistic practice for a busy schedule. It does not promise that workplace stress will disappear or that success will follow; it simply offers a way to carry your responsibilities with more sincerity and less weight. Take what helps.',
      steps: [
        { number: 1, text: 'Before beginning work, spend a quiet moment remembering Krishna.' },
        { number: 2, text: 'Identify your most important responsibility for the day.' },
        { number: 3, text: 'Set an intention to perform it with sincerity, integrity and attention.' },
        { number: 4, text: 'Focus on the task rather than repeatedly worrying about its outcome.' },
        { number: 5, text: 'Take appropriate breaks and make time for spiritual remembrance.' },
        { number: 6, text: 'At the end of the day, reflect on your efforts and offer their results to Krishna.' },
      ],
      intention: 'Let me work with sincerity, release the results, and keep my heart steady in success and failure alike.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to bring steadiness and inner peace.',
        link: '/meditation',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  'self-control': {
    slug: 'self-control',
    title: 'Self-Control',
    eyebrow: 'Wisdom for Self-Control',
    headline: 'Make the mind your friend, not your master',
    introduction:
      'We all know the feeling: promising ourselves we will focus, then reaching for the phone; deciding to change a habit, then repeating it by lunchtime; wanting to keep a spiritual routine, then watching the day swallow it. This journey explores Bhagavad Gita teachings on the mind, the senses, desire and discipline. It is written with warmth for anyone who has struggled, not with shame for those who have slipped. Nothing here promises instant freedom from unwanted desires, compulsive behaviours or addictions, which may call for professional support; what it offers is a compassionate, time-tested way of working with the mind rather than endlessly fighting it.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Why does self-control feel so hard?',
      paragraphs: [
        'The struggle is rarely for lack of trying. We resolve to focus and drift within minutes; we decide to reply calmly and hear our own sharp tone instead; we plan a morning of prayer or meditation and scroll through it instead. The mind wanders, the senses reach for what is near, and distractions, phones, feeds and notifications, are engineered by some of the most talented people alive to win exactly that contest. Losing to them does not make us weak; it makes us human.',
        'Around the distractions live older companions: procrastination, impulsive reactions, habits we have outgrown but not outlived, and the steady pull of immediate pleasure over long-term wellbeing. We know the biscuit, the extra episode, the angry reply will cost us later, and we choose them anyway. Then we judge ourselves for the choosing, and the shame becomes its own weight.',
        'Many of us respond the only way we have been taught: suppression and willpower. We grit our teeth, white-knuckle our way through a week, and quietly conclude we are failures when it collapses. The Gita suggests a different diagnosis. The problem is not that we lack force; it is that force alone cannot remove a desire, because the taste for what we are giving up remains. Something stronger than the desire has to be on offer.',
        'There is also a spiritual frustration of its own: we may genuinely want a consistent practice, and find that routine is the first casualty of a chaotic week. This, too, is not a verdict on our devotion. Regulated living is itself a discipline the Gita teaches and trains, not a prerequisite we must already possess.',
        'The Bhagavad Gita\u2019s approach is quietly hopeful. It does not ask us to hate the body, suppress every emotion or punish ourselves into shape. It explains how the mind works, how desire gathers strength, and how the mind and senses, rather than being merely restrained, can be positively engaged in something meaningful, ultimately in the service of Krishna. A mind given something better does not have to be endlessly wrestled into place.',
      ],
      transition:
        'The Gita does not offer a stronger grip but a wiser relationship with the mind: understand it, feed it something higher, and let discipline grow gently.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 6, verse: 5 },
        whyItMatters:
          'Krishna delivers a striking truth: by the mind one can elevate oneself, and by the mind one can degrade oneself, for the mind can be either friend or enemy. This reframes the whole struggle. The mind is not an enemy to be destroyed, nor a master to be obeyed; it is a power to be won over. The uncontrolled mind drifts our decisions, our reactions and our days, but the trained mind becomes the closest ally we have.',
        applyItToday:
          'Notice one decision today that the mind made for you before you chose it, a scroll, a snack, a sharp reply. Simply observe it without judging. Awareness of who is deciding is where friendship with the mind begins.',
      },
      {
        verseRef: { chapter: 2, verse: 62 },
        whyItMatters:
          'Krishna maps, with startling accuracy, how the fall happens: dwelling on the objects of the senses creates attachment; attachment ripens into desire; and desire, when frustrated, erupts as anger. Impulsive action is rarely a single moment of weakness. It is the last link of a chain that began quietly, with a thought we returned to again and again, and each earlier link is a place where the chain can be broken.',
        applyItToday:
          'The next time an impulse feels overwhelming, see if you can trace it back: what was the small, ordinary thought you kept returning to before it grew? Back at the first link, the choice is far easier to make.',
      },
      {
        verseRef: { chapter: 2, verse: 59 },
        whyItMatters:
          'Krishna reveals the limits of bare suppression: the embodied soul may restrain the senses, but the taste for enjoyment remains, and only by experiencing a higher taste does one truly turn away. This is why willpower so often fails; an empty space is eventually refilled. The Gita\u2019s answer is not a vacant will but a fuller heart: bhakti, loving devotion to Krishna, offers a taste of connection, purpose and joy that makes the lesser appetite loosen its grip on its own.',
        applyItToday:
          'Rather than only giving something up this week, add something: a verse read slowly, a quiet moment of remembrance, a small act of service. Let the higher taste be present, not just the absence.',
      },
      {
        verseRef: { chapter: 6, verse: 35 },
        whyItMatters:
          'Arjuna protests that the mind is restless, turbulent and difficult to restrain, and Krishna agrees before answering: it is subdued by practice and by detachment. Not by a day of force, but by patient, repeated practice, abhyasa, joined with letting go, vairagya. This is deeply encouraging for anyone whose first attempts collapsed: the mind\u2019s restlessness is acknowledged by the Gita itself, and the remedy prescribed is gentleness and consistency, not violence of will.',
        applyItToday:
          'Choose a practice small enough that you cannot fail at it, one minute of remembrance, one verse, one intentional pause, and give it to every day, including the imperfect ones. Return matters more than intensity.',
      },
      {
        verseRef: { chapter: 6, verse: 17 },
        whyItMatters:
          'Krishna teaches that a life regulated in eating, sleeping, working and recreation becomes the ground on which spiritual practice removes sorrow. Discipline here is not harshness toward oneself; it is a rhythm that protects what matters. Irregular living exhausts the very faculties, attention, patience, resolve, that self-control depends on, while a balanced day quietly restores them. Self-control is built as much in bedtime and meals as in moments of temptation.',
        applyItToday:
          'Look at the ordinary scaffolding of your day: sleep, meals, work, rest. Adjust one thing, however small, toward regularity. Steady outer habits are the unseen support of inner strength.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'Which habits are controlling my attention and time?',
      },
      {
        id: 'r2',
        question: 'What situations make it difficult for me to exercise self-control?',
      },
      {
        id: 'r3',
        question: 'Am I pursuing temporary satisfaction at the expense of deeper fulfilment?',
      },
      {
        id: 'r4',
        question: 'What do I repeatedly think about, and how does it influence my actions?',
      },
      {
        id: 'r5',
        question: 'Which habit could I gradually replace with a more constructive or spiritual activity?',
      },
      {
        id: 'r6',
        question: 'How could I engage my mind and senses in the service of Krishna?',
      },
      {
        id: 'r7',
        question: 'What small spiritual commitment could I maintain consistently?',
      },
    ],
    practice: {
      heading: 'Make the mind your friend',
      intro:
        'A gentle, realistic practice for working with the mind rather than against it. It does not promise instant freedom from unwanted desires, compulsive behaviours or addictions; those journeys can be long, and may call for support. What it offers is a patient path of gradual progress, not perfection.',
      steps: [
        { number: 1, text: 'Identify one habit or distraction you would like to manage better.' },
        { number: 2, text: 'Notice the circumstances and thoughts that trigger it.' },
        { number: 3, text: 'Pause before automatically responding to the impulse.' },
        { number: 4, text: 'Choose a constructive alternative, such as reading a Bhagavad Gita verse, chanting, remembering Krishna or performing an act of service.' },
        { number: 5, text: 'Set one small and realistic daily commitment.' },
        { number: 6, text: 'Reflect at the end of the day without harsh self-judgement.' },
        { number: 7, text: 'Continue practising patiently and consistently.' },
      ],
      intention: 'Let me treat my mind as a friend to be trained, not an enemy to be beaten, and let small steady steps carry me.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to bring steadiness and inner peace.',
        link: '/meditation',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  'grief-loss': {
    slug: 'grief-loss',
    title: 'Grief & Loss',
    eyebrow: 'Wisdom for Grief & Loss',
    headline: 'When loss breaks the heart open',
    introduction:
      'Losing someone we love, or something that held our life together, is one of the deepest experiences a human being can pass through. This journey is written with great tenderness for anyone carrying such a loss: the death of a loved one, the ending of a meaningful relationship, or the quiet loss of identity, security or belonging. Nothing here asks you to hurry, to be strong, or to hide your tears. The Bhagavad Gita itself begins with a man weeping, and its wisdom unfolds from there. It is not a substitute for professional bereavement or mental health support, which is always worthwhile; it is a companion for the heart, offered gently.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'A darkness no one is ready for',
      paragraphs: [
        'Grief arrives in many forms. There is the loss of a loved one, the empty chair, the unanswered message, the name we almost say aloud. There is the ending of a meaningful relationship, where someone still alive and well is suddenly no longer part of our days. And there are quieter losses: of a role that gave us our identity, of security we thought was settled, of a belonging that made the world feel like home. All of them deserve to be taken seriously.',
        'When the Bhagavad Gita opens, its great hero is in exactly such a darkness. Arjuna, the mightiest of warriors, stands on a battlefield surrounded by the people he loves, and he collapses: his body trembles, his mouth goes dry, and his famous bow slips from his hand. The Gita does not begin with answers. It begins with tears. That is where the most important spiritual conversation in history starts, which tells us something: grief and spiritual life are not strangers.',
        'Unexpected change is difficult to accept because it rewrites a story we believed was settled. And beneath grief often lives fear, the fear of separation, of our own mortality, of loving what cannot be kept. These fears are honest, and facing them is not weakness. Even Arjuna, who had Krishna himself beside him, was not spared the overwhelming weight of the moment.',
        'In times of loss we search for meaning, sometimes desperately. It can feel as though we ought to be coping better, grieving faster, or faith should have made us steadier than we are. It did not. Experiencing grief is not a failure of spiritual understanding or devotion. Arjuna was a devoted soul, and still he shook. The feeling is human, not a verdict on the heart.',
        'Krishna did not tell Arjuna to suppress his tears or to hurry toward acceptance. He listened, and then, gradually, He revealed a larger truth: that the person we mourn is deeper than the body we can no longer see, that all things in this world pass through change, and that a loving presence remains with us through every separation. The Gita does not rush anyone. It offers shelter, and lets the heart arrive there in its own time.',
      ],
      transition:
        'The Gita begins with grief and does not scold it. It stays beside the grieving heart, and speaks, gently, of what has never died.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 1, verse: 29 },
        whyItMatters:
          'This is Arjuna in the grip of loss: his whole body trembling, his hair standing on end, his bow slipping from his hand, his skin burning. The Gita\u2019s first chapter is a portrait of genuine human suffering, described physically and without embarrassment. Scripture begins here on purpose. If the greatest of warriors could be brought to his knees by grief, and remain worthy of love and respect, then our own collapse in loss is not shameful. It is the beginning of the deepest teaching.',
        applyItToday:
          'If you are grieving, know that the Gita gives your tears a dignified place: its own story starts with them. Allow your body to feel what it feels, without judging yourself for trembling.',
      },
      {
        verseRef: { chapter: 2, verse: 11 },
        whyItMatters:
          'Krishna\u2019s response to Arjuna\u2019s grief is the first spoken teaching of the Bhagavad Gita. He does not begin by scolding Arjuna for weeping; He begins by widening the frame, mourning for what is not truly lost. The wise, He says, lament neither for the living nor the dead. This is not a command to stop grieving; it is the first step of a patient education that unfolds over many chapters. Krishna teaches gradually, walking with Arjuna through his sorrow rather than pulling him out of it by force.',
        applyItToday:
          'Let your grief and your seeking exist together. You do not need to have resolved your sorrow before you are permitted to learn, pray, or ask deep questions. Teachings can meet us exactly where we are.',
      },
      {
        verseRef: { chapter: 2, verse: 20 },
        whyItMatters:
          'Krishna reveals the soul\u2019s nature: it is never born and never dies, unborn, eternal, ever-existing and primeval; it is not slain when the body is slain. For a grieving heart this is the ground on which everything else rests: the person we loved is not gone into nothingness. The essence of who they were, the spark that smiled, loved and knew us, has not ceased to exist. The body we buried or bid farewell was never the whole of them.',
        applyItToday:
          'When memories come, you might quietly remember that the person you cherish is more than the body you miss. This does not end the missing, but it can change despair into a quieter, deeper hope.',
      },
      {
        verseRef: { chapter: 2, verse: 22 },
        whyItMatters:
          'Krishna offers one of His most tender analogies: as a person discards worn-out garments and puts on new ones, so the soul accepts new bodies, giving up the old. The garment is not the person; the wearer is. This teaching comforts, but it must be held gently: it does not mean the loss is unreal, or that we should not mourn the presence we can no longer embrace. We are mourning someone, not something, and missing them is love that has nowhere to go. What the analogy assures us of is this: they have not ceased to be.',
        applyItToday:
          'You might hold both truths at once: the soul you love is eternal, and your grief is real. Neither cancels the other. Love for someone you cannot see is still love, and still counts.',
      },
      {
        verseRef: { chapter: 2, verse: 14 },
        whyItMatters:
          'Krishna teaches that happiness and distress come and go like winter and summer seasons: they arise from the contact of the senses with the world, they are temporary, and they must be tolerated without being disturbed. In grief, this teaching must be spoken softly. It does not say the pain is not real, and it does not say hurry. It says only that the searing cold of this season will not be permanent, even though it may last a long time. Nothing in this material world stays fixed, not even anguish.',
        applyItToday:
          'If today is unbearable, try remembering that you are in a season, not a permanent state. Seasons do not demand that we enjoy them; only that we endure them until they change.',
      },
      {
        verseRef: { chapter: 5, verse: 29 },
        whyItMatters:
          'Krishna describes Himself as the suhrit, the well-wishing friend and benefactor of all living beings. For the grieving, this is a shelter to lean on: the Lord\u2019s goodwill toward us and toward those we have lost is constant, personal and unwavering. Alongside this, the Gita elsewhere reminds us that every living being is His eternal fragment, eternally related to Him. Whoever we have lost belongs to Him, and was never separate from His care.',
        applyItToday:
          'In a quiet moment, you might place the person you have lost, in your heart, into Krishna\u2019s hands. Remembering that they rest in the care of the friend who wishes everyone well can bring a peace that mourning alone cannot.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What do I miss most about the person or experience I have lost?',
      },
      {
        id: 'r2',
        question: 'Which memories do I continue to cherish?',
      },
      {
        id: 'r3',
        question: 'What has this experience taught me about the temporary nature of life?',
      },
      {
        id: 'r4',
        question: 'How does the Bhagavad Gita\u2019s teaching about the eternal soul influence my understanding of loss?',
      },
      {
        id: 'r5',
        question: 'Is there someone with whom I feel comfortable sharing my feelings?',
      },
      {
        id: 'r6',
        question: 'How could I honour a loved one\u2019s memory through kindness, prayer or service?',
      },
      {
        id: 'r7',
        question: 'How might remembering Krishna offer spiritual comfort during difficult moments?',
      },
    ],
    practice: {
      heading: 'Finding spiritual shelter in times of loss',
      intro:
        'A gentle practice, offered as an invitation and not a requirement. Take only what feels bearable today; leave what does not. Nothing here promises to remove grief or to heal on a schedule. Grief moves at its own pace, and spiritual shelter is meant to hold us while it does.',
      steps: [
        { number: 1, text: 'Find a quiet and comfortable place, if you feel ready.' },
        { number: 2, text: 'Allow yourself to acknowledge your feelings without judgement.' },
        { number: 3, text: 'Read or listen to a relevant Bhagavad Gita verse about the eternal soul.' },
        { number: 4, text: 'Spend a few moments remembering Krishna, offering a personal prayer, or chanting His names in the way that feels natural to you.' },
        { number: 5, text: 'Consider one meaningful act of kindness or devotional service in remembrance of someone you have lost.' },
        { number: 6, text: 'Reach out to a trusted friend, family member or spiritual community if you would appreciate companionship.' },
        { number: 7, text: 'Give yourself time and patience as you navigate the experience of loss.' },
      ],
      intention: 'May I find shelter in the friend who never leaves, and may the one I miss be held in His care.',
      durationSeconds: 120,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to bring steadiness and inner peace.',
        link: '/meditation',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
  'spiritual-growth': {
    slug: 'spiritual-growth',
    title: 'Spiritual Growth',
    eyebrow: 'Wisdom for Spiritual Growth',
    headline: 'A quiet longing, and where it can lead',
    introduction:
      'Perhaps you have felt it: a pull toward something deeper, a question that will not quite go away, a wish that life meant more than the daily round. Whether you are completely new to spirituality or have been practising Krishna consciousness for years, this journey meets you where you are. It explores the Bhagavad Gita\u2019s teachings on how spiritual life actually grows: through faith, knowledge, practice, association and the slow revival of an eternal relationship. Nothing here promises instant realisation or worldly rewards, and nothing here replaces the guidance of a living spiritual teacher. It is a companion for the road, offered with warmth.',
    durationLabel: 'About 10 minutes',
    understanding: {
      heading: 'Where does spiritual life begin?',
      paragraphs: [
        'Spiritual life rarely begins with certainty. More often it begins with a quiet pull: an attraction to a temple melody heard once, a question about who we really are, a hunger for happiness that success and entertainment have not satisfied. If you feel drawn toward spirituality but do not know where to begin, you are in the right place, and in good company. Every serious seeker started exactly there, with a longing they could not fully name.',
        'The search itself is honest. We want our happiness to last, and we sense, correctly, that much of what we chase does not. We want to understand Krishna and the Bhagavad Gita, not as museum pieces but as living truth. And we quickly discover the practical difficulties: a routine that keeps dissolving, doubts that surface uninvited, distractions that crowd out the few quiet minutes we do find. None of this disqualifies us. It is simply what beginning looks like.',
        'Then there is the arithmetic of ordinary life. Family, work, studies and responsibilities do not pause while we figure out our inner life, nor should they. The Gita\u2019s vision of spiritual growth does not ask us to abandon them. It asks something both easier and harder: to let the life we already live become the ground on which consciousness grows.',
        'There is also a subtler milestone on the path. We can read many books, memorize many facts and still remain, in the heart, unchanged. Moving from intellectual understanding to practical realisation, and from accumulating knowledge to developing devotion, is the real crossing. Spiritual life is not an information problem; it is a relationship slowly waking up.',
        'That is the Gita\u2019s own framing: spiritual growth is the gradual development of spiritual consciousness and the revival of our eternal, loving relationship with Krishna. Not a technique, not a mood, and not a prize of worldly ease, but the reawakening of a bond that already exists. The ultimate goal the Gaudiya tradition names for this awakening is pure love for Krishna, krishna-prema, and every small sincere step, however ordinary, is a step on that road.',
      ],
      transition:
        'Growth in spiritual life is slow, real and possible, and it begins the moment a longing turns toward Krishna.',
    },
    scriptureTeachings: [
      {
        verseRef: { chapter: 4, verse: 34 },
        whyItMatters:
          'Krishna names the doorway to genuine spiritual knowledge: approach the self-realized with humility, inquire from them submissively, and render them service. This is sadhu-sanga and discipleship in a single verse. Spiritual knowledge is not invented alone; it is received, through an unbroken chain of teachers reaching back to Krishna Himself. No book, however good, and no website, however careful, replaces the living guidance of a bona fide spiritual master. But for one who does not know where to begin, this verse is the beginning: approach, ask, and serve.',
        applyItToday:
          'Consider one sincere question you carry about spiritual life. Hold onto it. Seeking out a teacher, a community or even an honest conversation where that question can be asked is not a small step; in Krishna\u2019s own words, it is the path itself.',
      },
      {
        verseRef: { chapter: 4, verse: 39 },
        whyItMatters:
          'Krishna describes how faith matures: a person of faith, devoted to spiritual knowledge and disciplined in the senses, soon attains supreme peace. Notice the order. Faith comes first, not as blind belief but as the open heart that makes learning possible; knowledge follows, lived rather than merely held; and peace is the fruit. This is a quiet rebuke to both extremes, faith that never studies, and study that never opens the heart. Growth happens when the two walk together.',
        applyItToday:
          'Bring one doubt to your study instead of hiding it. Read or listen with the willingness to be shown, and let disciplined practice, however small, keep pace with what you learn.',
      },
      {
        verseRef: { chapter: 9, verse: 26 },
        whyItMatters:
          'Krishna asks for astonishingly little: a leaf, a flower, a fruit, a cup of water, offered with love and devotion, He will accept. This is the heartbeat of practical bhakti. The processes of devotion, hearing about Krishna, chanting His holy names, remembering Him, serving Him, honouring what is offered to Him, are open to anyone, anywhere, with whatever they have. Devotional life is never gated by wealth, scholarship or status; it is gated only by love, and love is the one wealth everyone can bring.',
        applyItToday:
          'Make one small, tangible offering today: a moment of quiet remembrance, a verse read with attention, a food item offered before eating, an act of service done for Krishna\u2019s sake. The size does not matter; the love does.',
      },
      {
        verseRef: { chapter: 10, verse: 10 },
        whyItMatters:
          'Krishna makes a personal promise: to those who worship Him with love, constantly devoted, He gives the understanding by which they can come to Him. Spiritual realisation is not merely produced by our effort; it is granted by His grace. The devotee who serves with love finds that comprehension follows, that the scriptures open, that the path clarifies. This is why devotion grows deeper than knowledge: it invites a response from the One to be known.',
        applyItToday:
          'Before reading or practising, take one moment to speak to Krishna simply, asking to understand. Study offered in relationship becomes different from study performed alone.',
      },
      {
        verseRef: { chapter: 18, verse: 65 },
        whyItMatters:
          'Near the Gita\u2019s close, Krishna distils everything: always think of Me, become My devotee, worship Me, offer your homage to Me, and you will come to Me. Remembrance, devotion and surrender, not as a single dramatic act but as the texture of a daily life, this is how ordinary days become a spiritual journey. The final instruction, to abandon all other shelters and take complete refuge in Him, is the perfection of that journey, its goal and its fulfilment: pure love for Krishna, revived.',
        applyItToday:
          'Choose one thread of remembrance to weave through your ordinary day: His name while walking, a quiet prayer between tasks, your work offered before you begin. Let the day itself become the practice.',
      },
    ],
    reflections: [
      {
        id: 'r1',
        question: 'What is drawing me towards spiritual life?',
      },
      {
        id: 'r2',
        question: 'What do I currently understand about my relationship with Krishna?',
      },
      {
        id: 'r3',
        question: 'Am I making time for spiritual learning and practice?',
      },
      {
        id: 'r4',
        question: 'Which distractions are preventing me from developing spiritually?',
      },
      {
        id: 'r5',
        question: 'What does devotional service mean to me?',
      },
      {
        id: 'r6',
        question: 'How could I bring greater spiritual consciousness into my everyday responsibilities?',
      },
      {
        id: 'r7',
        question: 'What small devotional commitment could I begin today?',
      },
      {
        id: 'r8',
        question: 'How can I seek authentic spiritual guidance and association?',
      },
    ],
    practice: {
      heading: 'Begin your daily spiritual journey',
      intro:
        'A simple, optional fifteen-minute routine for beginners, offered as a starting point, not a replacement for traditional devotional practices or the guidance of a bona fide spiritual master. Use it as long as it serves you, and let consistency matter more than perfection.',
      steps: [
        { number: 1, text: 'Spiritual intention (2 minutes): Begin by remembering Krishna and setting a sincere intention for your spiritual growth.' },
        { number: 2, text: 'Hearing and reading (5 minutes): Read a Bhagavad Gita verse together with its verified translation or commentary.' },
        { number: 3, text: 'Chanting (5 minutes): Chant Krishna\u2019s holy names attentively, in the tradition you have received, letting the sound draw the mind toward Him.' },
        { number: 4, text: 'Reflection and service (3 minutes): Reflect on the teaching and identify one everyday activity you can offer to Krishna.' },
      ],
      intention: 'Let one small practice, kept faithfully, become the daily meeting place between my heart and Krishna.',
      durationSeconds: 900,
    },
    relatedContent: [
      {
        label: 'Read the related Bhagavad Gita verses',
        description: 'Browse all available verses with Sanskrit, translation, and commentary.',
        link: '/mindfulness',
      },
      {
        label: 'Begin with Step In',
        description: 'Gentle answers for beginner questions: Who am I? Who is Krishna? What is bhakti?',
        link: '/stepin',
      },
      {
        label: 'Explore the Meditation page',
        description: 'Guided meditation sessions to bring steadiness and inner peace.',
        link: '/meditation',
      },
      {
        label: 'Your spiritual journey continues',
        description: 'Keep reading scripture, learning, and practising devotion, one verse and one day at a time.',
        link: '/mindfulness',
      },
      {
        label: 'Back to all LifeManual journeys',
        description: 'Return to the homepage and explore other life situations.',
        link: '/#what-are-you-facing',
      },
    ],
  },
};

export const getTopic = (slug: string): WisdomTopic | undefined => wisdomTopics[slug];

export const getTeachingVerse = (teaching: ScriptureTeaching): GitaVerse | undefined => {
  return gitaVerses.find(
    v => v.chapter === teaching.verseRef.chapter && v.verse === teaching.verseRef.verse
  );
};
