const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const mainText = document.getElementById('main-text');
const subText = document.getElementById('sub-text');
const img = document.getElementById('display-img');

let noCount = 0;

// Data matching your screenshots
const slides = [
    {
        text: "Please think again! 🙄",
        sub: "itni jaldi na matt bolo🥺",
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/cLS1cfxvGOPVpf9g3y/giphy.gif"
    },
    {
        text: "Ek aur baar Soch lo! 😟",
        sub: "kyu aisa kar rahi ho Pls Maan jao🥺",
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmRwZnd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7TKVUn7iM8FMEU24/giphy.gif"
    },
    {
        text: "beautiful pls Man jao na! Kitna code likh waogi 😭",
        sub: "itni baat hai kya 🎀",
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpueG56Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/K9788NAsatCH0D7Y9r/giphy.gif"
    }
];

noBtn.addEventListener('mouseover', () => {
    // 1. Random Movement
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // 2. Change Slide Content
    if (noCount < slides.length) {
        mainText.innerHTML = slides[noCount].text;
        subText.innerHTML = slides[noCount].sub;
        img.src = slides[noCount].img;
    }

    // 3. Optional: Make Yes button slightly bigger each time
    let newScale = 1 + (noCount * 0.1);
    yesBtn.style.transform = `scale(${newScale})`;

    noCount++;
});

yesBtn.addEventListener('click', () => {
    mainText.innerHTML = "I knew it! You Love me a lot! ❤️";
    subText.innerHTML = "Mission Accomplished 🎀";
    img.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYnJueG56Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6Znd6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/v4aP0v8p7O6I/giphy.gif";
    noBtn.style.display = 'none';
});