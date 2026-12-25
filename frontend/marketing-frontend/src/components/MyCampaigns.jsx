import { useState, useEffect } from "react";
import API_BASE_URL from "../api";

function MyCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [editCampaign, setEditCampaign] = useState(null);
  const [message, setMessage] = useState("");

  const handleCampaigns = async () => {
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
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Campaign deleted successfully!");
        handleCampaigns();
      } else {
        setMessage(data.message || "Unable to delete campaign.");
      }
    } catch (error) {
      console.log("Error:", error);
      setMessage("Something went wrong while deleting campaign.");
    }
  };

  const handleEdit = (campaign) => {
    setEditCampaign(campaign);
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/campaigns/${editCampaign._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            businessName: editCampaign.businessName,
            productName: editCampaign.productName,
            industry: editCampaign.industry,
            marketingGoals: editCampaign.marketingGoals,
            targetGeography: editCampaign.targetGeography,
            idealCustomers: editCampaign.idealCustomers,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setEditCampaign(null);
        setMessage(data.message || "Campaign updated successfully!");
        handleCampaigns();
      } else {
        setMessage(data.message || "Unable to update campaign.");
      }
    } catch (error) {
      console.log("Error:", error);
      setMessage("Something went wrong while updating campaign.");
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
    <section className="campaigns-page">
      <header className="campaigns-header">
        <p className="campaigns-eyebrow">YOUR WORKSPACE</p>
        <h1>My Campaigns</h1>
        <p>Review and manage your marketing campaigns.</p>
      </header>
      {message && <p className="campaigns-message">{message}</p>}
      {editCampaign && (
        <section className="campaign-edit-panel">
          <h2>Edit Campaign</h2>
          <div className="campaign-edit-fields">
            <input
              type="text"
              aria-label="Business name"
              value={editCampaign.businessName}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  businessName: e.target.value,
                })
              }
            />
            <input
              type="text"
              aria-label="Product name"
              value={editCampaign.productName}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  productName: e.target.value,
                })
              }
            />
            <input
              type="text"
              aria-label="Industry"
              value={editCampaign.industry}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  industry: e.target.value,
                })
              }
            />
            <input
              type="text"
              aria-label="Marketing goals"
              value={editCampaign.marketingGoals}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  marketingGoals: e.target.value,
                })
              }
            />
            <input
              type="text"
              aria-label="Target geography"
              value={editCampaign.targetGeography}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  targetGeography: e.target.value,
                })
              }
            />
            <input
              type="text"
              aria-label="Ideal customers"
              value={editCampaign.idealCustomers}
              onChange={(e) =>
                setEditCampaign({
                  ...editCampaign,
                  idealCustomers: e.target.value,
                })
              }
            />
          </div>
          <button className="campaign-button campaign-button-primary" onClick={handleUpdate}>Save Changes</button>
        </section>
      )}
      {campaigns.length === 0 && (
        <p className="campaigns-empty">No campaigns found. Create your first campaign!</p>
      )}
      <div className="campaigns-grid">
        {campaigns.map((campaign) => (
          <article className="campaign-card" key={campaign._id}>
            <div className="campaign-card-heading">
              <p className="campaigns-eyebrow">CAMPAIGN</p>
              <h2>{campaign.businessName}</h2>
            </div>
            <dl className="campaign-details">
              <div><dt>Product</dt><dd>{campaign.productName}</dd></div>
              <div><dt>Industry</dt><dd>{campaign.industry}</dd></div>
              <div><dt>Marketing goals</dt><dd>{campaign.marketingGoals}</dd></div>
              <div><dt>Target geography</dt><dd>{campaign.targetGeography}</dd></div>
              <div><dt>Ideal customers</dt><dd>{campaign.idealCustomers}</dd></div>
            </dl>
            <div className="campaign-card-actions">
              <button className="campaign-button campaign-button-danger" onClick={() => handleDelete(campaign._id)}>Delete</button>
              <button className="campaign-button campaign-button-primary" onClick={() => handleEdit(campaign)}>Edit</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MyCampaigns;
