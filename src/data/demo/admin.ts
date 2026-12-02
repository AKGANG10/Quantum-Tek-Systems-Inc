/** SAMPLE DATA for the admin demo only. Not connected to a database. Not real people. */
export const demoInquiries = [
  { id: "S-003", name: "Sample Person C", subject: "Request a consultation", received: "Sample date", status: "new" },
  { id: "S-002", name: "Sample Person B", subject: "Discuss a project", received: "Sample date", status: "open" },
  { id: "S-001", name: "Sample Person A", subject: "General question", received: "Sample date", status: "done" },
] as const;

export const demoApplications = [
  { id: "A-002", name: "Sample Applicant B", subject: "Sample role", received: "Sample date", status: "new" },
  { id: "A-001", name: "Sample Applicant A", subject: "Sample role", received: "Sample date", status: "open" },
] as const;
