import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  hover?: boolean;
  icon?: ReactNode;
}

export default function Card({ title, children, className = '', hover = true, icon }: CardProps) {
  return (
    <div
      className={`bg-white border border-ds-borderGray rounded-lg p-6 shadow-sm ${
        hover ? 'card-hover' : ''
      } ${className}`}
    >
      {icon && (
        <div className="w-12 h-12 bg-ds-lightGray rounded-lg flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="text-lg font-semibold text-primary mb-3">{title}</h3>
      )}
      <div className="text-ds-textGray text-sm leading-relaxed">{children}</div>
    </div>
  );
}
