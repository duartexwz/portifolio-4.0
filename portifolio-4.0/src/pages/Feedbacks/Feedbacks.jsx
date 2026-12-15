import Navbar from '../../components/layout/Navbar/Navbar';
import Feedback from '../../components/sections/Feedback/Feedback';

export function Feedbacks() {
  return (
    <>
      <Navbar />
      <Feedback limit={3} showAll={true} />
    </>
  );
}

export default Feedbacks;
