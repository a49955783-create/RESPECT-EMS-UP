import React from 'react';

function ResultBox({ text }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert('تم نسخ النتيجة النهائية');
  };

  return (
    <div style={{ marginTop: 20 }}>
      <textarea readOnly value={text}></textarea>
      <br/>
      <button onClick={copyToClipboard}>نسخ النتيجة</button>
    </div>
  );
}

export default ResultBox;
