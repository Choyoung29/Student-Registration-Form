export function formatLatinName(text) {
    return text
        .toUpperCase()
        .replace(/[^A-Z ]/g, "");
}

export function formatPhone(text) {
    const digits = text.replace(/\D/g, "");

    return digits
        .replace(/(\d{3})(\d{3})(\d+)/, "$1 $2 $3");
}


export function calcAge(dob) {
  if (!dob) return null;

  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const notYet =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());

  return notYet ? age - 1 : age;
}


export function buildPayload(values) {
  return {
    khmerName: values.khmerName,
    latinName: values.latinName,
    gender: values.gender,
    dob: values.dob,
    age: calcAge(values.dob),
    phone: values.phone.replace(/\D/g, ""),
    email: values.email,
    faculty: values.faculty,
    major: values.major,
    agree: values.agree,
    photo: values.photo
      ? {
          name: values.photo.name,
          size: values.photo.size,
          type: values.photo.type,
        }
      : null,
  };
}
