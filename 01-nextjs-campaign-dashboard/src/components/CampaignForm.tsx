"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import {
  Campaign,
  CampaignChannel,
  CampaignStatus,
} from "@/types/campaign";
import styles from "./CampaignForm.module.css";

interface CampaignFormProps {
  onCreateCampaign: (campaign: Campaign) => void;
}

export default function CampaignForm({
  onCreateCampaign,
}: CampaignFormProps) {
  const [name, setName] = useState("");
  const [creditorName, setCreditorName] = useState("");
  const [mainChannel, setMainChannel] = useState(CampaignChannel.VOICE);
  const [totalDebtors, setTotalDebtors] = useState(1);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const campaign: Campaign = {
      id: crypto.randomUUID(),
      name,
      creditorName,
      status: CampaignStatus.DRAFT,
      mainChannel,
      createdAt: new Date().toISOString().slice(0, 10),
      totalDebtors,
      contactedCount: 0,
      promisedToPayCount: 0,
      escalatedCount: 0,
    };

    onCreateCampaign(campaign);

    setName("");
    setCreditorName("");
    setMainChannel(CampaignChannel.VOICE);
    setTotalDebtors(1);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Créer une campagne</h2>

      <div className={styles.fields}>
        <label>
          Nom de la campagne
          <input
            required
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label>
          Créancier
          <input
            required
            type="text"
            value={creditorName}
            onChange={(event) => setCreditorName(event.target.value)}
          />
        </label>

        <label>
          Canal principal
          <select
            value={mainChannel}
            onChange={(event) =>
              setMainChannel(event.target.value as CampaignChannel)
            }
          >
            {Object.values(CampaignChannel).map((channel) => (
              <option key={channel} value={channel}>
                {channel}
              </option>
            ))}
          </select>
        </label>

        <label>
          Nombre de débiteurs
          <input
            min="1"
            required
            type="number"
            value={totalDebtors}
            onChange={(event) => setTotalDebtors(Number(event.target.value))}
          />
        </label>
      </div>

      <button type="submit">Ajouter la campagne</button>
    </form>
  );
}
