const mockData = [
    {
        id: 1,
        rank: 1,
        title: "鏈鋸人 (15)",
        author: "藤本樹",
        coverImage: "images/chainsaw.png",
        buyLink: "https://search.books.com.tw/search/query/key/%E9%8F%88%E9%8B%B8%E4%BA%BA/cat/all",
        description: "本月銷售冠軍！公安對魔特異課的惡魔獵人，以及與鏈鋸惡魔波奇塔簽訂契約的少年淀治的黑暗奇幻故事。在最新的第15集中，劇情迎來了意想不到的轉折，新角色與新惡魔的登場讓戰鬥更加白熱化！藤本樹老師獨特的電影分鏡感與瘋狂的劇情發展絕對不能錯過。"
    },
    {
        id: 2,
        rank: 2,
        title: "SPY×FAMILY 間諜家家酒 (12)",
        author: "遠藤達哉",
        coverImage: "images/spy.png",
        buyLink: "https://search.books.com.tw/search/query/key/SPY%C3%97FAMILY/cat/all",
        description: "超人氣家庭喜劇漫畫！頂尖間諜「黃昏」、殺手「約兒」、以及擁有讀心能力的超能力少女「安妮亞」所組成的虛假家庭。在第12集中，佛傑一家面臨了前所未有的危機（與搞笑日常），安妮亞在伊甸學園的表現也越來越精彩。適合全家大小一起觀看的神作。"
    },
    {
        id: 3,
        rank: 3,
        title: "葬送的芙莉蓮 (11)",
        author: "山田鐘人 / 阿部司",
        coverImage: "images/frieren.png",
        buyLink: "https://search.books.com.tw/search/query/key/%E8%91%AC%E9%80%81%E7%9A%84%E8%8A%99%E8%8E%89%E8%93%AE/cat/all",
        description: "榮獲多項大獎的奇幻治癒系神作！故事講述精靈魔法使芙莉蓮在勇者一行人打倒魔王、迎來和平之後的漫長旅程。探討生命、時間與回憶的意義。第11集帶領讀者進入全新的北部高原篇章，與新舊友人的羈絆描寫得極為細膩動人。"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const rankingGrid = document.getElementById("ranking-list");
    const modal = document.getElementById("book-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const buyBtn = document.querySelector(".buy-btn");
    
    // Render Book Cards
    mockData.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";
        card.setAttribute("data-rank", book.rank);
        card.onclick = () => openModal(book);
        
        card.innerHTML = `
            <div class="rank-number">${book.rank}</div>
            <div class="cover-wrapper">
                <img src="${book.coverImage}" alt="${book.title}" loading="lazy">
            </div>
            <div class="card-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
            </div>
        `;
        rankingGrid.appendChild(card);
    });

    // Open Modal Logic
    function openModal(book) {
        document.getElementById("modal-image").src = book.coverImage;
        document.getElementById("modal-rank").textContent = `本月第 ${book.rank} 名`;
        document.getElementById("modal-title").textContent = book.title;
        document.getElementById("modal-author").textContent = book.author;
        document.getElementById("modal-desc").textContent = book.description;
        
        buyBtn.onclick = () => {
            window.open(book.buyLink, "_blank");
        };
        
        modal.classList.add("show");
        document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    // Close Modal Logic
    function closeModal() {
        modal.classList.remove("show");
        document.body.style.overflow = ""; // Restore scrolling
    }

    closeModalBtn.addEventListener("click", closeModal);

    // Close on background click
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });
});
