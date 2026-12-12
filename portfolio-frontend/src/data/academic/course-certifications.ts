export type CourseCertification = {
  title: string
  program: string
  offeredBy: string
  signatory: string
  completedDate: string
  pdfHref: string
}

export const courseCertifications: CourseCertification[] = [
  {
    title: "Introduction to Data Science",
    program: "Cisco Networking Academy",
    offeredBy: "Networking Academy",
    signatory: "Lynn Bloomer, Director · Cisco Networking Academy",
    completedDate: "16 Oct 2025",
    pdfHref: "/certificates/introduction-to-data-science.pdf",
  },
  {
    title: "Ethical Hacker",
    program: "Cisco Networking Academy",
    offeredBy: "Networking Academy",
    signatory: "Lynn Bloomer, Director · Cisco Networking Academy",
    completedDate: "15 Sep 2025",
    pdfHref: "/certificates/ethical-hacker.pdf",
  },
  {
    title: "Cyber Threat Management",
    program: "Cisco Networking Academy",
    offeredBy: "Gordon College",
    signatory: "Paul Vincent Corsina, Instructor · Gordon College",
    completedDate: "01 Sep 2025",
    pdfHref: "/certificates/cyber-threat-management.pdf",
  },
]
