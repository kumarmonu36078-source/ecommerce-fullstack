import { useFatch } from "../hook/useFatch.js";
import { apiUrl } from "../api.js";

const Offer = () => {
  const {
    data: offerCards,
    loading,
    error,
  } = useFatch(apiUrl("/offerCards"));

  if (loading) return <p>Loading offers...</p>;
  if (error) return <p>Error: {error}</p>;

  const offers = Array.isArray(offerCards)
    ? offerCards
    : offerCards?.data || [];

  return (
    <div className="container-fluid pt-5 pb-3">
      <div className="row px-xl-5">
        {offers.map((offer) => (
          <div className="col-md-6" key={offer._id}>
            <div className="product-offer mb-30" style={{ height: "300px" }}>
              <img
                className="img-fluid"
                src={offer.image?.secure_url}
                alt={offer.offerName}
              />

              <div className="offer-text">
                <h6 className="text-white text-uppercase">
                  {offer.discountType === "percentage"
                    ? `Discount ${offer.discountValue}%`
                    : `Discount ₹${offer.discountValue}`}
                </h6>

                <h3 className="text-white mb-3">{offer.offerName}</h3>

                <p className="text-white">{offer.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offer;