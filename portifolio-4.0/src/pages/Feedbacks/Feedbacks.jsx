import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import InkButton from '../../components/ui/InkButton/InkButton';
import Feedback from '../../components/sections/Feedback/Feedback';
import FeedbackForm from '../../components/sections/Feedback/FeedbackForm';

export function Feedbacks() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="ea-voltar-projeto mb-8">
        <InkButton onClick={() => navigate('/projetos')}>
          ← Voltar ao portfólio
        </InkButton>
      </div>
      <Feedback limit={3} showAll={true} />
      <FeedbackForm />
    </>
  );
}

export default Feedbacks;
