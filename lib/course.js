// From the Builder Course Instructor Guide.
export const units = [
  {
    n: 1, id: 'light', title: 'Make it light', q: 'How does a machine know what to do?',
    builds: ['An LED circuit', 'A blinking light', 'A traffic light'], stamp: 'Light Maker',
    sessions: [[1, 'First light'], [2, 'Traffic light']],
  },
  {
    n: 2, id: 'sense', title: 'Make it sense', q: 'How does a machine notice the world?',
    builds: ['A button lamp', 'A pedestrian crossing', 'An automatic night light', 'A dimmer'], stamp: 'Sensor Scout',
    sessions: [[3, 'Press to start'], [4, 'Light sensor']],
  },
  {
    n: 3, id: 'move', title: 'Make it move', q: 'How does a machine act on the world?',
    builds: ['An alarm', 'A steering knob', 'A parking sensor', 'A smart bin lid'], stamp: 'Motion Maker',
    sessions: [[5, 'Sound and motion'], [6, 'Distance']],
  },
  {
    n: 4, id: 'problem', title: 'Find a real problem', q: 'What problem is worth solving, and for whom?',
    builds: ['An interview with a real person', 'An idea', 'A first working prototype'], stamp: 'Problem Finder',
    sessions: [[7, 'Find the problem'], [8, 'Prototype and test']],
  },
  {
    n: 5, id: 'show', title: 'Build and show', q: 'Does it work, and can we show it’s ours?',
    builds: ['A finished project', 'A project card', 'A live demo'], stamp: 'Builder',
    sessions: [[9, 'Improve and document'], [10, 'Demo Day']],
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

// Two hours, minute by minute (sessions 2–6).
export const session = [
  [15, 'Warm up', 'Questions from memory, then a real device that uses today’s idea.', 'sticky'],
  [15, 'Watch', 'The instructor builds and codes live, thinking out loud.', 'soft'],
  [10, 'Predict', 'Pairs read the code and vote on what it will do. Then they run it.', 'soft'],
  [20, 'Build 1', 'Every pair gets the first project working.', 'red'],
  [10, 'Break', 'Hands off the kits.', 'line'],
  [30, 'Build 2', 'The second build, then challenges: Mild, Medium or Spicy.', 'red'],
  [10, 'Show', 'Pairs show their work. One tells a bug story: what broke, and how they found it.', 'soft'],
  [10, 'Wrap up', 'Exit ticket, notebook, kit check.', 'sticky'],
];

export const methods = [
  ['Predict it before you run it', 'Students say what the code will do before anyone presses Upload. In a study across 13 UK schools, students taught this way did better on a programming test.', 'Sentance, Waite & Kallia, 2019'],
  ['Two people, one kit', 'One builds, one navigates, and they swap at every new build. Pairs tend to produce better work and learn more.', 'Hanks et al., 2011; Umapathy & Ritzhaupt, 2017'],
  ['Debugging is taught, not guessed', 'Every table has a Debug Detective card with a step-by-step routine. Students taught a routine got better at finding bugs, and more confident.', 'Michaeli & Romeike, 2019'],
  ['Start with a person', 'Before choosing a project, students interview someone. The question at every build is “Who does this help?”', 'Carroll et al., 2010'],
];

export const kit = [
  ['Arduino Uno board', '1'], ['Breadboard, 830 holes', '1'], ['Jumper wires', '40'], ['LEDs in five colours', '10'],
  ['Resistors', '10'], ['Push buttons', '2'], ['Light sensor', '1'], ['Knobs', '2'], ['Buzzer', '1'], ['Servo motor', '1'], ['Distance sensor', '1'],
];
