import { Download, FileText, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';

const STORAGE_KEY = 'cvPromptDismissed';

export default function CvPrompt() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    localStorage.setItem(STORAGE_KEY, '1');
  }

  if (!visible) return null;

  return (
    <div className="cvPrompt" role="status">
      <button className="cvPromptClose" onClick={dismiss} aria-label="Dismiss">
        <X size={16} />
      </button>
      <div className="cvPromptIcon">
        <FileText size={20} />
      </div>
      <div>
        <p className="cvPromptTitle">Want the quick version?</p>
        <p className="cvPromptText">Grab a copy of my resume before you go.</p>
      </div>
      <a className="cvPromptBtn" href={profile.resumeUrl} download onClick={dismiss}>
        <Download size={16} /> Download CV
      </a>
    </div>
  );
}
