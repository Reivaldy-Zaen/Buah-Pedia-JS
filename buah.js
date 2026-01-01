    const buah = ['mangga', 'apel', 'jeruk', 'semangka', 'anggur','alpukat'];
    const inputBuah = document.getElementById('namaBuah');
    const search = document.getElementById('search');
    const hasil = document.getElementById('hasil');

    const dataDetail = {
        'mangga': { 
            vit: ['A', 'C', 'B1', 'B2'], 
            img: 'https://static.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/p2/255/2024/12/11/Screenshot-2024-12-11-144728-4103957776.png'
        },
        'apel': { 
            vit: ['A', 'B1', 'C'], 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/400px-Red_Apple.jpg' 
        },
        'jeruk': { 
            vit: ['C', 'B1', 'B2'], 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Orange-Fruit-Pieces.jpg/400px-Orange-Fruit-Pieces.jpg' 
        },
        'semangka': { 
            vit: ['A', 'C'], 
            img: 'https://tribratanews.polri.go.id/web/image/blog.post/74577/image'
        },
        'anggur': { 
            vit: ['C', 'K'], 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Table_grapes_on_white.jpg/400px-Table_grapes_on_white.jpg' 
        },
        'alpukat': { 
            vit: ['A', 'B1', 'B2'], 
            img: 'https://d1vbn70lmn1nqe.cloudfront.net/prod/wp-content/uploads/2022/01/10053526/Ini-Manfaat-Buah-Alpukat-untuk-Kesehatan-01.jpg.webp'
        }

    };

    for (let b = 0; b < buah.length; b++) {
        // document.write(`buah ke ${b+1} adalah ${buah[b]} <br>`)
    }
    function searchBuah() {

        const userInput = inputBuah.value.toLowerCase().trim();

        if (buah.includes(userInput)) {
            const detail = dataDetail[userInput];
            hasil.innerHTML = `
                <div class="card">
                    <img src="${detail.img}" alt="${userInput}">
                    <div class="card-content">
                        <p style="color: #27ae60; font-weight: bold; margin: 0;">Buah Ditemukan!</p>
                        <h2>${userInput}</h2>
                        <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;">
                        <p style="font-size: 14px; color: #666;">Kandungan Vitamin:</p>
                        ${detail.vit.map(v => `<span class="vitamin-tag">Vitamin ${v}</span>`).join('')}
                    </div>
                </div>
            `;
        } else {
            hasil.innerHTML = `
                <div style="color: #e74c3c; font-weight: bold; background: #fdf2f2; padding: 15px; border-radius: 10px;">
                    Maaf, buah "${userInput}" tidak ditemukan dalam daftar.
                </div>
            `;
        }


    }