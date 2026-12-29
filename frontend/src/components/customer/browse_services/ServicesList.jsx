
import ServiceCard from "./ServiceCard";

function ServicesList({ providers }) {
    return (
        <div className="services-list">
            {providers.length > 0 ? (
                providers.map((provider) => (
                    <ServiceCard
                        key={provider.id}
                        provider={provider}
                    />
                ))
            ) : (
                <div className="no-services">
                    <h3>No providers found</h3>
                    <p>
                        There are currently no approved providers
                        available in this category.
                    </p>
                </div>
            )}
        </div>
    );
}

export default ServicesList;
