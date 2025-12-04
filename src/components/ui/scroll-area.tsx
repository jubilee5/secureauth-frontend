import React from "react";

export const ScrollArea: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className = "" }) => {
  return (
    <div className={`overflow-auto ${className}`} style={{ WebkitOverflowScrolling: 'touch' }}>
      {children}
    </div>
  );
};
