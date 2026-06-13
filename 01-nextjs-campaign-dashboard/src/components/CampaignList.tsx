import { Campaign } from "@/types/campaign";
import CampaignStatusBadge from "./CampaignStatusBadge";
import styles from "./CampaignList.module.css";

interface CampaignListProps {
  campaigns: Campaign[];
}

export default function CampaignList({ campaigns }: CampaignListProps) {
  return (
    <ul className={styles.list}>
      {campaigns.map((campaign) => (
        <li className={styles.item} key={campaign.id}>
          <div className={styles.heading}>
            <div>
              <h2>{campaign.name}</h2>
              <p>{campaign.creditorName}</p>
            </div>
            <CampaignStatusBadge status={campaign.status} />
          </div>

          <dl className={styles.details}>
            <div>
              <dt>Canal principal</dt>
              <dd>{campaign.mainChannel}</dd>
            </div>
            <div>
              <dt>Débiteurs</dt>
              <dd>{campaign.totalDebtors}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
