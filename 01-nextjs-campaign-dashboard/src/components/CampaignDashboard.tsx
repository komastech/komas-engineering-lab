"use client";

import { useState } from "react";
import { Campaign } from "@/types/campaign";
import CampaignForm from "./CampaignForm";
import CampaignList from "./CampaignList";
import styles from "./CampaignDashboard.module.css";

interface CampaignDashboardProps {
  initialCampaigns: Campaign[];
}

export default function CampaignDashboard({
  initialCampaigns,
}: CampaignDashboardProps) {
  const [campaigns, setCampaigns] = useState(initialCampaigns);

  function addCampaign(campaign: Campaign) {
    setCampaigns((currentCampaigns) => [campaign, ...currentCampaigns]);
  }

  return (
    <>
      <p className={styles.count}>{campaigns.length} campagnes enregistrées</p>
      <CampaignForm onCreateCampaign={addCampaign} />
      <CampaignList campaigns={campaigns} />
    </>
  );
}
