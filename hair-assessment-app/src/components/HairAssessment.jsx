import { useState } from 'react';

export default function HairAssessment() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ age: '', thinning: '' });

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      
      {step === 1 && (
        <div>
          <h2>Step 1: Your Age</h2>
          <input type="number" name="age" value={data.age} onChange={handleChange} min="0" placeholder="Enter age" style={{ padding: '5px', marginBottom: '20px' }} />
          <div><button onClick={() => setStep(2)} disabled={!data.age}>Next</button></div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Step 2: Hair Thinning</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '15px 0' }}>
            {['Mild', 'Moderate', 'Severe'].map(level => (
              <label key={level}>
                <input type="radio" name="thinning" value={level} checked={data.thinning === level} onChange={handleChange} /> {level}
              </label>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button onClick={() => setStep(1)}>Back</button>
            <button onClick={() => setStep(3)} disabled={!data.thinning}>Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>Step 3: Summary</h2>
          <ul style={{ textAlign: 'left', display: 'inline-block' }}>
            <li><strong>Age:</strong> {data.age}</li>
            <li><strong>Thinning:</strong> {data.thinning}</li>
          </ul>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button onClick={() => setStep(2)}>Back</button>
            <button 
              style={{ backgroundColor: '#4CAF50', color: 'white' }} 
              onClick={(e) => { e.preventDefault(); console.log(JSON.stringify(data, null, 2)); alert("Check console!"); }}
            >Submit</button>
          </div>
        </div>
      )}

    </div>
  );
}