import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "Employee Attendance System",
      stack: "React.js, Node.js, MongoDB, Express.js, JWT, Bootstrap",
      details: [
        "Built a secure system for check-ins, leave tracking, and attendance reports.",
        "Role-based platform for managing employee check-ins and leaves."
      ]
    },
    {
      name: "Food Delivery Website",
      stack: "MERN + Stripe",
      details: [
        "Developed responsive frontend with secure authentication & cart functionality.",
        "Integrated Stripe for payments & MongoDB for user/order data.",
        "Created admin panel for managing orders & performance tracking."
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-blue-600 text-center mb-10">Projects</h2>
      <div className="max-w-5xl mx-auto space-y-8">
        {projects.map((proj, index) => (
          <div key={index} className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-bold">{proj.name}</h3>
            <p className="text-gray-600">{proj.stack}</p>
            <ul className="list-disc list-inside mt-3 text-gray-700">
              {proj.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
