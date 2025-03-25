import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required.";
    if (!image.trim()) newErrors.image = "Image is required.";
    if (price === "" || isNaN(price)) newErrors.price = "Price is required.";
    else if (price < 0) newErrors.price = "Price cannot be less than 0.";
    if (!description.trim()) newErrors.description = "Description is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email format.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    alert(
      JSON.stringify({ name, image, price, description, email }, null, 2)
    );

    setName("");
    setImage("");
    setPrice(0);
    setDescription("");
    setEmail("");
    setErrors({});
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        {errors.image && <p className="error">{errors.image}</p>}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </label>
        {errors.price && <p className="error">{errors.price}</p>}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            placeholder="Enter description here"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <p className="error">{errors.description}</p>}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            type="email"
            placeholder="Enter your email here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
