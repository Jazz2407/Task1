import HairAssessment from './components/HairAssessment';
import './App.css';

function App() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Hair Assessment Clinic</h1>
      <p>Please fill out the form below so we can better understand your needs.</p>
      
      {/* This renders your 3-step form */}
      <HairAssessment />
    </div>
  );
}

export default App;