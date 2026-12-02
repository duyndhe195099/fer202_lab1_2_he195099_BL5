const StudentProfile = ({ student }) => {
  const { avatar, fullName, studentId, className, subject, hobbies } = student;
  const name = fullName.trim();

  return (
    <section className="profile">
      <div className="profile-header">
        <div className="avatar-wrap">
          <img className="avatar" src={avatar} alt="avatar" />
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
      <p>Online — Student is available now.</p>

      <button className="btn-status">Switch to Offline</button>
    </section>
  );
};

export default StudentProfile;