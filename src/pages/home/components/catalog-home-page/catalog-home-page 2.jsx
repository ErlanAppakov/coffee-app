import style from "./catalog-home.module.css";
import catalogProductsListDb from "../../../../../catalog-products-list.json";
import catalogHomeImage from "../../../../images/catalog-home.png";
import { DiscountSection } from "../discount-section/discount-section";
import { Link, useParams } from "react-router-dom";
import productDb from '../../../../../products.json'

export const CatalogHomePage = () => {
  const { category } = useParams();
  const data =productDb[category]
  console.log(data);
  
  return (
    <section
      className={style.catalogList}
      style={{ backgroundImage: `url(${catalogHomeImage})` }}
    >
      <div className="container">
        <h2 id="catalog" className={style.catalogProductsTitle}>
          Каталоги нашей продукции
        </h2>
        <ul className={style.catalogProductsList}>
          {catalogProductsListDb.map(({ id, title, image }) => (
            <li key={id}>
              <div className={style.catalogProductsCard}>
                <div className={style.catalogProductsCardImageWrapper}>
                  <img src={image} alt="" />
                </div>
                <p className={style.title}>{title}</p>
                <Link to="/products-page" className={style.catalogBuy}>
                  Купить
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <DiscountSection />
    </section>
  );
};
