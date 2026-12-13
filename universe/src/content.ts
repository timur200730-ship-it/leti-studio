export type Track = {
  id: string;
  title: string;
  subtitle: string;
  mood: string;
  audioUrl?: string;
  cover?: string;
  published: boolean;
};

export const tracks: Track[] = [
  { id: "poka-my-verim", title: "Пока мы верим", subtitle: "ЛеТИ", mood: "Вера и движение", published: false },
  { id: "ne-sudi", title: "Не суди", subtitle: "ЛеТИ", mood: "Чувства и принятие", published: false },
  { id: "shag-za-shagom", title: "Шаг за шагом", subtitle: "ЛеТИ", mood: "Путь вперёд", published: false },
  { id: "poka-ya-veru", title: "Пока я верю", subtitle: "ЛеТИ", mood: "Надежда", published: false },
  { id: "ne-otpuskay-mechtu", title: "Не отпускай мечту", subtitle: "ЛеТИ", mood: "Вдохновение", published: false },
  { id: "poka-gorit-gorizont", title: "Пока горит горизонт", subtitle: "ЛеТИ", mood: "Преодоление", published: false },
  { id: "rocky-ne-sdavaisya", title: "Rocky (Не сдавайся)", subtitle: "ЛеТИ", mood: "Сила духа", published: false },
  { id: "ne-sluchaino", title: "Не случайно", subtitle: "ЛеТИ", mood: "История о встрече", published: false },
  { id: "364-dnya", title: "364 дня", subtitle: "ЛеТИ", mood: "Время и выбор", published: false },
];

export const characters = [
  { id: "tim", name: "Тим", note: "Персонаж вселенной", initials: "Т" },
  { id: "leya", name: "Лея", note: "Персонаж вселенной", initials: "Л" },
  { id: "mira", name: "Мира", note: "Персонаж вселенной", initials: "М" },
  { id: "max", name: "Макс", note: "Персонаж вселенной", initials: "М" },
  { id: "sonya", name: "Соня", note: "Персонаж вселенной", initials: "С" },
  { id: "vera", name: "Вера", note: "Персонаж вселенной", initials: "В" },
  { id: "artem", name: "Артём", note: "Персонаж вселенной", initials: "А" },
  { id: "alisa", name: "Алиса", note: "Персонаж вселенной", initials: "А" },
];