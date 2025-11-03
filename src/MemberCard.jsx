import React from "react";
import "./index.css";

function MemberCard({ name, role, avatar }) {
  return (
    <div className="member-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

export default MemberCard;
