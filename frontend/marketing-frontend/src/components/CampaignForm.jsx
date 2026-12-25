import { useState } from "react";
import API_BASE_URL from "../api";

function CampaignForm() {
  const [formData, setFormData] = useState({
    businessName: "",
    productName: "",
    industry: "",
    marketingGoals: "",
    targetGeography: "",
    idealCustomers: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    for (let key in formData) {
      if (!formData[key].trim()) {
        setMessage("Please fill all the fields!");
        setMessageType("error");
        return;
      }
    }

    if (
      formData.businessName.trim().length < 2 ||
      formData.productName.trim().length < 2
    ) {
      setMessage(
        "Business name and product name must be at least 2 characters.",
      );
      setMessageType("error");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/sam`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || "Campaign created successfully!");
        setMessageType("success");

        setFormData({
          businessName: "",
          productName: "",
          industry: "",
          marketingGoals: "",
          targetGeography: "",
          idealCustomers: "",
        });
      } else {
        setMessage(data.message || "Unable to create the campaign.");
        setMessageType("error");
      }
    } catch (error) {
      console.log("Error:", error);
      setMessage("Something went wrong while creating the campaign.");
      setMessageType("error");
    }
  };

  return (
    <section className="campaign-form-page">
      <div className="campaign-form-card">
        <p className="campaign-form-eyebrow">CAMPAIGN SETUP</p>
        <h1>Create New Campaign</h1>
        <p className="campaign-form-intro">Add a few details to shape your next marketing campaign.</p>
        {message && <p className={`campaign-form-message ${messageType}`} role="status">{message}</p>}

        <form className="campaign-form" onSubmit={handleSubmit}>
        <div className="campaign-form-field">
          <label htmlFor="campaign-business-name">Business Name</label>
          <input
            id="campaign-business-name"
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
          />
        </div>

        <div className="campaign-form-field">
          <label htmlFor="campaign-product-name">Product Name</label>
          <input
            id="campaign-product-name"
            type="text"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
          />
        </div>

        <div className="campaign-form-field">
          <label htmlFor="campaign-industry">Industry</label>
          <input
            id="campaign-industry"
            type="text"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
          />
        </div>

        <div className="campaign-form-field">
          <label htmlFor="campaign-marketing-goals">Marketing Goals</label>
          <input
            id="campaign-marketing-goals"
            type="text"
            name="marketingGoals"
            value={formData.marketingGoals}
            onChange={handleChange}
          />
        </div>

        <div className="campaign-form-field">
          <label htmlFor="campaign-target-geography">Target Geography</label>
          <input
            id="campaign-target-geography"
            type="text"
            name="targetGeography"
            value={formData.targetGeography}
            onChange={handleChange}
          />
        </div>

        <div className="campaign-form-field">
          <label htmlFor="campaign-ideal-customers">Ideal Customers</label>
          <input
            id="campaign-ideal-customers"
            type="text"
            name="idealCustomers"
            value={formData.idealCustomers}
            onChange={handleChange}
          />
        </div>

        <button className="campaign-form-submit" type="submit">Create Campaign</button>
        </form>
      </div>
    </section>
  );
}

export default CampaignForm;
