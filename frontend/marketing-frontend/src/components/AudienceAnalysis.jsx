import { useState, useEffect } from "react";
import API_BASE_URL from "../api";
import CampaignDropdown from "./CampaignDropdown";
import MarkdownResult from "./MarkdownResult";

function AudienceAnalysis() {
  const [campaigns, setCampaigns] = useState([]);
  const [analysis, setAnalysis] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const handleAnalysis = async () => {
    if (!selectedCampaign) {
      setMessage("Please select a campaign first!");
      return;
    }

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/ai/audience-analysis`,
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
        setAnalysis(data.analysis);
        setMessage("");
      } else {
        if (response.status === 503 || response.status === 500) {
          setMessage(
            "AI service is busy right now. Please try again in a few minutes.",
          );
        } else {
          setMessage(data.message || "Unable to generate audience analysis.");
        }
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
    <section className="audience-analysis-page">
      <div className="audience-analysis-card">
        <p className="audience-analysis-eyebrow">INSIGHT STUDIO</p>
        <h1>Audience Analysis</h1>
        <p className="audience-analysis-description">
          Get a clearer picture of the people your campaign is built to reach.
        </p>

        {message && <p className="audience-analysis-message" role="alert">{message}</p>}

        {campaigns.length === 0 && (
          <p className="audience-analysis-empty">
            Please create a campaign first to use Audience Analysis.
          </p>
        )}

        <div className="audience-campaign-field">
          <label htmlFor="audience-campaign-trigger">Choose a campaign</label>
          <p className="audience-campaign-help">Choose which campaign you want the analysis to focus on.</p>
          <CampaignDropdown
            idPrefix="audience-campaign"
            campaigns={campaigns}
            selectedCampaign={selectedCampaign}
            onSelect={setSelectedCampaign}
          />
        </div>

        <button
          className="audience-analyze-button"
          onClick={handleAnalysis}
          disabled={loading}
        >
          {loading ? "Generating..." : "Analyze Audience"}
        </button>
        {loading && <p className="audience-analysis-loading" role="status">Preparing your audience insights...</p>}
      </div>

      {analysis && (
        <section className="audience-result-card" aria-live="polite">
          <p className="audience-analysis-eyebrow">YOUR INSIGHTS</p>
          <h2>Audience Analysis Result</h2>
          <MarkdownResult content={analysis} />
        </section>
      )}
    </section>
  );
}

export default AudienceAnalysis;
