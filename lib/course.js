// The ten-week course. The homepage, the course page and the programs page all read from here.
export const shape = { lessons: 20, minutes: 75, perWeek: 2, hours: 25 };

// `board` is the caption under the growing board. Lessons are numbered across the whole course.
export const units = [
  {
    n: 1, id: 'light', weeks: 'Weeks 1 and 2', title: 'Make it light', q: 'How does a machine know what to do?', stamp: 'Light Maker',
    about: 'The first LED, then code that makes it blink. By the end of week two, every pair has a traffic light that runs by itself, and can say why it works.',
    board: 'Three LEDs and a program: a working traffic light.',
    lessons: ['First light', 'Make it yours', 'Traffic light', 'Learn, don’t copy'],
  },
  {
    n: 2, id: 'sense', weeks: 'Weeks 3 and 4', title: 'Make it sense', q: 'How does a machine notice the world?', stamp: 'Sensor Scout',
    about: 'A button turns the traffic light into a real crossing. Then a light sensor joins the board, and a lamp starts deciding for itself when it’s dark.',
    board: 'A button, a light sensor, and a lamp that notices the dark.',
    lessons: ['Press to start', 'Pedestrian crossing', 'Light sensor', 'Dimmer'],
  },
  {
    n: 3, id: 'move', weeks: 'Weeks 5 and 6', title: 'Make it move', q: 'How does a machine act on the world?', stamp: 'Motion Maker',
    about: 'Sound, movement and distance. The parking sensor beeps before you hit the wall, and the bin opens its lid before you touch it.',
    board: 'A buzzer, a motor and a distance sensor, so it can act.',
    lessons: ['Sound and motion', 'Steering knob and honest AI', 'Distance', 'Smart bin'],
  },
  {
    n: 4, id: 'problem', weeks: 'Weeks 7 and 8', title: 'Find a real problem', q: 'What problem is worth solving, and for whom?', stamp: 'Problem Finder',
    about: 'Students interview someone they know and find one thing in that person’s day that a device could fix. Then they choose the blocks they need, and leave the rest out.',
    board: 'Only the blocks one person needs. The rest step back.',
    lessons: ['Find a real person', 'Ideas and a plan', 'Build, block by block', 'Test with a partner'],
  },
  {
    n: 5, id: 'show', weeks: 'Weeks 9 and 10', title: 'Build and show', q: 'Does it work, and can we show it’s ours?', stamp: 'Builder',
    about: 'They finish it, test it and write down what they learned. On Demo Day families walk around, try everything and ask questions. Every student can answer.',
    board: 'A finished device and a card that explains it. This one is an example.',
    lessons: ['Make it work', 'Test, document, pitch', 'Ready for guests', 'Demo Day, with families'],
  },
];

export const outcomes = [
  ['Build a circuit from a diagram', 'and explain why it needs a complete loop and a resistor.'],
  ['Read a short program', 'and predict what it will do before running it.'],
  ['Change working code', 'to make a device behave differently.'],
  ['Make a device decide', 'with an if/else rule and a sensor reading.'],
  ['Find a fault', 'by following a method instead of guessing.'],
  ['Interview someone', 'and design a device that solves their problem.'],
  ['Present a project', 'and say what works, what was tested and what they’d improve.'],
  ['Use AI honestly', 'and credit it when it helped.'],
];

// One lesson: [minutes, name, what happens].
export const lesson = [
  ['0 to 5', 'Arrive', 'A quick task is waiting on the screen.'],
  ['5 to 15', 'Warm up', 'Questions from memory, then a device that uses today’s idea.'],
  ['15 to 60', 'Build', 'The instructor builds one step live. Pairs predict what the code will do, run it, build it, then change it. Every second lesson is a challenge ladder: Mild, Medium or Spicy.', true],
  ['60 to 70', 'Show', 'Pairs show their work and answer one question to earn the stamp.'],
  ['70 to 75', 'Kit check', 'Everything back in its box.'],
];

export const methods = [
  ['Predict it before you run it', 'Students say what the code will do before anyone presses Upload. In a study across 13 UK schools, students taught this way did better on a programming test.', 'Sentance, Waite & Kallia, 2019'],
  ['Two people, one kit', 'One builds, one navigates, and they swap at every new build. Pairs tend to produce better work and learn more.', 'Hanks et al., 2011; Umapathy & Ritzhaupt, 2017'],
  ['Debugging is taught, not guessed', 'Every table has a Debug Detective card with a step-by-step routine. Students taught a routine got better at finding bugs, and more confident.', 'Michaeli & Romeike, 2019'],
  ['Start with a person', 'Before choosing a project, students interview someone. The question at every build is “Who does this help?”', 'Carroll et al., 2010'],
];
