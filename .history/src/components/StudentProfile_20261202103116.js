import { useState } from "react";

const StudentProfile = ({ student }) => {
  const { avatar, fullName, studentId, className, subject, hobbies, isOnline } = student;
  const name = fullName.trim();


  const [online, setOnline] = useState(isOnline);

  const handleToggleStatus = () => {
    setOnline(!online);
  };

  return (
    <section className="profile">
      <div className="profile-header">
        <div className="avatar-wrap">
          <img className="avatar" src={avatar} alt="avatar" />
          {/* Chữ Online cố định dưới avatar, không đổi khi bấm nút */}
          <p className="avatar-status">Online</p>
        </div>
        <div>
          <h2 className="profile-name">{name}</h2>
          <p className="profile-sub">Student Profile Card</p>
          <p className="profile-id">Student ID: {studentId}</p>
        </div>
      </div>

      <h3 className="section-title">Information</h3>
      <p className="muted">{`${name} (${studentId}) — class ${className}, subject ${subject}`}</p>
      <p>Class: {className}</p>
      <p>Subject: {subject}</p>

      <h3 className="section-title">Hobbies</h3>
      <ul className="hobbies">
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      <h3 className="section-title">Current Student Status</h3>
      <p>
        {online
          ? "Online — Student is available now."
          : "Offline — Student is not available now."}
      </p>

      <button className="btn-status" onClick={handleToggleStatus}>
        {online ? "Switch to Offline" : "Switch to Online"}
      </button>
    </section>
  );
};

export default StudentProfile;