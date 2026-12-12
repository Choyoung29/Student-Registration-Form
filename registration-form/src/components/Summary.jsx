function Summary({ result, onReset }) {
  return (
    <div>
      <h2>Registration Summary</h2>

      <p>Student ID: {result.studentId}</p>
      <p>Khmer Name: {result.khmerName || "—"}</p>
      <p>Latin Name: {result.latinName || "—"}</p>
      <p>Gender: {result.gender || "—"}</p>
      <p>Date of Birth: {result.dob || "—"}</p>
      <p>Age: {result.age ?? "—"}</p>
      <p>Phone: {result.phone || "—"}</p>
      <p>Email: {result.email || "—"}</p>
      <p>Faculty: {result.faculty || "—"}</p>
      <p>Major: {result.major || "—"}</p>
      <p>Agreement: {result.agree ? "Yes" : "No"}</p>
      <p>Photo: {result.photo?.name || "—"}</p>

      <button type="button" className="clear-button" onClick={onReset}>
        Clear &amp; Register Another Student
      </button>
    </div>
  );
}

export default Summary;