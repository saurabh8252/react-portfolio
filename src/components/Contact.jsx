import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Contact</h2>
      <p className="text-lg text-gray-700">📧 Email: <a href="mailto:saurabhsim1234@gmail.com" className="text-blue-600">saurabhsim1234@gmail.com</a></p>
      <p className="text-lg text-gray-700">📱 Phone: 8252063040</p>
      <p className="text-lg text-gray-700">🔗 <a href="https://linkedin.com/in/saurabhkumar19/" target="_blank" rel="noreferrer" className="text-blue-600">LinkedIn</a> | <a href="https://github.com/saurabh8252" target="_blank" rel="noreferrer" className="text-blue-600">GitHub</a></p>
    </section>
  );
};

export default Contact;
