import React from 'react';

// FIX: Implement and export SVG icons as React components to resolve module errors.

// Used in components/Uploader.tsx
export const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
);

// Icons used in components/Editor.tsx
export const CropIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.875 14.25l-4.5-4.5m0 0l4.5-4.5m-4.5 4.5h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.125 9.75l4.5 4.5m0 0l-4.5 4.5m4.5-4.5h-18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.25v-3.75A1.5 1.5 0 014.5 3h3.75" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 15.75v3.75a1.5 1.5 0 01-1.5 1.5h-3.75" />
    </svg>
);

export const AdjustIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
);

export const TextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3v18M16.5 3v18M3 8.25h18M3 15.75h18" />
    </svg>
);

export const MagicIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104l-1.895 1.895a1.5 1.5 0 00-.424 1.06l-.208 3.127a1.5 1.5 0 001.06 1.637l3.127.208a1.5 1.5 0 001.06-.424l1.895-1.895m-4.755 0l4.755 4.755m-4.755-4.755L5.25 7.859M9.75 3.104L14.505.25m-4.755 2.854l-2.854 4.755" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 8.896l-1.895 1.895a1.5 1.5 0 00-.424 1.06l-.208 3.127a1.5 1.5 0 001.06 1.637l3.127.208a1.5 1.5 0 001.06-.424l1.895-1.895m-4.755 0l4.755 4.755m-4.755-4.755l-4.755-4.755" />
    </svg>
);

export const EraseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.828 2.25c-.916 0-1.699.663-1.948 1.574L6.11 15.586a1.948 1.948 0 001.948 2.414h3.784a1.948 1.948 0 001.948-2.414l-3.77-11.762a1.948 1.948 0 00-1.948-1.574zM12 21.75a2.25 2.25 0 002.25-2.25v-.328a2.25 2.25 0 00-2.25-2.25h0a2.25 2.25 0 00-2.25 2.25v.328a2.25 2.25 0 002.25 2.25z" />
    </svg>
);

// New Icons for AI Tools
export const EnhanceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM18 15.75l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 18l-1.035.259a3.375 3.375 0 00-2.456 2.456L18 21.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 18l1.035-.259a3.375 3.375 0 002.456-2.456z" />
    </svg>
);

export const BackgroundRemovalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 10-4.5 4.5" opacity="0.4"/>
   </svg>
);

export const ColorizeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385m5.043.025a15.998 15.998 0 001.622-3.385m3.388 1.62a15.998 15.998 0 00-1.622 3.385m-5.043-.025a15.998 15.998 0 01-3.388 1.622m5.043.025a15.998 15.998 0 013.388 1.622m-1.623-8.475a3 3 0 00-4.242-4.242" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.375a3.375 3.375 0 00-3.375 3.375c0 1.86 1.515 3.375 3.375 3.375s3.375-1.515 3.375-3.375c0-1.86-1.515-3.375-3.375-3.375z" opacity="0.4"/>
    </svg>
);