export enum CampaignStatus {
  DRAFT = "DRAFT",
  RUNNING = "RUNNING",
  PAUSED = "PAUSED",
  COMPLETED = "COMPLETED",
}

export enum CampaignChannel {
  VOICE = "VOICE",
  SMS = "SMS",
  EMAIL = "EMAIL",
  WHATSAPP = "WHATSAPP",
}

export interface Campaign {
  id: string;
  name: string;
  creditorName: string;
  status: CampaignStatus;
  mainChannel: CampaignChannel;
  createdAt: string;
  totalDebtors: number;
  contactedCount: number;
  promisedToPayCount: number;
  escalatedCount: number;
}
