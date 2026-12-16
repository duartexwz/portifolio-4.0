import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Feedback from '../../components/sections/Feedback/Feedback';
import FeedbackForm from '../../components/sections/Feedback/FeedbackForm';
import Footer from '../../components/sections/Footer/Footer';

export function Feedbacks() {
  return (
    <>
      <Navbar />
      <div className="ea-wrap pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-ea-mono text-xs uppercase tracking-wider text-ea-muted hover:text-ea-accent transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Voltar ao início</span>
        </Link>
      </div>
      <Feedback limit={3} showAll={true} />
      <FeedbackForm />
      <Footer />
    </>
  );
}

export default Feedbacks;
