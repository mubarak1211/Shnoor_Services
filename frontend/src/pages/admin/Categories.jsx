import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import api from "../../services/api";

import CategoriesHeading from "../../components/admin/admin_categories/CategoriesHeading";
import CategoriesStats from "../../components/admin/admin_categories/CategoriesStats";
import AddCategory from "../../components/admin/admin_categories/AddCategory";
import CategoriesTable from "../../components/admin/admin_categories/CategoriesTable";

import "../../styles/admin/adminCategories.css";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        try {
            const response = await api.get("/admin/categories");

            if (response.data.success) {
                setCategories(response.data.categories);
            }
        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAddCategory = async (categoryData) => {
        try {
            const response = await api.post("/admin/categories", categoryData);

            setCategories((prev) => [
                response.data.category,
                ...prev
            ]);
        } catch (error) {
            alert(error.response?.data?.message || "Failed to create category");
            throw error;
        }
    };

    const handleUpdateCategory = async (id, categoryData) => {
        try {
            const response = await api.put(
                `/admin/categories/${id}`,
                categoryData
            );

            setCategories((prev) =>
                prev.map((category) =>
                    category.id === id
                        ? response.data.category
                        : category
                )
            );
        } catch (error) {
            alert(error.response?.data?.message || "Failed to update category");
        }
    };

    const handleDeleteCategory = async (id) => {
        try {
            await api.delete(`/admin/categories/${id}`);

            setCategories((prev) =>
                prev.filter((category) => category.id !== id)
            );
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete category");
        }
    };

    return (
        <AdminLayout>
            <div className="admin-categories">
                <CategoriesHeading />

                {loading ? (
                    <p>Loading categories...</p>
                ) : (
                    <>
                        <div className="categories-top">
                            <CategoriesStats
                                totalCategories={categories.length}
                            />

                            <AddCategory
                                onAddCategory={handleAddCategory}
                            />
                        </div>

                        <CategoriesTable
                            categories={categories}
                            onDeleteCategory={handleDeleteCategory}
                            onUpdateCategory={handleUpdateCategory}
                        />
                    </>
                )}
            </div>
        </AdminLayout>
    );
}

export default Categories;