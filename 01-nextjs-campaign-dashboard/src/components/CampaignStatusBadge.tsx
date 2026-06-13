import { CampaignStatus } from "@/types/campaign";
import styles from "./CampaignStatusBadge.module.css";

interface CampaignStatusBadgeProps {
  status: CampaignStatus;
}

export default function CampaignStatusBadge({
  status,
}: CampaignStatusBadgeProps) {
  let label: string;
  let statusClassName: string;

  switch (status) {
    case CampaignStatus.DRAFT:
      label = "Brouillon";
      statusClassName = styles.draft;
      break;
    case CampaignStatus.RUNNING:
      label = "En cours";
      statusClassName = styles.running;
      break;
    case CampaignStatus.PAUSED:
      label = "En pause";
      statusClassName = styles.paused;
      break;
    case CampaignStatus.COMPLETED:
      label = "Terminée";
      statusClassName = styles.completed;
      break;
  }

  return (
    <span className={`${styles.badge} ${statusClassName}`}>
      {label}
    </span>
  );
}
