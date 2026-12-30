import React from 'react';

const SectionHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div>
      <h2 className="text-xl font-bold text-text-primary">{title}</h2>

      <p className="mt-1 text-sm text-text-muted">{description}</p>
    </div>
  );
};

export default SectionHeader;
