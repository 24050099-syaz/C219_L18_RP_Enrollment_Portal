const diplomas = [
  {
    name: "Information Technology",
    id: "r47-it",
    description: "Covers software development, cloud computing, data, and IT systems used in industry.",
    modules: [
      {
        name: "Programming Fundamentals II",
        id: "C210",
        desc: "Learn basic programming concepts using Python and problem-solving techniques.",
        lecturer: { name: "Annie", role: "Lecturer" }
      },
      {
        name: "Web Application Development",
        id: "C219",
        desc: "Develop dynamic web applications using HTML, CSS, JavaScript, and React.",
        lecturer: { name: "Chua Swee Kwang", role: "Lecturer" }
      },
      {
        name: "UI/UX Design for Apps",
        id: "C218",
        desc: "Students will be equipped with knowledge in User Experience (UX) design in areas such as requirement gathering, creating and analysis of the User Interfaces (UI) in this module.",
        lecturer: { name: "Azhar Kamar", role: "Lecturer" }
      },
      {
        name: "Database Systems",
        id: "C207",
        desc: "Design and manage relational databases using SQL and MySQL.",
        lecturer: { name: "Jo Lee", role: "Lecturer" }
      },
      {
        name: "Software Testing and Analytics",
        id: "C339",
        desc: "This module focuses on the post-development phase of application development, introducing students to key software testing strategies that ensure application quality, reliability, and user satisfaction. Learners will gain hands-on experience in conducting targeted group deployments to support user acceptance testing, as well as managing bug reporting and tracking processes effectively. The module also explores the use of analytics to monitor application performance after deployment and to inform enhancement planning and feature development. In addition, students will be introduced to AI-assisted tools and techniques that support testing, bug detection, and analytics, enhancing both efficiency and data-driven decision-making.",
        lecturer: { name: "Zek Hazley", role: "Lecturer" }
      },
    ]
  },
  {
    name: "Cybersecurity",
    id: "r55-cyber",
    description: "Focuses on protecting systems, networks, and data against cyber threats and attacks.",
    modules: [
      {
        name: "DevOps Fundamentals",
        id: "C270",
        desc: "This module introduces students to the foundational concepts of DevOps through a practical, hands-on approach that integrates software development and IT operations. Students will gain practical applied experience in front-end deployment, back-end code management, and host optimisation, while learning to use automation tools such as Git, Docker, and Jenkins to establish continuous integration and continuous deployment (CI/CD) workflows. The module also examines the use of AI-powered tools to support predictive scaling and intelligent monitoring, as well as sustainable technology practices such as energy-efficient container orchestration and cloud-native deployment strategies.",
        lecturer: { name: "Nur Aisyah", role: "Lecturer" }
      },
      {
        name: "Ethical Hacking",
        id: "C374",
        desc: "This module introduces students to the fundamentals of penetration testing through a practical approach. Students will learn and practise the five different stages of penetration testing consisting of reconnaissance, scanning, gaining access, maintaining access, and documenting. They will learn how to use various penetration testing tools to collect important network information, perform vulnerabilities scans on computing and network systems, gaining access to systems, and generate penetration test reports. Mobile device penetration techniques will also be covered in this module. These topics will give students a comprehensive view on the job scope of penetration testers.",
        lecturer: { name: "Daniel Tan", role: "Senior Lecturer" }
      },
      {
        name: "Governance, Risk & Compliance and Data Protection",
        id: "C376",
        desc: "This module will equip students with a complete overview and understanding of business continuity management, regulatory compliance, security policies, risk management, personal data protection, ISO 27001, and audit procedures. Using practical case scenarios, students will gain the necessary skills to effectively address critical governance and data protection practices in the IT industry.",
        lecturer: { name: "Jane Lim", role: "Lecturer" }
      },
 
    ]
  }
];


export function getDiplomas() {
  return diplomas.map(({ name, id }) => ({ name, id }));
}

export function getDiploma(diplomaId) {
  return diplomas.find(({ id }) => id === diplomaId);
}

export function getModule({ diplomaId, moduleId }) {
  const diploma = diplomas.find(({ id }) => id === diplomaId);
  return diploma?.modules.find(({ id }) => id === moduleId);
}