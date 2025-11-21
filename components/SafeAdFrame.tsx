import React, { useEffect, useRef } from 'react';

interface SafeAdFrameProps {
  htmlContent: string;
  height: number;
  width?: number | string;
  title: string;
}

export const SafeAdFrame: React.FC<SafeAdFrameProps> = ({ htmlContent, height, width = '100%', title }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    // Reset the iframe content
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; overflow: hidden; background: transparent; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);
    doc.close();
  }, [htmlContent]);

  return (
    <div className="flex justify-center items-center my-4 overflow-hidden bg-gray-800/50 rounded-lg">
      <iframe
        ref={iframeRef}
        title={title}
        style={{ 
          width: width, 
          height: `${height}px`, 
          border: 'none',
          overflow: 'hidden'
        }}
        scrolling="no"
      />
    </div>
  );
};