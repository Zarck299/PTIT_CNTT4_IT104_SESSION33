import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import type { Product } from "../interface/interface";

export default function ProductList() {
  const products = useSelector((state: RootState) => state.products);

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-primary">
          <div className="panel-heading">
            <h1 className="panel-title">List Products</h1>
          </div>
          <div className="panel-body" id="list-product">
            {products.map((item: Product) => (
              <div key={item.id}>
                <div className="media product">
                  <div className="media-left">
                    <a href="#">
                      <img
                        className="media-object"
                        src={item.image}
                        alt={item.title}
                      />
                    </a>
                  </div>
                  <div className="media-body">
                    <h4 className="media-heading">{item.title}</h4>
                    <p>{item.content}</p>
                    <input
                      name={`quantity-product-${item.id}`}
                      type="number"
                      defaultValue={1}
                      min={1}
                    />
                    <a data-product={item.id} className="price">
                      {item.price} USD
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
