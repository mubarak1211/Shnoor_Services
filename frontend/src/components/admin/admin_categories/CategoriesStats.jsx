import { Tags } from "lucide-react";

function CategoriesStats({ totalCategories }) {
    return (
        <div className="category-stats-card">
            <div className="category-stats-icon">
                <Tags size={42} />
            </div>

            <div className="category-stats-info">
                <h2>{totalCategories}</h2>
                <p>Total Categories</p>
            </div>
        </div>
    );
}

export default CategoriesStats;