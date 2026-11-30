export const SUBMISSION_STATUS_VALUES = ["NEW", "IN_REVIEW", "CLOSED", "SPAM"] as const;
export type SubmissionStatus = (typeof SUBMISSION_STATUS_VALUES)[number];

export const DONATION_STATUS_VALUES = [
  "INTENT",
  "CONTACTED",
  "RECEIPT_PENDING",
  "COMPLETED",
  "CANCELLED",
] as const;
export type DonationStatus = (typeof DONATION_STATUS_VALUES)[number];

export const INQUIRY_TYPE_VALUES = [
  "VOLUNTEER",
  "INTERNSHIP",
  "CORPORATE",
  "DONATION",
  "OTHER",
] as const;
export type InquiryType = (typeof INQUIRY_TYPE_VALUES)[number];

export type ContactRow = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  phone: string;
  email: string;
  message: string;
  sourcePage: string;
  status: SubmissionStatus;
};

export type InquiryRow = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  message: string | null;
  sourcePage: string;
  status: SubmissionStatus;
};

export type DonationRow = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  campaignId: string | null;
  campaignLabel: string | null;
  donorName: string;
  email: string;
  phone: string;
  amountInr: number;
  dateOfBirth: Date | null;
  panNumber: string | null;
  country: string;
  state: string | null;
  city: string | null;
  address: string | null;
  pincode: string | null;
  consentToContact: boolean;
  sourcePage: string;
  notes: string | null;
  status: DonationStatus;
  campaign: {
    title: string;
    causeCode: string;
    slug: string;
  } | null;
};
