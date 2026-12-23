import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  Shell,
  Gallery,
  Lead,
  Modal,
  useRoute,
  useStore,
  state,
  money,
  Heart,
} from "./ui";
import { initial, cats, available } from "./menu.mjs";
import "@fontsource/cormorant-garamond/500.css";
const Admin = lazy(() => import("./admin"));
function App() {
  const r = useRoute(),
    [l, L] = useStore("lang", 0),
    t = (s) => s?.split("|")[l] || s?.split("|")[0];
  document.documentElement.lang = ["ru", "kk", "en"][l];
  const [items, S] = useStore("menu", initial),
    [fav, F] = useStore("fav", []),
    [dish, D] = state<any>(),
    [q, Q] = state(""),
    [cat, C] = state(-1);
  const menu = t("Меню|Мәзір|Menu"),
    about = t("О ресторане|Мейрамхана|Our story"),
    book = t("Забронировать|Үстел таңдау|Reserve a table"),
    gallery = t("Галерея|Галерея|Gallery"),
    events = t("Банкеты|Банкеттер|Private dining"),
    contact = t("Контакты|Байланыс|Contact");
  const cta = (
    <a className="cta" href="#book">
      {book} ↗
    </a>
  );
  const story = (
    <section className="split">
      <img loading="lazy" src="extra1.webp" alt={menu} />
      <div>
        <small>01 / {about}</small>
        <h2>
          {t(
            "Между городом и горами|Қала мен таудың арасында|Between city and peaks",
          )}
        </h2>
        <p>
          {t(
            "Идея Alatau родилась за семейным дастарханом. Здесь тонко раскатывают тесто, долго томят бульон и ставят большое блюдо в центр стола.|Alatau идеясы отбасылық дастарқанда дүниеге келді. Мұнда қамырды жұқа жайып, сорпаны ұзақ қайнатып, табақты ортаға қояды.|Alatau began around a family table. We roll dough paper-thin, simmer broth for hours and place a generous platter at the centre.",
          )}
        </p>
        <h3>{t("Слово шефа|Аспаз сөзі|Chef’s note")}</h3>
        {t(
          "Дым саксаула, соль и время — даём продукту говорить за себя.|Сексеуілдің түтіні, тұз бен уақыт тағамның дәмін ашады.|Wood smoke, salt and time let each ingredient speak.",
        )}
      </div>
    </section>
  );
  const photos = (
    <section>
      <h2>{gallery}</h2>
      <Gallery images={["hero.webp", "extra2.webp", "extra1.webp"]} />
    </section>
  );
  const party = (
    <section className="split">
      <div>
        <h2>{events}</h2>
        <p>
          {t(
            "Отдельный зал для семейных ужинов и торжеств. Укажите повод в комментарии к брони.|Отбасылық кеш пен тойға арналған жеке зал. Себебін брондау кезінде жазыңыз.|A private room for family dinners and celebrations. Leave the occasion in your booking notes.",
          )}
        </p>
        {cta}
      </div>
      <img loading="lazy" src="extra2.webp" alt={events} />
    </section>
  );
  const contacts = (
    <section>
      <h2>{contact}</h2>
      <p>
        {t(
          "Алматы · предгорья Заилийского Алатау · ежедневно|Алматы · Іле Алатауының бөктері · күн сайын|Almaty · Trans-Ili Alatau foothills · daily",
        )}{" "}
        12:00 — 23:00
      </p>
      <a href="#book">{book} →</a>
      <details>
        <summary>{t("Написать нам|Бізге жазыңыз|Contact us")}</summary>
        <Lead
          labels={t(
            "Имя;Телефон;Комментарий;Оставить заявку;Демо · данные не отправлены;Запрос принят;Ошибка отправки|Аты;Телефон;Пікір;Өтінім беру;Демо · жіберілмеді;Өтінім қабылданды;Жіберу қатесі|Name;Phone;Comment;Send request;Demo · nothing sent;Request accepted;Send failed",
          ).replaceAll(";", "|")}
        />
      </details>
    </section>
  );
  const cards = (a) => (
    <div className="grid">
      {!a.length && t("Ничего не найдено|Ештеңе табылмады|No matches")}
      {a.map((x) => (
        <div key={x.id}>
          <button className="dish" onClick={() => D(x)}>
            <img loading="lazy" src={x.img} alt="" />
            <h3>{t(x.name)}</h3>
            {t(x.ingredients)}
          </button>
          <div className="row line">
            {money(x.price)}
            <button
              aria-label={t("Избранное|Таңдаулы|Favourite")}
              onClick={() =>
                F(
                  fav.includes(x.id)
                    ? fav.filter((i) => i !== x.id)
                    : [...fav, x.id],
                )
              }
            >
              <Heart fill={fav.includes(x.id) ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
  const pages = {
    home: (
      <>
        <div className="hero">
          <small>
            {t("Алматы • Казахстан|Алматы • Қазақстан|Almaty • Kazakhstan")}
          </small>
          <h1>Alatau</h1>
          <p>
            {t(
              "Современная казахская кухня|Заманауи қазақ асханасы|Contemporary Kazakh dining",
            )}
          </p>
          {cta}
          <a href="#menu">{menu} ↓</a>
        </div>
        {story}
        <section>
          <h2>{t("Выбор шефа|Аспаз таңдауы|Chef’s selection")}</h2>
          {cards(items.slice(0, 3))}
          <a href="#menu">{menu} →</a>
        </section>
        {photos}
        {party}
        {contacts}
      </>
    ),
    about: story,
    gallery: photos,
    events: party,
    contact: contacts,
    book: <Booking t={t} book={book} />,
    admin: (
      <Suspense fallback="…">
        <Admin items={items} save={S} initial={initial} />
      </Suspense>
    ),
    menu: (
      <section>
        <h1>{menu}</h1>
        <div className="row">
          <input
            type="search"
            placeholder={t("Поиск|Іздеу|Search")}
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
          <select
            aria-label={menu}
            value={cat}
            onChange={(e) => C(+e.target.value)}
          >
            {["Избранное|Таңдаулы|Favourites", "Все|Барлығы|All", ...cats].map(
              (s, i) => (
                <option key={s} value={i - 2}>
                  {t(s)}
                </option>
              ),
            )}
          </select>
        </div>
        {cards(
          items.filter(
            (x) =>
              (cat === -1 ||
                (cat === -2 ? fav.includes(x.id) : x.category === cat)) &&
              (t(x.name) + " " + t(x.ingredients))
                .toLowerCase()
                .includes(q.toLowerCase()),
          ),
        )}
      </section>
    ),
  };
  return (
    <Shell
      r={r}
      brand="ALATAU"
      links={{ menu, about, gallery, events, contact, book }}
      actions={
        <select
          aria-label="Language"
          value={l}
          onChange={(e) => L(+e.target.value)}
        >
          {["RU", "ҚАЗ", "EN"].map((v, i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      }
      footer={<a href="#admin">ALATAU · DEMO / CMS</a>}
    >
      {pages[r]}
      {dish && (
        <Modal close={() => D(null)}>
          <img src={dish.img} alt="" />
          <h2>{t(dish.name)}</h2>
          <p>
            {t(cats[dish.category])} · {t(dish.ingredients)} · {dish.weight}{" "}
            {dish.category === 7 ? "ml" : "g"} · {money(dish.price)}
          </p>
          {t("Аллергены|Аллергендер|Allergens")} —{" "}
          {[...dish.allergens]
            .map((n) =>
              t(
                [
                  "не указаны|көрсетілмеген|unspecified",
                  "глютен|глютен|gluten",
                  "молоко|сүт|milk",
                  "орехи|жаңғақ|nuts",
                  "рыба|балық|fish",
                  "яйца|жұмыртқа|eggs",
                ][n],
              ),
            )
            .join(", ")}
        </Modal>
      )}
      {!pages[r] && <h1>404</h1>}
    </Shell>
  );
}
function Booking({ t, book }) {
  const now = () => new Date(Date.now() + 18e6).toISOString().slice(0, 16);
  const [date, A] = state(now().slice(0, 10)),
    [zone, Z] = state(0),
    [n, N] = state(2),
    [pending, P] = state<any>(),
    [saved, B] = useStore("booking", null),
    [err, E] = state(false);
  const zones = [
    "Зал|Зал|Dining room",
    "Терраса|Терраса|Terrace",
    "Отдельный зал|Жеке зал|Private room",
  ];
  const times = available(date, zone, n, now());
  const o = pending || saved;
  return (
    <section>
      <h1>{book}</h1>
      <p>
        {t(
          "Демо · без отправки · время Алматы|Демо · жіберілмейді · Алматы уақыты|Demo · no submission · Almaty time",
        )}
      </p>
      {err &&
        t("Выберите другое время|Басқа уақыт таңдаңыз|Choose another time")}
      {o ? (
        <>
          <h3>
            {saved
              ? t("Демобронь сохранена|Демо бронь сақталды|Demo booking saved")
              : t("Проверьте данные|Деректерді тексеріңіз|Review details")}
          </h3>
          <p>
            {o.date} · {o.time} · {t(zones[o.zone])} × {o.n}
            <br />
            {o.name} · {o.phone}
            <br />
            {o.comment}
          </p>
          {pending && (
            <button
              className="cta"
              onClick={() => {
                if (o.date + "T" + o.time > now()) {
                  B(o);
                  E(false);
                } else E(true);
                P(null);
              }}
            >
              {t("Подтвердить|Растау|Confirm")}
            </button>
          )}
          <button
            onClick={() => {
              B(null);
              P(null);
            }}
          >
            {t("Отменить|Бас тарту|Cancel")}
          </button>
        </>
      ) : (
        <Lead
          labels={t(
            "Имя;Телефон;Комментарий;Продолжить|Аты;Телефон;Пікір;Жалғастыру|Name;Phone;Comment;Continue",
          ).replaceAll(";", "|")}
          done={(v) => P({ ...v, date, zone, n })}
          extra={
            <>
              <label>
                {t("Дата|Күн|Date")}
                <input
                  type="date"
                  required
                  min={now().slice(0, 10)}
                  value={date}
                  onChange={(e) => A(e.target.value)}
                />
              </label>
              <label>
                {t("Гости|Қонақтар|Guests")}
                <input
                  type="number"
                  min="1"
                  max="12"
                  required
                  value={n || ""}
                  onChange={(e) => N(+e.target.value)}
                />
              </label>
              <label>
                {t("Зона|Орын|Area")}
                <select value={zone} onChange={(e) => Z(+e.target.value)}>
                  {zones.map((s, i) => (
                    <option key={i} value={i}>
                      {t(s)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Свободное время|Бос уақыт|Available times")}
                <select name="time" required>
                  {!times.length && (
                    <option value="">
                      {t("Нет мест|Орын жоқ|Unavailable")}
                    </option>
                  )}
                  {times.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </label>
            </>
          }
        />
      )}
    </section>
  );
}
createRoot(document.getElementById("root")).render(<App />);
