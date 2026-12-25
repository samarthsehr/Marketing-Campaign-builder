import { useState, useEffect } from "react";
import API_BASE_URL from "../api";
import CampaignDropdown from "./CampaignDropdown";
import MarkdownResult from "./MarkdownResult";

function CampaignGenerator() {
  const [campaigns, setCampaigns] = useState([]);
  const [strategy, setStrategy] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleGenerate = async () => {
    if (!selectedCampaign) {
      setMessage("Please select a campaign first!");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/ai/campaign-generator`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            campaignId: selectedCampaign,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setStrategy(data.campaignStrategy);
        setMessage("");
      } else if (response.status === 503 || response.status === 500) {
        setMessage("AI service is busy right now. Please try again in a few minutes.");
      } else {
        setMessage(data.message || "Unable to generate campaign.");
      }
    } catch (error) {
      console.log("Error:", error);
      setMessage("AI service is busy right now. Please try again in a few minutes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadCampaigns() {
      try {
        const response = await fetch(`${API_BASE_URL}/campaigns`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setCampaigns(data);
          setMessage("");
        } else {
          setMessage(data.message || "Unable to load campaigns.");
        }
      } catch (error) {
        console.log("Error:", error);
        setMessage("Something went wrong while loading campaigns.");
      }
    }

    loadCampaigns();
  }, []);

  return (
    <section className="campaign-generator-page">
      <div className="campaign-generator-card">
        <p className="audience-analysis-eyebrow">STRATEGY STUDIO</p>
        <h1>AI Campaign Generator</h1>
        <p className="audience-analysis-description campaign-generator-description">
          Turn your campaign details into a practical marketing strategy.
        </p>

        {message && <p className="audience-analysis-message" role="alert">{message}</p>}

        {campaigns.length === 0 && (
          <p className="audience-analysis-empty">
            Please create a campaign first to generate a strategy.
          </p>
        )}

        <div className="audience-campaign-field">
          <label htmlFor="generator-campaign-trigger">Choose a campaign</label>
          <p className="audience-campaign-help">Pick the campaign you want the strategy to focus on.</p>
          <CampaignDropdown
            idPrefix="generator-campaign"
            campaigns={campaigns}
            selectedCampaign={selectedCampaign}
            onSelect={setSelectedCampaign}
          />
        </div>

        <button
          className="audience-analyze-button"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating strategy..." : "Generate Campaign"}
        </button>
        {loading && <p className="audience-analysis-loading" role="status">Building your campaign strategy...</p>}
      </div>

      {strategy && (
        <section className="audience-result-card" aria-live="polite">
          <p className="audience-analysis-eyebrow">YOUR STRATEGY</p>
          <h2>Generated Campaign Strategy</h2>
          <MarkdownResult content={strategy} />
        </section>
      )}
    </section>
  );
}

export default CampaignGenerator;
