export const fadeUpContainer = { 
  hidden: {}, 
  show: { 
    transition: { 
      staggerChildren: 0.08 
    } 
  } 
};

export const fadeUpItem = { 
  hidden: { 
    opacity: 0, 
    y: 12 
  }, 
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.55, 
      ease: [0.22, 0.9, 0.26, 1] 
    } 
  } 
};

export const fadeIn = { 
  hidden: { 
    opacity: 0 
  }, 
  show: { 
    opacity: 1, 
    transition: { 
      duration: 0.45 
    } 
  } 
};

export const modalZoom = { 
  hidden: { 
    opacity: 0, 
    scale: 0.96 
  }, 
  show: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      duration: 0.18 
    } 
  } 
}; 