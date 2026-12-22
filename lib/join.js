import { cohort, site } from './site';

// What each visitor sees on the Join page. "To be confirmed" is honest: replace it when you know.
export const visitors = {
  student: {
    tab: 'I’m a student', pic: 'join', title: 'Interested in the course?', lead: 'Tell us a little about you. Sending this doesn’t reserve a place yet. It means we’ll write to you first.',
    facts: [['Starts', `${cohort.start}, for ${cohort.weeks} weeks`], ['Place', cohort.place], ['Ages', cohort.ages], ['Bring', 'Your questions. Kits are provided, one for each pair.'], ['Days, times, fee and laptops', 'To be confirmed']],
    extra: 'Your age and grade', ask: 'What would you like to build? It’s fine if you don’t know yet.', send: 'Register my interest',
    note: 'If you’re under 18, ask a parent or guardian before you send this.',
  },
  parent: {
    tab: 'I’m a parent', pic: 'join', title: 'Questions before you say yes?', lead: 'Ask us anything. We’d rather answer ten questions now than leave you guessing.',
    facts: [['Course', `${cohort.start}, ${cohort.weeks} weeks, ages ${cohort.ages}`], ['Place', cohort.place], ['Instructor', 'Ibrahim Hama Ahmed, engineering student at the American University of Kurdistan'], ['Language', 'Simple English. Students can talk with their partner in Kurdish or Arabic.'], ['Safety', 'Every kit runs on 5 volts from a laptop. We photograph faces only with your permission.'], ['Days, times, fee and laptops', 'To be confirmed']],
    extra: 'Your child’s age', ask: 'What would you like to know?', send: 'Ask about the course',
  },
  school: {
    tab: 'I’m from a school', pic: 'day', title: 'Bring a Spark Workshop to your school.', lead: 'Your students make their first circuit and write their first code, on screen.',
    facts: [['Price', 'Free'], ['Time', 'About three and a half hours'], ['You provide', 'A room with a projector and internet, and a laptop or tablet for each pair'], ['We bring', 'The instructor, the lesson and the simulator'], ['Dates', 'We’ll agree one with you'], ['Want longer?', 'Ask about the five-day Maker Camp']],
    extra: 'School name and city', ask: 'How many students, and which grades? Do they have computers or tablets?', send: 'Request a workshop',
  },
  help: {
    tab: 'I want to help', pic: 'help', title: 'Help a table get unstuck.', lead: 'You don’t need to teach. You need to ask good questions and enjoy it when things break.',
    facts: [['In a session', 'Help pairs find their own mistakes, two hours at a time'], ['From anywhere', 'Tell a class how you got into your field, on a video call'], ['Good to have', 'Some electronics, coding or teaching'], ['You get', 'A certificate, and a room full of first inventions']],
    extra: 'What you do, and where you’re based', ask: 'How would you like to help?', send: 'Offer my help',
  },
  other: {
    tab: 'Something else', pic: 'week', title: 'Write to us.', lead: 'Press, partners, or just curious: we read everything.',
    facts: [['Our office', site.place]],
    extra: 'Organization (optional)', ask: 'What’s on your mind?', send: 'Send message',
  },
};
