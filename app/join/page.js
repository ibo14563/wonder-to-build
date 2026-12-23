import JoinForm from '../../components/JoinForm';

export const metadata = { title: 'Join', description: 'Register interest in the ten-week course, ask a parent’s question, request a school workshop, or volunteer.' };

export default function Join() {
  return (
    <section className="join">
      {['student', 'parent', 'school', 'help', 'partner', 'other'].map((i) => <span key={i} id={i} className="anchor" />)}
      <JoinForm />
    </section>
  );
}
