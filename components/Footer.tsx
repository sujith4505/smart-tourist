import React from 'react';

interface FooterProps {
  t: {
    footerRights: string;
    govtOfIndia: string;
    footerNote: string;
  }
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-transparent border-t border-gray-700 mt-8">
      <div className="container mx-auto px-4 py-5 text-center text-gray-400 text-sm">
        <p>{t.footerRights.replace('{year}', new Date().getFullYear().toString())}</p>
        <p className="mt-1">
          {t.govtOfIndia}
          <span className="mx-2">•</span>
          {t.footerNote}
        </p>
      </div>
    </footer>
  );
};

export default Footer;