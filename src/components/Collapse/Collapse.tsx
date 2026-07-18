import { useState } from 'react';
import type { ReactNode } from 'react';

interface CollapseProps {
  collapsedLabel?: string;
  expandedLabel?: string;
  children: ReactNode;
}

const DEFAULT_COLLAPSED_LABEL = 'Развернуть';
const DEFAULT_EXPANDED_LABEL = 'Свернуть';

/** Аналог Bootstrap Collapse: кнопка переключает видимость children с CSS-анимацией высоты */
function Collapse({
  collapsedLabel = DEFAULT_COLLAPSED_LABEL,
  expandedLabel = DEFAULT_EXPANDED_LABEL,
  children,
}: CollapseProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      <button
        type="button"
        className={`btn ${isExpanded ? 'btn-danger' : 'btn-primary'}`}
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
      >
        {isExpanded ? expandedLabel : collapsedLabel}
      </button>
      <div className={`collapse-wrapper${isExpanded ? ' collapse-wrapper--expanded' : ''}`}>
        <div className="collapse-inner">
          <div className="collapse-content">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default Collapse;
