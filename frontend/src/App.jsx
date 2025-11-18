
import { useState } from "react";
import axios from "axios";

function App() {
    const [image, setImage] = useState(null);
const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    gender: "",
    image: null,
  });

 const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("contact", formData.contact);
    data.append("email", formData.email);
    data.append("gender", formData.gender);
    data.append("file", image);

    
    try {
      const res = await axios.post("http://localhost:8000/insert", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(res.data);
      alert("User inserted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error while uploading!");
    }

  };

  return (
    <>
      <h1>Registration Form</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}
      >
        <label>Name:</label>
        <input type="text" name="name" onChange={handleChange} required />

        <label>Contact Number:</label>
        <input type="tel" name="contact" onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" onChange={handleChange} required />

        <label>Gender:</label>
        <select name="gender" onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <label>Upload Image:</label>
        <input type="file" accept="image/*" onChange={handleImage} />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default App
