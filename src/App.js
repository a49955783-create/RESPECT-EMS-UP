import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import ResultBox from './ResultBox';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [receiver, setReceiver] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const processImage = async () => {
    if (!image) return;
    if (!receiver.trim()) {
      alert('الرجاء منك كتابة المستلم أو نائب');
      return;
    }
    setLoading(true);
    const { data: { text } } = await Tesseract.recognize(image, 'ara+eng');
    let green = [], purple = [], red = [];
    text.split('\n').forEach((line, i) => {
      if (i % 3 === 0) green.push(line);
      else if (i % 3 === 1) purple.push(line);
      else red.push(line);
    });
    const formatted = `
📌 نموذج تحديث سجل مركز العمليات للصحة

🟢 أخضر:
${green.join('\n')}

🟣 بنفسجي:
${purple.join('\n')}

🔴 أحمر:
${red.join('\n')}

المستلم: ${receiver}
    `;
    setResult(formatted);
    setLoading(false);
  };

  const toggleTheme = () => {
    document.body.classList.toggle('dark');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📌 نموذج تحديث سجل مركز العمليات للصحة</h2>
      <input type="file" accept="image/*" onChange={handleImageUpload} />
      <br/><br/>
      <input
        type="text"
        placeholder="اكتب اسم المستلم أو نائب"
        value={receiver}
        onChange={(e) => setReceiver(e.target.value)}
      />
      <br/><br/>
      <button onClick={processImage} disabled={loading}>
        {loading ? 'جار المعالجة...' : 'إعطاء نتيجة نهائية'}
      </button>
      <button onClick={toggleTheme}>تبديل الوضع</button>
      {result && <ResultBox text={result} />}
    </div>
  );
}

export default App;
