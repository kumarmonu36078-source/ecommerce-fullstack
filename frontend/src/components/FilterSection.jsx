
import React from "react";

const FilterSection = () => {
  // Color Data
  const colors = [
    { name: "Black", count: 150 },
    { name: "White", count: 295 },
    { name: "Red", count: 246 },
    { name: "Blue", count: 145 },
    { name: "Green", count: 168 },
  ];

  // Size Data
  const sizes = [
    { name: "XS", count: 150 },
    { name: "S", count: 295 },
    { name: "M", count: 246 },
    { name: "L", count: 145 },
    { name: "XL", count: 168 },
  ];

  // Price Data
  const prices = [
    { name: "$0 - $100", count: 150 },
    { name: "$100 - $200", count: 295 },
    { name: "$200 - $300", count: 246 },
    { name: "$300 - $400", count: 145 },
    { name: "$400 - $500", count: 168 },
  ];

  return (
    <div className="col-lg-3 col-md-4">

      {/* Color Filter Start */}
      <h5 className="section-title position-relative text-uppercase mb-3">
        <span className="bg-secondary pr-3">Filter by color</span>
      </h5>

      <div className="bg-light p-4 mb-30">
        <form>
          <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
            <input
              type="checkbox"
              className="custom-control-input"
              defaultChecked
              id="color-all"
            />
            <label className="custom-control-label" htmlFor="color-all">
              All Color
            </label>
            <span className="badge border font-weight-normal">1000</span>
          </div>

          {colors.map((color, index) => (
            <div
              key={color.name}
              className={`custom-control custom-checkbox d-flex align-items-center justify-content-between ${
                index !== colors.length - 1 ? "mb-3" : ""
              }`}
            >
              <input
                type="checkbox"
                className="custom-control-input"
                id={`color-${index + 1}`}
              />

              <label
                className="custom-control-label"
                htmlFor={`color-${index + 1}`}
              >
                {color.name}
              </label>

              <span className="badge border font-weight-normal">
                {color.count}
              </span>
            </div>
          ))}
        </form>
      </div>
      {/* Color Filter End */}


      {/* Size Filter Start */}
      <h5 className="section-title position-relative text-uppercase mb-3">
        <span className="bg-secondary pr-3">Filter by size</span>
      </h5>

      <div className="bg-light p-4 mb-30">
        <form>
          <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
            <input
              type="checkbox"
              className="custom-control-input"
              defaultChecked
              id="size-all"
            />
            <label className="custom-control-label" htmlFor="size-all">
              All Size
            </label>
            <span className="badge border font-weight-normal">1000</span>
          </div>

          {sizes.map((size, index) => (
            <div
              key={size.name}
              className={`custom-control custom-checkbox d-flex align-items-center justify-content-between ${
                index !== sizes.length - 1 ? "mb-3" : ""
              }`}
            >
              <input
                type="checkbox"
                className="custom-control-input"
                id={`size-${index + 1}`}
              />

              <label
                className="custom-control-label"
                htmlFor={`size-${index + 1}`}
              >
                {size.name}
              </label>

              <span className="badge border font-weight-normal">
                {size.count}
              </span>
            </div>
          ))}
        </form>
      </div>
      {/* Size Filter End */}


      {/* Price Filter Start */}
      <h5 className="section-title position-relative text-uppercase mb-3">
        <span className="bg-secondary pr-3">Filter by price</span>
      </h5>

      <div className="bg-light p-4 mb-30">
        <form>
          <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3">
            <input
              type="checkbox"
              className="custom-control-input"
              defaultChecked
              id="price-all"
            />

            <label className="custom-control-label" htmlFor="price-all">
              All Price
            </label>

            <span className="badge border font-weight-normal">
              1000
            </span>
          </div>

          {prices.map((price, index) => (
            <div
              key={price.name}
              className={`custom-control custom-checkbox d-flex align-items-center justify-content-between ${
                index !== prices.length - 1 ? "mb-3" : ""
              }`}
            >
              <input
                type="checkbox"
                className="custom-control-input"
                id={`price-${index + 1}`}
              />

              <label
                className="custom-control-label"
                htmlFor={`price-${index + 1}`}
              >
                {price.name}
              </label>

              <span className="badge border font-weight-normal">
                {price.count}
              </span>
            </div>
          ))}
        </form>
      </div>
      {/* Price Filter End */}

    </div>
  );
};

export default FilterSection;
