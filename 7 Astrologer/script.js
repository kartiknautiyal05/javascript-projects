const zodiacSigns = [
  "Capricorn ♑",
  "Aquarius ♒",
  "Pisces ♓",
  "Aries ♈",
  "Taurus ♉",
  "Gemini ♊",
  "Cancer ♋",
  "Leo ♌",
  "Virgo ♍",
  "Libra ♎",
  "Scorpio ♏",
  "Sagittarius ♐",
];

// Base on Date, Size 31
const compliments = [
  "You have a brilliant mind 💡",
  "Your smile lights up the room 😊",
  "You’re incredibly thoughtful 🌸",
  "You make people feel valued 🤝",
  "Your creativity is inspiring 🎨",
  "You’re a great listener 👂",
  "You bring positive energy 🌞",
  "You’re stronger than you think 💪",
  "You have a kind heart ❤️",
  "Your ideas are always fresh 🌱",
  "You’re dependable and trustworthy 🔒",
  "You make challenges look easy 🏆",
  "You’re full of wisdom 📚",
  "You spread joy wherever you go 🌈",
  "You’re a natural leader ⭐",
  "You have a calming presence 🌊",
  "You’re adventurous and brave 🗺️",
  "You’re always improving 🔄",
  "You’re generous with your time ⏳",
  "You inspire confidence ✨",
  "You’re wonderfully unique 🌟",
  "You make learning fun 🎓",
  "You’re patient and understanding 🤗",
  "You’re full of good vibes 🎶",
  "You’re resilient and determined 🛡️",
  "You’re a problem solver 🔧",
  "You’re uplifting and motivating 🚀",
  "You’re thoughtful in every detail 📝",
  "You’re a ray of sunshine ☀️",
  "You’re simply unforgettable 🌌",
  "You make the world better 🌍",
];

// size 20
const victimCardCompliments = [
  "You’ve been through so much, yet you still shine ✨",
  "Even in tough times, your courage inspires 💪",
  "You turn pain into power 🔥",
  "Your scars tell a story of strength 📖",
  "You’ve faced storms and still stand tall 🌩️",
  "Despite challenges, you radiate positivity 🌈",
  "You carry your struggles with grace 🌸",
  "Your resilience is unmatched 🛡️",
  "You’ve overcome more than most could handle 🌍",
  "Your strength grows with every setback 🌱",
  "You rise higher after every fall 🦅",
  "You’ve turned hardships into wisdom 📚",
  "Your perseverance is admirable 🚀",
  "You’ve proven pain doesn’t define you 🌟",
  "You inspire others by surviving and thriving 🌞",
  "You’ve faced darkness but still bring light 🔦",
  "Your journey shows incredible bravery 🗺️",
  "You’ve conquered battles silently yet powerfully ⚔️",
  "You transform struggles into motivation 🔄",
  "You’re living proof that resilience wins 🏆",
];

// size is 30
const recommendations = [
  "Read at least 10 pages of a book 📚",
  "Practice coding for 30 minutes 💻",
  "Drink enough water to stay hydrated 💧",
  "Take a 15-minute walk 🚶",
  "Review your notes before bed 📝",
  "Meditate for 10 minutes 🧘",
  "Sleep at least 7 hours 😴",
  "Write down 3 things you’re grateful for 🌸",
  "Limit social media scrolling 📵",
  "Eat a healthy meal 🥗",
  "Revise one old topic daily 🔄",
  "Try solving a new problem 🧩",
  "Organize your study desk 🪑",
  "Listen to a motivational podcast 🎧",
  "Practice deep breathing 🌬️",
  "Spend time with family/friends ❤️",
  "Learn one new word daily 📖",
  "Do 20 minutes of exercise 🏋️",
  "Plan tomorrow’s tasks tonight 📅",
  "Avoid procrastination 🚫",
  "Practice positive affirmations ✨",
  "Limit junk food 🍔",
  "Review your goals weekly 🎯",
  "Take short breaks while studying ⏳",
  "Keep your phone away while working 📵",
  "Practice handwriting for clarity ✍️",
  "Watch an educational video 🎥",
  "Revise formulas daily 🔢",
  "Celebrate small wins 🎉",
  "Stay consistent, not perfect 🌟",
];

const predictions = [
  "Today will bring you unexpected joy 🌈",
  "A new opportunity is on the horizon 🌅",
  "Someone will appreciate your kindness ❤️",
  "Your hard work will pay off soon 💪",
  "You’ll discover a hidden talent 🎨",
  "A surprise message will brighten your day 📩",
  "You’ll meet someone inspiring 🌟",
  "Your patience will be rewarded 🕰️",
  "A small risk will lead to big gains 🚀",
  "You’ll find clarity in confusion 🔍",
  "Your creativity will spark new ideas 💡",
  "A challenge will turn into growth 🌱",
  "You’ll reconnect with an old friend 🤝",
  "Your positivity will attract good vibes ✨",
  "A lucky break is coming 🍀",
  "You’ll inspire someone without realizing it 🌞",
  "Your resilience will amaze others 🛡️",
  "A new skill will open doors 🔑",
  "You’ll laugh more than usual today 😂",
  "Your dreams will feel closer 🌌",
  "A small act of kindness will ripple 🌊",
  "You’ll find peace in silence 🧘",
  "Your confidence will shine through 🌟",
  "A new adventure awaits 🗺️",
  "You’ll solve a problem easily 🧩",
  "Your efforts will be recognized 🏆",
  "A happy coincidence will occur 🎲",
  "You’ll feel proud of yourself 🌸",
  "Your energy will inspire teamwork 🤗",
  "Something wonderful is about to happen 🎉",
];



const form = document.getElementById('Astroform');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);

    const text = `Hi ${name} ${surname}, Your Zodiac sign is ${zodiacSigns[month - 1]}. ${compliments[day - 1]}. ${victimCardCompliments[year%20]}. ${recommendations[(day*month)%30]}. ${predictions[(name.length*surname.length)%30]}. `;

    document.getElementById('result').textContent = text;
})
