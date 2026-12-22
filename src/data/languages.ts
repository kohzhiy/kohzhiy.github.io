export const languages = {
    en: {
        label: "English",
        greeting: "Hi! I'm ",
        name: "Eleanor",
        ending: ".",
        flower: "bluebell",
        flowerName: "Bluebell",
        color: "var(--faded-denim)",
    },
    ja: {
        label: "日本語",
        greeting: "初めまして、",
        name: "エレノア",
        ending: "です。",
        flower: "sakura",
        flowerName: "桜",
        color: "var(--dusty-rose)",
    },
    zh: {
        label: "中文",
        greeting: "你好，我是 ",
        name: "之怡",
        ending: "。",
         flower: "orchid",
        flowerName: "兰花",
        color: "var(--muted-rose)",
    },
    ko: {
        label: "한국어",
        greeting: "안녕하세요, ",
        name: "엘라노어",
        ending: "입니다.",
        flower: "hibiscus",
        flowerName: "무궁화",
        color: "var(--antique-rose)",
    }
} as const

export type Language = keyof typeof languages

export type FlowerType = (typeof languages)[Language]['flower']

