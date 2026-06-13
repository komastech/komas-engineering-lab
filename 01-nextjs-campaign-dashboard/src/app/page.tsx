import CampaignDashboard from "@/components/CampaignDashboard";
import { mockCampaigns } from "@/data/mockCampaigns";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.header}>
          <p>Komas Demo</p>
          <h1>Campagnes de recouvrement</h1>
        </header>

        <CampaignDashboard initialCampaigns={mockCampaigns} />
      </main>
    </div>
  );
}
