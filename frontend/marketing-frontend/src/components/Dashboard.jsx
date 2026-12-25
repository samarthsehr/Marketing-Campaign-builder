import { useState, useEffect } from "react";
import API_BASE_URL from "../api";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import CampaignForm from "./CampaignForm";
import MyCampaigns from "./MyCampaigns";
import AudienceAnalysis from "./AudienceAnalysis";
import CampaignGenerator from "./CampaignGenerator";

const dashboardSections = [
  "Dashboard",
  "My Campaigns",
  "Create Campaign",
  "Audience Analysis",
  "Campaign Generator",
];

function Dashboard({ setPage }) {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [totalCampaigns, setTotalCampaigns] = useState(0);
  const [menuOpen, setMenuOpen] = useState(true);

  const userName = localStorage.getItem("userName");

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/campaigns`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setTotalCampaigns(data.length);
        }
      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchCampaigns();
  }, []);

  useEffect(() => {
    window.history.replaceState(
      { ...(window.history.state || {}), dashboardSection: "Dashboard" },
      "",
      window.location.href,
    );

    const handlePopState = (event) => {
      if (dashboardSections.includes(event.state?.dashboardSection)) {
        setActiveSection(event.state.dashboardSection);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateToSection = (section) => {
    if (section === activeSection) return;

    window.history.pushState(
      { ...(window.history.state || {}), dashboardSection: section },
      "",
      window.location.href,
    );
    setActiveSection(section);
  };

  return (
    <div className="dashboard-shell">
      <Navbar setPage={setPage} menuOpen={menuOpen} setMenuOpen={setMenuOpen}>
        <Sidebar
          setActiveSection={navigateToSection}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          showMenuButton={false}
          isMobile
        />
      </Navbar>
      <div className="dashboard-body">
        <Sidebar
          setActiveSection={navigateToSection}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />
        <main className="dashboard-content">
        {activeSection === "Dashboard" && (
          <section className="dashboard-overview">
            <div className="dashboard-welcome">
              <p className="dashboard-eyebrow">YOUR WORKSPACE</p>
              <h1>Welcome, {userName}!</h1>
              <p>Plan smarter campaigns, understand your audience, and track your growth from one workspace.</p>
            </div>

            <div className="dashboard-summary-card">
              <span className="dashboard-summary-icon" aria-hidden="true">01</span>
              <span className="dashboard-summary-label">Total Campaigns</span>
              <strong>{totalCampaigns}</strong>
              <span className="dashboard-summary-note">Campaigns in your workspace</span>
            </div>

            <div className="dashboard-actions">
              <button className="dashboard-action-button" onClick={() => navigateToSection("Create Campaign")}>
              Create New Campaign
            </button>
              <button className="dashboard-action-button dashboard-action-secondary" onClick={() => navigateToSection("My Campaigns")}>
              View My Campaigns
            </button>
            </div>
          </section>
        )}

        {activeSection === "My Campaigns" && <MyCampaigns />}

        {activeSection === "Create Campaign" && <CampaignForm />}

        {activeSection === "Audience Analysis" && <AudienceAnalysis />}

        {activeSection === "Campaign Generator" && <CampaignGenerator />}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
