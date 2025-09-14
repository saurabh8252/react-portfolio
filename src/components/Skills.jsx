import React from "react";

const Skills = () => {
  const skills = [
    "C++", "JavaScript", "Python (Basic)", "HTML", "CSS",
    "React.js", "Bootstrap", "Tailwind CSS",
    "Node.js", "Express.js", "REST APIs",
    "MySQL", "MongoDB",
    "Git", "GitHub", "Postman", "VS Code",
    "AWS (EC2, S3, RDS)"
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-blue-600 text-center mb-10">Technical Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="bg-white p-4 shadow rounded-lg text-center font-medium text-gray-700">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
