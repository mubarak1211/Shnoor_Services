
function ServiceCategories({
    categories,
    activeCategory,
    setActiveCategory
}) {
    return (
        <div className="service-categories">
            <button
                className={activeCategory === "all" ? "active" : ""}
                onClick={() => setActiveCategory("all")}
            >
                All Services
            </button>

            {categories.map((category) => (
                <button
                    key={category.id}
                    className={
                        String(activeCategory) === String(category.id)
                            ? "active"
                            : ""
                    }
                    onClick={() => setActiveCategory(String(category.id))}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
}

export default ServiceCategories;
