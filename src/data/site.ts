// Client facts only (veon/client.json, ids in comments). Nothing here is invented.

export const contacts = {
  phoneHref: "tel:+380679625882", // B-020
  phoneText: "+380 67 962 58 82",
  telegram: "https://t.me/+380679625882", // B-023
  viber: "viber://chat/?number=380679625882",
  whatsapp: "https://wa.me/380679625882",
  email: "prolendinvest@gmail.com", // B-021, spelled as on the client site
  address: "с. Солонка, вул. Стрийська, 28", // B-022
  mapHref: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Солонка, вулиця Стрийська, 28"),
};

export const socials = [ // B-024
  { name: "Instagram", href: "https://www.instagram.com/proland_invest/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100076461090494" },
  { name: "YouTube", href: "https://www.youtube.com/@PROLndInvest" },
];

export const nav = [
  { id: "plots", label: "Ділянки" },
  { id: "documents", label: "Документи" },
  { id: "networks", label: "Мережі" },
  { id: "build", label: "Будівництво" },
  { id: "invest", label: "Інвесторам" },
  { id: "team", label: "Команда" },
  { id: "contacts", label: "Контакти" },
];

export type Kind = "plots" | "houses" | "commercial";
export interface Item {
  kind: Kind;
  title: string;
  place: string;
  area: string;
  purpose: string;
  price: string;
  img?: string; // base name in public/img, widths 160/360
  alt?: string;
}

// B-014, B-015
export const items: Item[] = [
  { kind: "plots", title: "Ділянка у Брюховичах", place: "Брюховичі", area: "7,5 сот", purpose: "уточнюйте в менеджера", price: "91 999 $", img: "plot-bryukhovychi", alt: "Кадастровий знімок: ділянка 7,5 сот у Брюховичах обведена жовтим контуром" },
  { kind: "plots", title: "Пай у Пустомитах", place: "Пустомити", area: "11,97 сот", purpose: "пай", price: "7 000 $", img: "plot-pustomyty", alt: "Кадастровий знімок: пай 11,97 сот у Пустомитах обведений жовтим контуром" },
  { kind: "houses", title: "Котедж North Yard", place: "Зубра", area: "159 м²", purpose: "котедж", price: "179 998 $", img: "house-northyard", alt: "Котеджі North Yard у Зубрі на етапі будівництва" },
  { kind: "houses", title: "Котедж у Вороцеві", place: "Вороців", area: "180 м²", purpose: "котедж", price: "98 000 $" },
  { kind: "houses", title: "Триповерховий таунхаус", place: "Львів, вул. Варшавська, 171", area: "три поверхи", purpose: "таунхаус", price: "364 000 $", img: "house-townhouse", alt: "Триповерховий таунхаус на вулиці Варшавській у Львові" },
  { kind: "commercial", title: "Виробничо-складський комплекс", place: "Холодновідка", area: "", purpose: "виробництво, склад", price: "825 $/м²" },
];

// B-011: prices «від» exactly as on the client site; the rest «ціна договірна».
export const services = [
  { name: "Присвоєння кадастрового номера за держактом", price: "від 5 000 грн" },
  { name: "Кадастровий номер за документами на будинок", price: "від 6 000 грн" },
  { name: "Розподіл та об'єднання ділянок", price: "від 4 000 грн" },
  { name: "Зміна конфігурації ділянки", price: "від 4 000 грн" },
  { name: "Приватизація земельної ділянки", price: "від 10 000 грн" },
  { name: "Зміна цільового призначення за наявності ДПТ", price: "від 12 000 грн" },
  { name: "Геологія та обстеження ґрунтів", price: "від 30 000 грн" },
  { name: "Топографічна зйомка", price: "ціна договірна" },
  { name: "Винесення меж в натуру", price: "ціна договірна" },
  { name: "Геодезичні роботи", price: "ціна договірна" },
  { name: "Експертна грошова оцінка", price: "ціна договірна" },
  { name: "Нормативна грошова оцінка", price: "ціна договірна" },
];

// B-003 + images.json (portraits from the «Про нас» page)
export const team = [
  { name: "Павлик Тарас Михайлович", role: "засновник", img: "team-taras" },
  { name: "Байков Сергій Андрійович", role: "директор", img: "team-serhii" },
  { name: "Павлик Володимир Михайлович", role: "заступник директора", img: "team-volodymyr" },
  { name: "Собчук Марина Дмитрівна", role: "керівник офісу", img: "team-maryna" },
];

// B-007, wording as on the client site, period not stated
export const counters = [
  { v: "755", label: "земельні ділянки" },
  { v: "130", label: "об'єктів будівництва" },
  { v: "883", label: "проєктів" },
  { v: "829", label: "задоволених клієнтів" },
];

// B-032 (step two reworded: talk and site visit)
export const steps = ["Заявка", "Розмова та виїзд на ділянку", "Розрахунок і кошторис", "Договір", "Виконання", "Здача", "Гарантійне обслуговування"];

// B-015
export const investIncludes = ["Ділянка", "Містобудівна документація", "Робочий проєкт", "Мережі", "Будівництво під ключ", "Благоустрій"];

export const futurePages = ["Каталог об'єктів", "Землевпорядні послуги", "Проєктування", "Будівництво", "Підключення мереж", "Юридичний супровід", "Портфоліо", "Про компанію", "Часті запитання"];

export const SOON = "Розділ у розробці";
