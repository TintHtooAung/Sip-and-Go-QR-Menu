export type Price = {
  label: string
  amount: number
}

export type MenuItem = {
  nameMy: string
  nameEn: string
  note?: string
  prices: Price[]
}

export type MenuCategory = {
  id: string
  titleMy: string
  titleEn: string
  items: MenuItem[]
}

export const shop = {
  name: 'Sip & Go',
  kind: 'ကော်ဖီဆိုင်',
  tagline: 'တစ်ခွက်ယူပြီး သွားလိုက်ပါ',
  hours: 'နေ့စဉ် ၇:၀၀ နာရီ – ၇:၀၀ နာရီ',
  note: 'ဈေးနှုန်းများ ပြောင်းလဲနိုင်ပါသည်',
}

const hotIced = (hot: number, iced: number): Price[] => [
  { label: 'ပူ', amount: hot },
  { label: 'အေး', amount: iced },
]

const one = (amount: number, label = 'တစ်ခု'): Price[] => [{ label, amount }]

export const categories: MenuCategory[] = [
  {
    id: 'coffee',
    titleMy: 'ကော်ဖီ',
    titleEn: 'Coffee',
    items: [
      {
        nameMy: 'အက်စ်ပရက်ဆို',
        nameEn: 'Espresso',
        prices: one(3500),
      },
      {
        nameMy: 'အမေရိကာနို',
        nameEn: 'Americano',
        prices: hotIced(4500, 5000),
      },
      {
        nameMy: 'လက်တေး',
        nameEn: 'Latte',
        prices: hotIced(5500, 6000),
      },
      {
        nameMy: 'ကက်ပူချီနို',
        nameEn: 'Cappuccino',
        prices: hotIced(5500, 6000),
      },
      {
        nameMy: 'မိုကာ',
        nameEn: 'Mocha',
        prices: hotIced(6000, 6500),
      },
      {
        nameMy: 'ဗနီလာ လက်တေး',
        nameEn: 'Vanilla Latte',
        prices: hotIced(6000, 6500),
      },
      {
        nameMy: 'ကယ်ရာမယ် မက်ကီရာတို',
        nameEn: 'Caramel Macchiato',
        prices: hotIced(6500, 7000),
      },
      {
        nameMy: 'ကိုးဒ်ဘရူး',
        nameEn: 'Cold Brew',
        note: 'အေးသာ',
        prices: one(5500),
      },
    ],
  },
  {
    id: 'tea',
    titleMy: 'လက်ဖက်ရည်',
    titleEn: 'Tea',
    items: [
      {
        nameMy: 'မြန်မာလက်ဖက်ရည်',
        nameEn: 'Burmese Milk Tea',
        prices: hotIced(2500, 3000),
      },
      {
        nameMy: 'လီမွန်တီး',
        nameEn: 'Lemon Tea',
        prices: hotIced(3000, 3500),
      },
      {
        nameMy: 'ဂရင်းတီး',
        nameEn: 'Green Tea',
        prices: hotIced(3000, 3500),
      },
      {
        nameMy: 'ထိုင်းလက်ဖက်ရည်',
        nameEn: 'Thai Milk Tea',
        prices: hotIced(4000, 4500),
      },
      {
        nameMy: 'ပျားရည်လီမွန်',
        nameEn: 'Honey Lemon',
        prices: hotIced(4000, 4500),
      },
    ],
  },
  {
    id: 'other',
    titleMy: 'တခြားသောက်စရာ',
    titleEn: 'Other drinks',
    items: [
      {
        nameMy: 'ဟော့ချောကလက်',
        nameEn: 'Hot Chocolate',
        prices: hotIced(5000, 5500),
      },
      {
        nameMy: 'မက်ချာ လက်တေး',
        nameEn: 'Matcha Latte',
        prices: hotIced(6000, 6500),
      },
      {
        nameMy: 'လတ်လတ်ဆတ်ဆတ် လိမ္မော်ရည်',
        nameEn: 'Fresh Orange Juice',
        prices: one(5000),
      },
      {
        nameMy: 'နို့',
        nameEn: 'Fresh Milk',
        prices: hotIced(3000, 3500),
      },
      {
        nameMy: 'ရေသန့်',
        nameEn: 'Bottled Water',
        prices: one(1000),
      },
    ],
  },
  {
    id: 'snacks',
    titleMy: 'အဆာပြေမုန့်',
    titleEn: 'Snacks',
    items: [
      {
        nameMy: 'ခရော်ဆွန့်',
        nameEn: 'Croissant',
        prices: one(4000),
      },
      {
        nameMy: 'ချောကလက်ကိတ်',
        nameEn: 'Chocolate Cake',
        prices: one(5500),
      },
      {
        nameMy: 'ငှက်ပျောကိတ်',
        nameEn: 'Banana Cake',
        prices: one(4500),
      },
      {
        nameMy: 'ကြက်သားဆန်းဒ်ဝစ်ချ်',
        nameEn: 'Chicken Sandwich',
        prices: one(6500),
      },
      {
        nameMy: 'ကွတ်ကီး',
        nameEn: 'Cookie',
        prices: one(2500),
      },
    ],
  },
]

export const formatKyat = (amount: number): string =>
  `${new Intl.NumberFormat('en-US').format(amount)} ကျပ်`
