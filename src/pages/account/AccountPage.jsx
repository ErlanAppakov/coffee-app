import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/slices/userSlice";
import style from "./account.module.css";

export const AccountPage = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  if (!user) return null;

  return (
    <section className={style.account}>
      <div className="container">
        <h1 className={style.title}>Личный кабинет</h1>

        <div className={style.card}>
          <div className={style.infoBlock}>
            <h2 className={style.subtitle}>Данные пользователя</h2>

            <div className={style.infoRow}>
              <span>Имя:</span> <p>{user.name}</p>
            </div>

            <div className={style.infoRow}>
              <span>Email:</span> <p>{user.email}</p>
            </div>

            <div className={style.infoRow}>
              <span>Роль:</span> <p>{user.role}</p>
            </div>

            <div className={style.infoRow}>
              <span>Скидка:</span> <p>{user.discount || 0}%</p>
            </div>

            <button
              className={style.logoutBtn}
              onClick={() => dispatch(logout())}
            >
              Выйти из аккаунта
            </button>
          </div>

          {user.orders?.length > 0 && (
            <div className={style.ordersBlock}>
              <h2 className={style.subtitle}>Мои заказы</h2>
              {user.orders.map((order) => (
                <div key={order.id} className={style.orderCard}>
                  <p>
                    <strong>ID заказа:</strong> {order.id}
                  </p>
                  <p>
                    <strong>Дата:</strong> {order.date}
                  </p>
                  <p>
                    <strong>Статус:</strong> {order.status}
                  </p>
                  <div className={style.items}>
                    {order.items.map((item, idx) => (
                      <div key={idx} className={style.item}>
                        <span>{item.title}</span>
                        <span>{item.weight}</span>
                        <span>{item.price} ₽</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
