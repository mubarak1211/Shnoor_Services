import { useState } from "react";
import { Plus } from "lucide-react";

function AddCategory({ onAddCategory }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            return;
        }

        setSubmitting(true);

        try {
            await onAddCategory({
                name: name.trim(),
                description: description.trim()
            });

            setName("");
            setDescription("");
        } catch (error) {
            console.error("Add category error:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancel = () => {
        setName("");
        setDescription("");
    };

    return (
        <div className="add-category-card">
            <div className="add-category-heading">
                <div className="add-category-icon">
                    <Plus size={22} />
                </div>

                <div>
                    <h2>Add New Category</h2>
                    <p>Create a new service category to organize providers.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="category-form-fields">
                    <div className="category-form-group">
                        <label>Category Name *</label>
                        <input
                            type="text"
                            placeholder="Enter category name..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="category-form-group">
                        <label>Description (Optional)</label>
                        <input
                            type="text"
                            placeholder="Enter description..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </div>

                <div className="category-form-actions">
                    <button
                        type="button"
                        className="category-cancel-btn"
                        onClick={handleCancel}
                        disabled={submitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="category-add-btn"
                        disabled={submitting}
                    >
                        <Plus size={17} />
                        {submitting ? "Adding..." : "Add Category"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddCategory;