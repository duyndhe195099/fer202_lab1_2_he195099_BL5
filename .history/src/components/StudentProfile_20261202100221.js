const StudentProfile = ({ student }) => {
  const { avatar, fullName, studentId, className, subject, hobbies, isOnline } = student;
  const name = fullName.trim();

 
  const statusText = isOnline ? "Online" : "Offline";
  const statusDesc = isOnline ? "Student is available now." : "Student is not available now.";

  return (
    <section className="profile">
      <div className="profile-header">
        <div className="avatar-wrap">
          <img className="avatar" src={avatar} alt="avatar" />
          <span className={`status-badge ${isOnline ? "online" : "offline"}`}>{statusText}</span>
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
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      <h3 className="section-title">Current Student Status</h3>
      <p>
        <strong>{statusText}</strong> — <span className="muted">{statusDesc}</span>
      </p>
    </section>
  );
};

export default StudentProfile;