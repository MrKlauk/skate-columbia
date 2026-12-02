import { useState } from "react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../../config";
import { images } from "../../images";
import "./EditSpotDialog.css";

const TAG1_OPTIONS = ["Park", "Street"];

const EditSpotDialog = ({ spot, onSave, onClose }) => {
    const [inputs, setInputs] = useState({
        title: spot.title,
        tag1: spot.tag1,
        tag2: spot.tag2,
        description: spot.description,
        rating: spot.rating,
        location: spot.location,
    });
    const [img, setImg] = useState(null);
    const [imgPreview, setImgPreview] = useState(
        images[spot.img_name] || `${API_BASE_URL}/images/${spot.img_name}`
    );
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs((v) => ({ ...v, [name]: value }));
        setErrors((er) => ({ ...er, [name]: "" }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImg(file);
        setImgPreview(file ? URL.createObjectURL(file) : imgPreview);
    };

    const validate = () => {
        const er = {};
        if (inputs.title.trim().length < 3) er.title = "Title must be at least 3 characters";
        if (inputs.tag2.trim().length < 2) er.tag2 = "Tag 2 is required";
        if (inputs.description.trim().length < 10) er.description = "Description must be at least 10 characters";
        if (inputs.location.trim().length < 3) er.location = "Location is required";
        const r = parseInt(inputs.rating);
        if (isNaN(r) || r < 1 || r > 5) er.rating = "Rating must be between 1 and 5";
        return er;
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const v = validate();
        if (Object.keys(v).length > 0) {
            setErrors(v);
            return;
        }
        setSending(true);

        try {
            const formData = new FormData();
            formData.append("title", inputs.title);
            formData.append("tag1", inputs.tag1);
            formData.append("tag2", inputs.tag2);
            formData.append("description", inputs.description);
            formData.append("rating", inputs.rating);
            formData.append("location", inputs.location);
            if (img) formData.append("img", img);

            const response = await fetch(`${API_BASE_URL}/api/cards/${spot._id}`, {
                method: "PUT",
                body: formData,
            });

            if (response.ok) {
                const updated = await response.json();
                onSave(updated);
                toast.success("Spot updated", { className: "toast-success" });
                onClose();
            } else {
                const msg = await response.text();
                toast.error(msg || "Error updating spot", { className: "toast-error" });
            }
        } catch (err) {
            toast.error("Couldn't connect to server", { className: "toast-error" });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="dialogue-backdrop" onClick={(e) => {
            if (e.target.classList.contains("dialogue-backdrop")) onClose();
        }}>
            <div className="dialogue edit-spot-dialogue">
                <span className="dialogue-close" onClick={onClose}>&times;</span>
                <div className="dialogue-body">
                    <h2 className="edit-spot-title">Edit Spot</h2>
                    <form onSubmit={onSubmit}>
                        <p>
                            <label>Title</label>
                            <input name="title" value={inputs.title} onChange={handleChange} />
                            {errors.title && <span className="error">{errors.title}</span>}
                        </p>
                        <p>
                            <label>Image (leave blank to keep current)</label>
                            <input type="file" accept="image/*" onChange={handleImageChange} />
                            {imgPreview && <img src={imgPreview} alt="preview" className="img-preview" />}
                        </p>
                        <p>
                            <label>Type</label>
                            <select name="tag1" value={inputs.tag1} onChange={handleChange}>
                                {TAG1_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                        </p>
                        <p>
                            <label>Difficulty</label>
                            <input name="tag2" value={inputs.tag2} onChange={handleChange} />
                            {errors.tag2 && <span className="error">{errors.tag2}</span>}
                        </p>
                        <p>
                            <label>Description</label>
                            <textarea name="description" value={inputs.description} onChange={handleChange} />
                            {errors.description && <span className="error">{errors.description}</span>}
                        </p>
                        <p>
                            <label>Rating (1–5)</label>
                            <input name="rating" type="number" min="1" max="5" value={inputs.rating} onChange={handleChange} />
                            {errors.rating && <span className="error">{errors.rating}</span>}
                        </p>
                        <p>
                            <label>Location</label>
                            <input name="location" value={inputs.location} onChange={handleChange} />
                            {errors.location && <span className="error">{errors.location}</span>}
                        </p>
                        <p>
                            <button type="submit" disabled={sending}>
                                {sending ? "Saving..." : "Save Changes"}
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditSpotDialog;