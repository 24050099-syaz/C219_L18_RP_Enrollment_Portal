import { useState } from "react";

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const faqs = [
    {
      id: 1,
      q: "What are the admission requirements for SOI?",
      a: "Admission is based on your GCE O-Level results. Specific requirements vary by diploma, but generally include English, Mathematics, and a relevant third subject."
    },
    {
      id: 2,
      q: "Can I apply for a scholarship?",
      a: "Yes! Republic Polytechnic offers various scholarships like the RP Freshman Scholarship for students with outstanding academic and co-curricular records."
    },
    {
      id: 3,
      q: "When does the academic year start?",
      a: "The academic year typically begins in April. Be sure to check the RP website for the exact enrollment dates and orientation schedule."
    }
  ];

  return (
    <div className="container">
      <h1>Frequently Asked Questions</h1>
      <p>Find answers to common questions about enrollment at the School of Infocomm.</p>
      
      <div className="faq-list">
        {faqs.map((f) => (
          <div key={f.id} className="faq-item">
            <button 
              className={`faq-question ${openId === f.id ? "active" : ""}`}
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
            >
              {f.q}
              <span className="faq-icon">{openId === f.id ? "−" : "+"}</span>
            </button>
            
            {openId === f.id && (
              <div className="faq-answer">
                <p>{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}