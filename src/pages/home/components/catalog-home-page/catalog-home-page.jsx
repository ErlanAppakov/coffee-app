import { useEffect, useState } from "react";
import style from "./catalog-home.module.css";
import { catalogAPI } from "../../../../services/api";
import catalogHomeImage from "../../../../images/catalog-home.png";
import { DiscountSection } from "../discount-section/discount-section";
import { Link } from "react-router-dom";

export const CatalogHomePage = () => {
  const [catalogProductsListDb, setCatalogProductsListDb] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const data = await catalogAPI.getAll();
        setCatalogProductsListDb(data);
      } catch (error) {
        console.error("Error fetching catalog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, []);

  if (loading) {
    return <div>Загрузка...</div>;
  }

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
          {catalogProductsListDb.map(({ id, title, image, category }) => (
            <li key={id}>
              <div className={style.catalogProductsCard}>
                <div className={style.catalogProductsCardImageWrapper}>
                  <img src={image} alt="" />
                </div>
                <p className={style.title}>{title}</p>
                <Link to={`/catalog/${category}`} className={style.catalogBuy}>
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
