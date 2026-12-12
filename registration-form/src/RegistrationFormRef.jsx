import { useState, useRef, useEffect } from "react";
import { FACULTIES } from "./data";
import {
  formatLatinName,
  formatPhone,
  calcAge,
  buildPayload,
} from "./utils/format";
import Summary from "./components/Summary";

function RegistrationFormRef() {
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);
  const [majors, setMajors] = useState([]);

  const formRef = useRef(null);
  const firstInputRef = useRef(null);
  const ageRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!result) {
      firstInputRef.current?.focus();
    }
  }, [result]);

  useEffect(() => {
  return () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
  };
}, [preview]);

  function handleFacultyChange(e) {
    const faculty = e.target.value;

    if (faculty) {
      setMajors(FACULTIES[faculty].majors);
    } else {
      setMajors([]);
    }

    formRef.current.elements.major.value = "";
  }

function handleDobChange(e) {
  const age = calcAge(e.target.value);

  if (ageRef.current) {
    ageRef.current.textContent = age ?? "—";
  }
}

function handlePhoto(e) {
  const file = e.target.files[0];

  setPreview((oldPreview) => {
    if (oldPreview) {
      URL.revokeObjectURL(oldPreview);
    }

    return file ? URL.createObjectURL(file) : null;
  });
}

function removePhoto() {
  fileRef.current.value = "";
  setPreview(null);
}


async function handleSubmit(e) {
  e.preventDefault();

  if (status === "submitting") return;

  setStatus("submitting");

  // Get all form values
  const formData = new FormData(formRef.current);

  const values = Object.fromEntries(formData.entries());

  // Convert checkbox value to boolean
  values.agree = formRef.current.elements.agree.checked;

  // Get selected photo
  values.photo = fileRef.current.files[0] || null;

  // Build registration data
  const payload = buildPayload(values);

  // Generate student ID
  const studentId = `STU-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;

  // Simulate submitting to a server
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const finalResult = {
    studentId,
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  console.log(JSON.stringify(finalResult, null, 2));

  setResult(finalResult);
  setStatus("success");
}

function handleReset() {
  // The form is unmounted while the result summary is shown.
  formRef.current?.reset();
  if (fileRef.current) {
    fileRef.current.value = "";
  }

  // Clear photo preview
  setPreview(null);

  // Clear major options
  setMajors([]);

  // Reset age display
  if (ageRef.current) {
    ageRef.current.textContent = "—";
  }

  // Clear result and status
  setResult(null);
  setStatus("idle");

  // Focus the first input
  firstInputRef.current?.focus();
}
return (
  <div className="registration-container">
    {result ? (
      <Summary result={result} onReset={handleReset} />
    ) : (
      <form ref={formRef} onSubmit={handleSubmit}>
        <div className="form-group">
  <label htmlFor="khmerName">ឈ្មោះជាភាសាខ្មែរ</label>
  <input
    type="text"
    id="khmerName"
    name="khmerName"
    ref={firstInputRef}
    defaultValue=""
    placeholder="បញ្ចូលឈ្មោះជាភាសាខ្មែរ"
  />
</div>

<div className="form-group">
  <label htmlFor="latinName">Latin Name</label>
  <input
    type="text"
    id="latinName"
    name="latinName"
    defaultValue=""
    placeholder="ENTER YOUR NAME"
    onInput={(e) => {
      e.target.value = formatLatinName(e.target.value);
    }}
  />
</div>

<div className="form-group">
  <label>Gender</label>

  <label>
    <input
      type="radio"
      name="gender"
      value="Male"
      defaultChecked={false}
    />
    Male
  </label>

  <label>
    <input
      type="radio"
      name="gender"
      value="Female"
      defaultChecked={false}
    />
    Female
  </label>
</div>

<div className="form-group">
  <label htmlFor="dob">Date of Birth</label>

  <input
    type="date"
    id="dob"
    name="dob"
    defaultValue=""
    onChange={handleDobChange}
  />

  <p>
    Age: <span ref={ageRef}>—</span>
  </p>
</div>

<div className="form-group">
  <label htmlFor="phone">Phone Number</label>
  <input
    type="tel"
    id="phone"
    name="phone"
    defaultValue=""
    placeholder="012 345 678"
    onInput={(e) => {
      e.target.value = formatPhone(e.target.value);
    }}
  />
</div>

<div className="form-group">
  <label htmlFor="email">Email</label>
  <input
    type="email"
    id="email"
    name="email"
    defaultValue=""
    placeholder="example@gmail.com"
  />
</div>

<div className="form-group">
  <label htmlFor="faculty">Faculty</label>

  <select
    id="faculty"
    name="faculty"
    defaultValue=""
    onChange={handleFacultyChange}
  >
    <option value="">Select Faculty</option>

    {Object.entries(FACULTIES).map(([key, faculty]) => (
      <option key={key} value={key}>
        {faculty.label}
      </option>
    ))}
  </select>
</div>

<div className="form-group">
  <label htmlFor="major">Major</label>

  <select
    id="major"
    name="major"
    defaultValue=""
    disabled={majors.length === 0}
  >
    <option value="">Select Major</option>

    {majors.map((major) => (
      <option key={major} value={major}>
        {major}
      </option>
    ))}
  </select>
</div>

<div className="form-group">
  <label htmlFor="photo">Student Photo</label>

  <input
    type="file"
    id="photo"
    name="photo"
    accept="image/png, image/jpeg"
    ref={fileRef}
    onChange={handlePhoto}
  />

  {preview && (
    <div>
      <img
        src={preview}
        alt="Student Preview"
        width="150"
      />

      <button type="button" onClick={removePhoto}>
        Remove Photo
      </button>
    </div>
  )}
</div>

<div className="form-group">
  <label>
    <input
      type="checkbox"
      name="agree"
      defaultChecked={false}
    />
    I agree to the registration terms and conditions.
  </label>
</div>

<div className="form-buttons">
  <button type="submit" disabled={status === "submitting"}>
    {status === "submitting"
      ? "Loading..."
      : "Sign up"}
  </button>

  <button type="button" className="clear-button" onClick={handleReset}>
    Clear Form
  </button>
</div>

      </form>
    )}
  </div>
);


}

export default RegistrationFormRef;
