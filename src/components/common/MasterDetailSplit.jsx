import React from 'react';

export default function MasterDetailSplit({
  sectionTitle,
  items,
  selectedId,
  onSelect,
  renderListItem,
  renderDetail,
}) {
  const selectedItem = items.find((item) => item.id === selectedId) || items[0] || null;

  return (
    <section className="split-panel-card" aria-label={sectionTitle}>
      <div className="split-sidebar">
        <div className="split-sidebar-header">{sectionTitle}</div>
        <div className="split-list-scroll" role="tablist" aria-label={`${sectionTitle} list`}>
          {items.map((item) => {
            const isSelected = selectedItem && item.id === selectedItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`split-item-btn${isSelected ? ' selected' : ''}`}
                onClick={() => onSelect(item.id)}
              >
                {renderListItem(item, isSelected)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="split-detail-pane" role="tabpanel">
        {selectedItem ? (
          renderDetail(selectedItem)
        ) : (
          <p style={{ color: 'var(--text-secondary)' }}>No items available.</p>
        )}
      </div>
    </section>
  );
}
