import React from 'react';
import YARL from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
}

interface LightboxProps {
  open: boolean;
  index: number;
  slides: LightboxSlide[];
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ open, index, slides, onClose }) => {
  if (!slides.length) return null;

  return (
    <YARL
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      styles={{
        container: { backgroundColor: 'rgba(9, 27, 44, 0.94)' },
      }}
    />
  );
};
