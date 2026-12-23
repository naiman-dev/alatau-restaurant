export const cats = [
  "Национальная кухня|Ұлттық тағамдар|Kazakh classics",
  "Закуски|Тіскебасарлар|Starters",
  "Салаты|Салаттар|Salads",
  "Супы|Сорпалар|Soups",
  "Горячее|Ыстық тағамдар|Mains",
  "Стейки|Стейктер|Steaks",
  "Десерты|Тәттілер|Desserts",
  "Напитки|Сусындар|Drinks",
];
export const initial =
  `Бешбармак|Бесбармақ|Beshbarmak;Конина, тесто, лук|Жылқы еті, қамыр, пияз|Horse meat, noodles, onion;1
Баурсаки|Бауырсақ|Baursak;Мука, молоко, дрожжи|Ұн, сүт, ашытқы|Flour, milk, yeast;12
Плов|Палау|Pilaf;Рис, морковь, баранина|Күріш, сәбіз, қой еті|Rice, carrot, lamb
Казы|Қазы|Kazy;Конина, чеснок|Жылқы еті, сарымсақ|Horse meat, garlic
Манты|Мәнті|Manti;Говядина, тесто, лук|Сиыр еті, қамыр, пияз|Beef, dough, onion;1
Сыры|Ірімшіктер|Cheese board;Сыр, мёд, орехи|Ірімшік, бал, жаңғақ|Cheese, honey, nuts;23
Баклажан|Баялды|Aubergine;Баклажан, гранат, йогурт|Баялды, анар, йогурт|Aubergine, pomegranate, yoghurt;2
Тартар|Тартар|Tartare;Лосось, каперсы, лимон|Албырт, каперс, лимон|Salmon, capers, lemon;4
Брускетта|Брускетта|Bruschetta;Хлеб, томаты, базилик|Нан, қызанақ, райхан|Bread, tomatoes, basil;1
Летний|Жазғы салат|Summer salad;Томаты, огурцы, лук|Қызанақ, қияр, пияз|Tomato, cucumber, onion
Цезарь|Цезарь|Caesar;Курица, сыр, гренки|Тауық, ірімшік, кепкен нан|Chicken, cheese, croutons;12
Печёная свёкла|Піскен қызылша|Roasted beets;Свёкла, сыр, орехи|Қызылша, ірімшік, жаңғақ|Beetroot, cheese, nuts;23
Греческий|Грек салаты|Greek salad;Фета, маслины, огурцы|Фета, зәйтүн, қияр|Feta, olives, cucumber;2
Шурпа|Сорпа|Shurpa;Баранина, картофель|Қой еті, картоп|Lamb, potatoes
Тыквенный крем|Асқабақ сорпасы|Pumpkin soup;Тыква, сливки|Асқабақ, кілегей|Pumpkin, cream;2
Грибной крем|Саңырауқұлақ сорпасы|Mushroom soup;Грибы, сливки|Саңырауқұлақ, кілегей|Mushrooms, cream;2
Кеспе|Кеспе|Kespe;Лапша, говядина|Кеспе, сиыр еті|Noodles, beef;1
Форель|Бақтақ|Trout;Форель, лимон|Бақтақ, лимон|Trout, lemon;4
Каре ягнёнка|Қозы қабырғасы|Lamb rack;Ягнёнок, тимьян|Қозы еті, жебіршөп|Lamb, thyme
Цыплёнок|Балапан|Spring chicken;Курица, картофель|Тауық, картоп|Chicken, potatoes
Овощи гриль|Гриль көкөністері|Grilled vegetables;Перец, кабачок|Бұрыш, кәді|Peppers, courgette
Рибай|Рибай|Ribeye;Говядина, соль|Сиыр еті, тұз|Beef, salt
Филе миньон|Филе миньон|Filet mignon;Вырезка, розмарин|Сүбе, гүлшетен|Tenderloin, rosemary
Стриплойн|Стриплойн|Striploin;Говядина, перец|Сиыр еті, бұрыш|Beef, pepper
Чизкейк|Чизкейк|Cheesecake;Сыр, печенье, ягоды|Ірімшік, печенье, жидек|Cream cheese, biscuits, berries;125
Фондан|Фондан|Fondant;Шоколад, яйцо, мука, сливки|Шоколад, жұмыртқа, ұн, кілегей|Chocolate, egg, flour, cream;125
Медовик|Бал торты|Honey cake;Мёд, мука, сметана, яйцо|Бал, ұн, қаймақ, жұмыртқа|Honey, flour, sour cream, egg;125
Чай|Шай|Tea;Чёрный чай, чабрец|Қара шай, жебіршөп|Black tea, thyme
Лимонад|Лимонад|Lemonade;Ягоды, лимон, мята|Жидек, лимон, жалбыз|Berries, lemon, mint
Латте|Латте|Latte;Эспрессо, молоко|Эспрессо, сүт|Espresso, milk;2`
    .split("\n")
    .map((s, id) => {
      let [name, ingredients, allergens = "0"] = s.split(";");
      return {
        name,
        id,
        ingredients,
        allergens,
        img: id + ".webp",
        category: [5, 9, 13, 17, 21, 24, 27, 30].findIndex((n) => id < n),
        weight: [
          450, 150, 360, 180, 300, 220, 180, 160, 140, 200, 250, 180, 200, 350,
          300, 300, 350, 400, 350, 450, 200, 350, 250, 300, 150, 130, 160, 600,
          350, 250,
        ][id],
        price: [
          6800, 900, 4300, 3800, 3200, 5400, 2900, 4200, 2100, 1800, 3200, 2400,
          2700, 2900, 2100, 2200, 2300, 6400, 7800, 4900, 2400, 12300, 10900,
          9800, 2400, 2600, 2100, 1400, 1700, 1300,
        ][id],
      };
    });

export const available = (date, zone, n, now) =>
  Array.from({ length: 11 }, (_, i) => i + 12 + ":00").filter(
    (h) =>
      date + "T" + h > now && (+date.slice(-2) + parseInt(h) + zone + n) % 4,
  );
