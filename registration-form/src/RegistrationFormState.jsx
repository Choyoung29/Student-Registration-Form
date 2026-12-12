import { useState, useRef, useEffect } from "react";

import { FACULTIES } from "./data";
import {
    formatLatinName,
    formatPhone,
    calcAge,
    buildPayload,
} from "./utils/format";

function RegistrationFormState() {
    const [form, setForm] = useState({
        khmerName: "",
        latinName: "",
        gender: "",
        dob: "",
        phone: "",
        email: "",
        faculty: "",
        major: "",
        photo: null,
        agree: false,
    });

    const [status, setStatus] = useState("idle");
    const [result, setResult] = useState(null);
    const [preview, setPreview] = useState(null);

    const firstInputRef = useRef(null);
    const fileRef = useRef(null);

    useEffect(() => {
        return () => {
            if (preview) {
            URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    useEffect(() => {
        firstInputRef.current?.focus();
    }, []);

    function handleChange(e) {
        const { name, type, value, checked } = e.target;

        let newValue = type === "checkbox" ? checked : value;

        if (name === "latinName") {
            newValue = formatLatinName(value);
        }

        if (name === "phone") {
            newValue = formatPhone(value);
        }

        setForm((prev) => ({
            ...prev,
            [name]: newValue,
            ...(name === "faculty" ? {major: "" } : {}),
        }));
    }


function handlePhoto(e) {
  const file = e.target.files[0];

  setForm((prev) => ({
    ...prev,
    photo: file || null,
  }));

  setPreview(file ? URL.createObjectURL(file) : null);
}

function removePhoto() {
  setForm((prev) => ({
    ...prev,
    photo: null,
  }));

  setPreview(null);

  if (fileRef.current) {
    fileRef.current.value = "";
  }
}


async function handleSubmit(e) {
  e.preventDefault();

  if (status === "submitting") return;

  setStatus("submitting");

  const payload = buildPayload(form);

  const studentId = `STU-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;

  const submittedAt = new Date().toISOString();

  await new Promise((resolve) => setTimeout(resolve, 1500));

  const finalResult = {
    studentId,
    ...payload,
    submittedAt,
  };

  console.log(JSON.stringify(finalResult, null, 2));

  setResult(finalResult);
  setStatus("success");
}

function handleReset() {
  setForm({
    khmerName: "",
    latinName: "",
    gender: "",
    dob: "",
    phone: "",
    email: "",
    faculty: "",
    major: "",
    photo: null,
    agree: false,
  });

  setPreview(null);
  setResult(null);
  setStatus("idle");

  if (fileRef.current) {
    fileRef.current.value = "";
  }

  firstInputRef.current?.focus();
}
    
return (
    <div className="registration-container">
    <h1>Student Registration Form</h1>

    {result ? (
      <div>
        <h2>Registration Successful!</h2>
        <pre>{JSON.stringify(result, null, 2)}</pre>

        <button type="button" onClick={handleReset}>
          Register Another Student
        </button>
      </div>
    ) : (
      <form onSubmit={handleSubmit}>
          {/* 1. Personal Information */}
      <div className="form-section">
        <h3>ក. ព័ត៌មានផ្ទាល់ខ្លួន</h3>
      </div>

      <div className="form-group">
  <label>ឈ្មោះជាភាសាខ្មែរ</label>
  <input
    type="text"
    name="khmerName"
    value={form.khmerName}
    onChange={handleChange}
    ref={firstInputRef}
    placeholder="បញ្ចូលឈ្មោះជាភាសាខ្មែរ"
  />
</div>

<div className="form-group">
  <label>ឈ្មោះជាអក្សរឡាតាំង</label>
  <input
    type="text"
    name="latinName"
    value={form.latinName}
    onChange={handleChange}
    placeholder="ENTER YOUR NAME"
  />
</div>

<div className="form-group">
  <label>ភេទ</label>
  <label>
    <input
      type="radio"
      name="gender"
      value="Male"
      checked={form.gender === "Male"}
      onChange={handleChange}
    />
    Male
  </label>
  <label>
    <input
      type="radio"
      name="gender"
      value="Female"
      checked={form.gender === "Female"}
      onChange={handleChange}
    />
    Female
  </label>
</div>

<div className="form-group">
  <label>ថ្ងៃខែឆ្នាំកំណើត</label>
  <input
    type="date"
    name="dob"
    value={form.dob}
    onChange={handleChange}
  />
  <p>Age: {calcAge(form.dob) ?? "—"}</p>
</div>

      {/* 2. Contact Information */}
      <div className="form-section">
        <h3>ខ. ព័ត៌មានទំនាក់ទំនង</h3>
      </div>

     <div className="form-group">
  <label>លេខទូរស័ព្ទ</label>
  <input
    type="tel"
    name="phone"
    value={form.phone}
    onChange={handleChange}
    placeholder="012 345 678"
  />
</div>

<div className="form-group">
  <label>អ៊ីមែល</label>
  <input
    type="email"
    name="email"
    value={form.email}
    onChange={handleChange}
    placeholder="example@gmail.com"
  />
</div>


      {/* 3. Academic Information */}
      <div className="form-section">
        <h3>គ. ព័ត៌មានសិក្សា</h3>
      </div>

      <div className="form-group">
  <label>មហាវិទ្យាល័យ</label>
  <select
    name="faculty"
    value={form.faculty}
    onChange={handleChange}
  >
    <option value="">-- Select Faculty --</option>

    {Object.entries(FACULTIES).map(([key, faculty]) => (
      <option key={key} value={key}>
        {faculty.label}
      </option>
    ))}
  </select>
</div>

<div className="form-group">
  <label>ជំនាញ</label>
  <select
    name="major"
    value={form.major}
    onChange={handleChange}
    disabled={!form.faculty}
  >
    <option value="">-- Select Major --</option>

    {form.faculty &&
      FACULTIES[form.faculty].majors.map((major) => (
        <option key={major} value={major}>
          {major}
        </option>
      ))}
  </select>
</div>


      {/* 4. Student Photo */}
      <div className="form-section">
        <h3>ឃ. រូបថតនិស្សិត</h3>
      </div>

      <div className="form-group">
  <label>រូបថតនិស្សិត</label>

  <input
    type="file"
    name="photo"
    ref={fileRef}
    accept="image/png, image/jpeg"
    onChange={handlePhoto}
  />

  {preview && (
    <div>
      <img src={preview} alt="Student Preview" />

      <button type="button" onClick={removePhoto}>
        Remove Photo
      </button>
    </div>
  )}

  <p>PNG or JPG, maximum size 2MB.</p>
</div>


      {/* 5. Agreement */}
      <div className="form-section">
        <h3>ង. ការយល់ព្រម</h3>
      </div>

      {/* Keep your existing checkbox here */}
        <div className="form-group">
  <label>
    <input
      type="checkbox"
      name="agree"
      checked={form.agree}
      onChange={handleChange}
    />
    I agree to the registration terms and conditions.
  </label>
</div>
      <div className="form-buttons">
        <button type="submit" disabled={status === "submitting"}>
          {status === "submitting"
            ? "កំពុងចុះឈ្មោះ..."
            : "ចុះឈ្មោះ"}
        </button>

        <button type="button" onClick={handleReset}>
          សម្អាត
        </button>
      </div>
      </form>
    )}
  </div>
);

}

export default RegistrationFormState;
