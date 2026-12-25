import { useEffect, useRef, useState } from "react";

function CampaignDropdown({ campaigns, selectedCampaign, onSelect, idPrefix }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedDetails = campaigns.find(
    (campaign) => campaign._id === selectedCampaign,
  );
  const listboxId = `${idPrefix}-listbox`;

  const openDropdown = () => {
    const selectedIndex = campaigns.findIndex(
      (campaign) => campaign._id === selectedCampaign,
    );
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : campaigns.length > 0 ? 0 : -1);
    setIsOpen(true);
  };

  const chooseCampaign = (campaign) => {
    onSelect(campaign._id);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        openDropdown();
      } else if (campaigns.length > 0) {
        setActiveIndex((index) => (index + 1) % campaigns.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openDropdown();
      } else if (campaigns.length > 0) {
        setActiveIndex((index) => (index - 1 + campaigns.length) % campaigns.length);
      }
      return;
    }

    if (isOpen && event.key === "Home" && campaigns.length > 0) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (isOpen && event.key === "End" && campaigns.length > 0) {
      event.preventDefault();
      setActiveIndex(campaigns.length - 1);
      return;
    }

    if (
      isOpen &&
      (event.key === "Enter" || event.key === " ") &&
      campaigns[activeIndex]
    ) {
      event.preventDefault();
      chooseCampaign(campaigns[activeIndex]);
    }
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsidePointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isOpen]);

  return (
    <div className={`campaign-dropdown ${isOpen ? "is-open" : ""}`} ref={dropdownRef}>
      <button
        ref={triggerRef}
        id={`${idPrefix}-trigger`}
        className="campaign-dropdown-trigger"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={isOpen && activeIndex >= 0 ? `${idPrefix}-option-${activeIndex}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : openDropdown())}
        onKeyDown={handleKeyDown}
      >
        <span className="campaign-dropdown-value">
          {selectedDetails ? (
            <>
              <span className="campaign-dropdown-name">{selectedDetails.businessName}</span>
              <span className="campaign-dropdown-product">Product: {selectedDetails.productName}</span>
            </>
          ) : (
            <span className="campaign-dropdown-placeholder">Select a Campaign</span>
          )}
        </span>
        <span className="campaign-dropdown-chevron" aria-hidden="true">⌄</span>
      </button>

      <div
        className="campaign-dropdown-panel"
        id={listboxId}
        role="listbox"
        aria-label="Campaigns"
        aria-hidden={!isOpen}
      >
        {campaigns.length === 0 ? (
          <p className="campaign-dropdown-empty">No campaigns available yet.</p>
        ) : (
          campaigns.map((campaign, index) => {
            const isSelected = campaign._id === selectedCampaign;
            const isActive = index === activeIndex;

            return (
              <div
                id={`${idPrefix}-option-${index}`}
                className={`campaign-dropdown-option ${isSelected ? "is-selected" : ""} ${isActive ? "is-active" : ""}`}
                key={campaign._id}
                role="option"
                aria-selected={isSelected}
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => chooseCampaign(campaign)}
              >
                <span className="campaign-option-copy">
                  <span className="campaign-option-name">{campaign.businessName}</span>
                  <span className="campaign-option-product">Product: {campaign.productName}</span>
                </span>
                <span className="campaign-option-check" aria-hidden="true" />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default CampaignDropdown;
