import style from "./cart.module.css";
import MasterCardImage from "../../images/masterCard.png";
import VisaImage from "../../images/visa.png";
export const CartPage = () => {
  return (
    <>
      <section className={style.cart}>
        <div className="container">
          <div className={style.cartInner}>
            <div className={style.cartInfoPanel}>
              <h2 className={style.cartQuantityProduct}>2 товара в корзине</h2>
              <button className={style.deleteAllBtn}>Удалить все</button>
            </div>

            <div className={`${style.cartRow} ${style.cartHeader}`}>
              <span>Удалить товар</span>
              <span>Наименование товара</span>
              <span>Цена</span>
              <span>Количество</span>
              <span>Скидка (10%)</span>
              <span>Итого</span>
            </div>

            {/* Список товаров */}
            <div className={style.cartList}>
              {[1, 2].map((item) => (
                <div
                  className={`${style.cartRow} ${style.cartColor}`}
                  key={item}
                >
                  {/* Удалить */}
                  <button className={style.deleteProductBtn}>
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 19 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.00082 2.00024L17.0005 16.9999"
                        stroke="#F9B300"
                        strokeWidth="2.12553"
                        strokeLinecap="round"
                      />
                      <path
                        d="M17.0004 2L2.00071 16.9997"
                        stroke="#F9B300"
                        strokeWidth="2.12553"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>

                  {/* Наименование товара */}
                  <div className={style.productInfo}>
                    <div className={style.productImage}>
                      <img src="" alt="Col" />
                    </div>
                    <div>
                      <p className={style.productName}>Columbia Supremo</p>
                      <p className={style.productDesc}>
                        Мытая, натуральная, смесь
                      </p>
                      <p className={style.productWeight}>250 г.</p>
                    </div>
                  </div>

                  {/* Цена */}
                  <p className={style.productPrice}>270 ₽</p>

                  {/* Количество */}
                  <div className={style.counter}>
                    <button>-</button>
                    <span>1</span>
                    <button>+</button>
                  </div>

                  {/* Скидка */}
                  <p className={style.productSale}>27 ₽</p>

                  {/* Итого */}
                  <p className={style.total}>243 ₽</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className={style.delivery}>
        <div className="container">
          <div className={style.deliveryInner}>
            <h2 className={style.deliveryTitle}>Доставка</h2>
            <form className={style.deliveryForm}>
              <input type="text" placeholder="Имя" />
              <input type="text" placeholder="Страна" />
              <input type="text" placeholder="Фамилия" />
              <input type="text" placeholder="Город" />
              <input type="number" placeholder="Телефон" />
              <input type="text" placeholder="Улица, дом" />
              <input type="email" placeholder="Email" />
              <input type="number" placeholder="Почтовый индекс" />
            </form>
          </div>
        </div>
      </section>
      <section className={style.payment}>
        <div className="container">
          <div className={style.paymentInner}>
            <div className={style.paymentInfoPanel}>
              <h2 className={style.paymentTitle}>
                Итог: <span>486 ₽</span>
              </h2>
              <div className={style.paymentImgBlock}>
                <img src={MasterCardImage} alt={MasterCardImage} />
                <img src={VisaImage} alt={VisaImage} />
              </div>
            </div>
            <p className={style.subtotal}>Подытог: 540 ₽</p>
            <p className={style.sale}>Скидка: 54 ₽ (10%)</p>
            <div className={style.deliveryChoice}>
              <p className={style.deliverySubtitle}>Доставка:</p>
              <form action="" className={style.choiceDeliveryForm}>
                <label>
                  <input type="radio" />
                  СДЭК - до двери 390 ₽
                </label>
                <label>
                  <input type="radio" />
                  Почта России 300 ₽
                </label>

                <label>
                  <input type="radio" /> DPD - курьер, 3 дн 427 ₽
                </label>
              </form>
            </div>
            <button className={style.payBtn}>Оплатить заказ</button>
            <p className={style.confidentText}>
              Ваши персональные данные будут использоваться для управления
              доступом к вашей учетной записи и для других целей, описанных в
              нашем документе политика конфиденциальности.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
