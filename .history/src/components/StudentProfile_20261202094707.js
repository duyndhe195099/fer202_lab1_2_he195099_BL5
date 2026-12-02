import { useState } from "react";

const StudentProfile = ({ student }) => {

  const { avatar, fullName, studentId, className, subject, hobbies, isOnline } = student;
  const name = fullName.trim();

  
  const [online, setOnline] = useState(isOnline);

  
  const handleToggleStatus = () => setOnline((prev) => !prev);

  const statusText = online ? "Online" : "Offline";
  const statusDesc = online ? "Student is available now." : "Student is not available now.";

  return (
    <section className="profile">
   
      <div className="profile-header">
        <div className="avatar-wrap">
          <img className="avatar" src={avatar} alt={`${name} avatar`} />
          <span className={`status-badge ${online ? "online" : "offline"}`}>{statusText}</span>
        </div>
        <div>
          <h2 className="profile-name">{name}</h2>
          <p className="profile-sub">Student Profile Card</p>
          <p className="profile-id">
            <strong>Student ID:</strong> {studentId}
          </p>
        </div>
      </div>


      <h3 className="section-title">Information</h3>
      <p className="muted">{`${name} (${studentId}) — class ${className}, subject ${subject}`}</p>
      <p>
        <strong>Class:</strong> {className}
      </p>
      <p>
        <strong>Subject:</strong> {subject}
      </p>


      <h3 className="section-title">Hobbies</h3>
      <ul className="hobbies">
        {hobbies.map((hobby, index) => (
          <li key={index} className="hobby">
            {hobby}
          </li>
        ))}
      </ul>

      <h3 className="section-title">Current Student Status</h3>
      <p className="status-line">
        <strong>{statusText}</strong> — <span className="muted">{statusDesc}</span>
      </p>
      <button
        className={`btn-status ${online ? "btn-offline" : "btn-online"}`}
        onClick={handleToggleStatus}
      >
        {online ? "Switch to Offline" : "Switch to Online"}
      </button>
    </section>
  );
};

export default StudentProfile;
