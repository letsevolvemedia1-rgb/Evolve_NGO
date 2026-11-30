export interface SelectedStudent {
  /** Unique serial/list number (auto-numbered sequentially in the UI if needed, kept explicit for clarity) */
  serialNumber: number;
  /** Student's full name (NO phone, email, roll number, or sensitive info) */
  name: string;
  /** College / Institution name */
  institution: string;
}

export const HERITAGE_WALK_CONTACT_EMAIL = "letsevolve.official@gmail.com";

/** Toggle to reopen/close online registrations cleanly without deleting form logic. */
export const HERITAGE_WALK_REGISTRATION_OPEN: boolean = false;

/**
 * ============================================================================
 * SELECTED STUDENTS LIST — HERITAGE WALK 2026
 * ============================================================================
 * Confirmed selected candidates for Heritage Walk – South India Tour 2026.
 * The total selected count, institution filter dropdown, search directory,
 * pagination, and downloadable PDF all update automatically from this array.
 *
 * IMPORTANT: Only include public display fields (serialNumber, name, institution).
 * Do NOT add phone numbers, email addresses, roll numbers, or application IDs.
 */
export const SELECTED_STUDENTS: SelectedStudent[] = [
  { serialNumber: 1, name: "Anshul Yadav", institution: "IIT BHU" },
  { serialNumber: 2, name: "Vaibhav Mishra", institution: "IIT BHU" },
  { serialNumber: 3, name: "Aditya Mishra", institution: "IIT BHU" },
  { serialNumber: 4, name: "Yash Agarwal", institution: "IIT BHU" },
  { serialNumber: 5, name: "Piyush Singh", institution: "IIT BHU" },
  { serialNumber: 6, name: "Aman Tiwari", institution: "IIT BHU" },
  { serialNumber: 7, name: "Srinivas", institution: "IIT BHU" },
  { serialNumber: 8, name: "Nilesh Kumar", institution: "IIT BHU" },
  { serialNumber: 9, name: "Ayush Singh", institution: "IIT BHU" },
  { serialNumber: 10, name: "Mayank Verma", institution: "IIT BHU" },
  { serialNumber: 11, name: "Abhay Vishwakarma", institution: "HBTU Kanpur" },
  { serialNumber: 12, name: "Anand Kumar", institution: "HBTU Kanpur" },
  { serialNumber: 13, name: "Gaurav Sharma", institution: "HBTU Kanpur" },
  { serialNumber: 14, name: "Hariom Singh", institution: "HBTU Kanpur" },
  { serialNumber: 15, name: "Shourya Madeshia", institution: "HBTU Kanpur" },
  { serialNumber: 16, name: "Dev Pratap", institution: "HBTU Kanpur" },
  { serialNumber: 17, name: "Tushar Bansal", institution: "HBTU Kanpur" },
  { serialNumber: 18, name: "Jaideep Singh", institution: "HBTU Kanpur" },
  { serialNumber: 19, name: "Suryansh Kesharwani", institution: "HBTU Kanpur" },
  { serialNumber: 20, name: "Alek Kumar", institution: "HBTU Kanpur" },
  { serialNumber: 21, name: "Abhiyansh Saxena", institution: "IIT Guwahati" },
  { serialNumber: 22, name: "Shivam Saraswat", institution: "IIT Guwahati" },
  { serialNumber: 23, name: "Srijith", institution: "IIT Guwahati" },
  { serialNumber: 24, name: "Yogesh Sharma", institution: "IIT Guwahati" },
  { serialNumber: 25, name: "Mangesh Kumar", institution: "IIT Guwahati" },
  { serialNumber: 26, name: "Hrishikesh", institution: "IIT Guwahati" },
  { serialNumber: 27, name: "Rishi Kumar", institution: "IIT Guwahati" },
  { serialNumber: 28, name: "Pawan Yadav", institution: "IIT Guwahati" },
  { serialNumber: 29, name: "Akash Singh", institution: "KNIT Sultanpur" },
  { serialNumber: 30, name: "Nitesh Shrivas", institution: "KNIT Sultanpur" },
  { serialNumber: 31, name: "Lavkush Verma", institution: "KNIT Sultanpur" },
  { serialNumber: 32, name: "Vipin Tiwari", institution: "KNIT Sultanpur" },
  { serialNumber: 33, name: "Prateek Singh", institution: "KNIT Sultanpur" },
  { serialNumber: 34, name: "Utkarsh Upadhyaya", institution: "KNIT Sultanpur" },
  { serialNumber: 35, name: "Shiva Kushwaha", institution: "KNIT Sultanpur" },
];

export interface NextStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export const SELECTED_NEXT_STEPS: NextStepItem[] = [
  {
    stepNumber: "Step 1",
    title: "Individual Selection Email",
    description:
      "Every selected candidate will receive an individual selection email at their registered email address.",
  },
  {
    stepNumber: "Step 2",
    title: "Review Tour Details",
    description:
      "The email will contain the detailed tour itinerary, travel information and participant guidelines.",
  },
  {
    stepNumber: "Step 3",
    title: "Confirm Participation",
    description:
      "Selected students must confirm their availability and complete the required participation formalities within the specified deadline.",
  },
  {
    stepNumber: "Step 4",
    title: "Final Instructions",
    description:
      "The coordination team will share further information regarding reporting location, travel arrangements and other important instructions.",
  },
];

export interface HeritageWalkFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERITAGE_WALK_FAQS: HeritageWalkFaqItem[] = [
  {
    id: "selection-confirmation",
    question: "How will I receive my selection confirmation?",
    answer:
      "Every selected candidate will receive an individual selection email at their registered email address along with confirmation instructions.",
  },
  {
    id: "detailed-itinerary",
    question: "Where can I find the detailed itinerary?",
    answer:
      "The detailed tour itinerary, travel information, and participant guidelines will be shared inside your individual selection email.",
  },
  {
    id: "confirm-participation",
    question: "How do I confirm my participation?",
    answer:
      "Selected candidates must confirm their availability and complete the required participation formalities within the deadline specified in the selection email.",
  },
  {
    id: "missing-email",
    question: "What happens if I do not receive the selection email?",
    answer:
      "Please check your registered email inbox as well as your spam or junk folder. If you still cannot find the email, contact the coordination team at letsevolve.official@gmail.com.",
  },
  {
    id: "travel-accommodation",
    question: "Will additional travel and accommodation instructions be shared?",
    answer:
      "Yes. Once participation is confirmed, the coordination team will share further instructions regarding reporting location, travel arrangements, and other important details.",
  },
  {
    id: "contact-queries",
    question: "Whom should I contact for any queries?",
    answer:
      "For any queries, please contact the Evolve Sangh Foundation Heritage Walk coordination team at letsevolve.official@gmail.com.",
  },
];
