import JoinForm from '../../components/JoinForm';

export const metadata = { title: 'Contact', description: 'Write to Wonder to Build at Impact Hub Duhok.' };

export default function Contact() {
  return <section className="join"><JoinForm start="other" /></section>;
}
