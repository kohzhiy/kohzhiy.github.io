export const languages = {
    en: {
        label: "English",
        greeting: "Hi! I'm ",
        name: "Eleanor",
        ending: ".",
        displayNum: "01",
        flower: "bluebell",
        flowerName: "Bluebell",
        color: "var(--faded-denim)",
    },
    ja: {
        label: "日本語",
        greeting: "初めまして、",
        name: "エレノア",
        ending: "です。",
        displayNum: "02",
        flower: "sakura",
        flowerName: "桜 (sakura)",
        color: "var(--dusty-rose)",
    },
    zh: {
        label: "中文",
        greeting: "你好，我是 ",
        name: "之怡",
        ending: "。",
        displayNum: "03",
        flower: "orchid",
        flowerName: "蝴蝶兰 (butterfly orchid)",
        color: "var(--muted-rose)",
    },
    ko: {
        label: "한국어",
        greeting: "안녕하세요, ",
        name: "엘라노어",
        ending: "입니다.",
        displayNum: "04",
        flower: "hibiscus",
        flowerName: "무궁화 (rose of sharon)",
        color: "var(--antique-rose)",
    }
} as const

export type Language = keyof typeof languages

export type FlowerType = (typeof languages)[Language]['flower']

