import { useState } from "react";
import {
    Tags,
    Search,
    Trash2,
    Pencil,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

function CategoriesTable({
    categories,
    onDeleteCategory,
    onUpdateCategory
}) {
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const categoriesPerPage = 5;

    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase())
    );

    const totalPages = Math.ceil(
        filteredCategories.length / categoriesPerPage
    );

    const startIndex = (currentPage - 1) * categoriesPerPage;

    const displayedCategories = filteredCategories.slice(
        startIndex,
        startIndex + categoriesPerPage
    );

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (confirmDelete) {
            onDeleteCategory(id);

            if (displayedCategories.length === 1 && currentPage > 1) {
                setCurrentPage(currentPage - 1);
            }
        }
    };

    const handleEdit = async (category) => {
        const name = window.prompt("Enter category name:", category.name);

        if (name === null || !name.trim()) {
            return;
        }

        const description = window.prompt(
            "Enter category description:",
            category.description || ""
        );

        if (description === null) {
            return;
        }

        await onUpdateCategory(category.id, {
            name: name.trim(),
            description: description.trim()
        });
    };

    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="categories-table-card">
            <div className="categories-table-heading">
                <div className="categories-table-title">
                    <Tags size={27} />

                    <div>
                        <h2>All Categories</h2>
                        <p>Manage existing service categories.</p>
                    </div>
                </div>

                <div className="categories-search">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="categories-table-wrapper">
                <table className="categories-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Category Name</th>
                            <th>Description</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {displayedCategories.length > 0 ? (
                            displayedCategories.map((category, index) => (
                                <tr key={category.id}>
                                    <td>{startIndex + index + 1}</td>

                                    <td className="category-name">
                                        {category.name}
                                    </td>

                                    <td>
                                        {category.description || "—"}
                                    </td>

                                    <td>
                                        {formatDate(category.created_at)}
                                    </td>

                                    <td>
                                        <div className="category-actions">
                                            <button
                                                className="category-edit-btn"
                                                onClick={() => handleEdit(category)}
                                                title="Edit category"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                className="category-delete-btn"
                                                onClick={() => handleDelete(category.id)}
                                                title="Delete category"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-categories">
                                    No categories found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="categories-table-footer">
                <p>
                    Showing {filteredCategories.length > 0 ? startIndex + 1 : 0}
                    {" - "}
                    {Math.min(
                        startIndex + categoriesPerPage,
                        filteredCategories.length
                    )}
                    {" of "}
                    {filteredCategories.length} categories
                </p>

                <div className="categories-pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        <ChevronLeft size={18} />
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                    ).map((page) => (
                        <button
                            key={page}
                            className={currentPage === page ? "active" : ""}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        disabled={currentPage === totalPages || totalPages === 0}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CategoriesTable;