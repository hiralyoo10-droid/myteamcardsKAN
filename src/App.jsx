import React from "react";
import MemberCard from "./MemberCard";
import "./index.css";

function App() {
  const teamMembers = [
    { name: "my melode", role: "Frontend Developer", avatar: "/images/1.jpg" },
    { name: "kuromi", role: "Backend Developer", avatar: "/images/3.jpg" },
    { name: "hello kitty", role: "UI/UX Designer", avatar: "/images/2.jpg" },
  ];

  return (
    <div className="app">
      <h1>ทีมพัฒนา CodeVerse Studio</h1>
      <div className="team-container">
        {teamMembers.map((member, index) => (
          <MemberCard
            key={index}
            name={member.name}
            role={member.role}
            avatar={member.avatar}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
