const apartments = [
            { id: 1, name: 'ATS Knightsbridge', city: 'Noida', price: 140000000, type: 'Minimalist', img:'https://www.vicworkstudio.com/images/Our_projects/Interior-design-of-luxurious-apartment-02.jpg'},
            { id: 2, name: 'Supernova', city: 'Noida', price: 80000000, type: 'Modern', img: 'https://gos3.ibcdn.com/9663b33f-9f93-4b74-aa84-325087677528.jpg' },
            { id: 3, name: 'Godrej Golf Links The Suites', city: 'Delhi', price: 40000000, type: 'Penthouse', img: 'https://www.lendlease.com/contentassets/302840d3bc9846579cb9f785ed8abb9a/luxury-interior-design.jpg' },
            { id: 4, name: 'Piramal Mahalaxmi', city: 'Mumbai', price: 120000000, type: 'Loft', img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600' },
            { id: 5, name: 'PS Navyom', city: 'Kolkata', price: 30000000, type: 'Modern', img: 'https://images.prismic.io/somani-realtors/cb92abdf-4270-4f69-8dd2-7fc8bddd8094_Navyom-Living+dining.jpg?auto=compress,format' },
            { id: 6, name: 'The Leela Sky Villas', city: 'Delhi', price: 80000000, type: 'Minimalist', img:'https://raheja.com/the-leela-skyvilla/img/slider/1.jpg'},
            { id: 7, name: 'Prestige Kingfisher Towers', city: 'Bangalore', price: 20000000, type: 'Modern', img: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/415172950.jpg?k=b5827cf1f15b676a2d5f98514af28da01213dc81451a638a55c59014da0fc1b4&o=' },
            { id: 8, name: 'SNN Clermont', city: 'Bangalore', price: 10000000, type: 'Penthouse', img: 'https://rugsociety.eu/inspirations-and-ideas/wp-content/uploads/2022/11/interior-design-ideas-for-luxurious-apartments-with-modern-rugs-3.jpg' },
            { id: 9, name: 'M3M The Cullinan', city: 'Noida', price: 9000000, type: 'Loft', img: 'https://crm.roongtadevelopers.com/app/admin/assets/images/blog/1723200045.jpg' },
            { id: 10, name: 'Max Estates 128', city: 'Noida', price: 100000000, type: 'Modern', img: 'https://img.staticmb.com/mbphoto/property/cropped_images/2025/Dec/31/Photo_h470_w1080/82784297_6_439Eterniasampleflat3BHKLuxury11_470_1080.jpg' },
            { id: 11, name: 'Shapoorji Pallonji Minerva (Mahalaxmi)', city: 'Mumbai', price: 90000000, type: 'Minimalist', img:'https://avaantiresidences.com/wp-content/uploads/2020/02/DSC_4818-EDIT-1.jpg'},
            { id: 12, name: 'TOWN SQUARE - Srijan Realty', city: 'Kolkata', price: 8000000, type: 'Modern', img: 'https://saakaar.com/wp-content/uploads/2025/02/modern-3-bhk-flat-in-patna-1-1024x683.jpg' },
            { id: 13, name: 'Forum Atmosphere', city: 'Kolkata', price: 100000000, type: 'Penthouse', img: 'https://content3.jdmagicbox.com/comp/kolkata/g1/033pxx33.xx33.180809191427.q5g1/catalogue/forum-atmosphere-dhapa-kolkata-residential-buildings-0qr0h7vesy.jpg' },
            { id: 14, name: '4S The Aurrum', city: 'Mumbai', price: 35000000, type: 'Loft', img: 'https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/67b437a2aee877001d04eaf6.jpg' },
            { id: 15, name: 'DLF Kings court', city: 'Delhi', price: 130000000, type: 'Modern', img: 'https://assets.savills.com/properties/IN3101053432/DSC_0241_l_gal.jpg' }
        ];

        let selectedCity = 'All';
        let cart = [];

        const formatINR = (n) => n >= 10000000 ? `₹${(n/10000000).toFixed(2)} Cr` : `₹${(n/100000).toFixed(2)} Lakh`;

        function filterByCity(city) {
            selectedCity = city;
            document.querySelectorAll('.city-chip').forEach(chip => {
                chip.classList.toggle('active', chip.innerText === city);
            });
            render();
        }

        function render() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const maxPrice = parseInt(document.getElementById('priceFilter').value);

            const filtered = apartments.filter(a => 
                (selectedCity === 'All' || a.city === selectedCity) &&
                a.name.toLowerCase().includes(query) &&
                a.price <= maxPrice
            );

            document.getElementById('grid').innerHTML = filtered.map(a => `
                <div class="apt-card">
                    <img src="${a.img}" class="apt-img">
                    <div class="apt-info">
                        <div class="apt-city-tag">${a.city}</div>
                        <div class="apt-price">${formatINR(a.price)}</div>
                        <div style="font-weight:600; margin: 0.5rem 0;">${a.name}</div>
                        <button class="buy-action" onclick="addToCart(${a.id})">
                            ${cart.some(c => c.id === a.id) ? 'Shortlisted ✓' : 'Add to Shortlist'}
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function addToCart(id) {
            if(!cart.find(item => item.id === id)) {
                cart.push(apartments.find(a => a.id === id));
                updateCartUI();
                render();
            }
        }

        function updateCartUI() {
            document.getElementById('cartCount').innerText = cart.length;
            document.getElementById('cartItems').innerHTML = cart.map(item => `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom:1px solid #eee; padding-bottom:0.5rem;">
                    <div><b>${item.name}</b><br><small>${formatINR(item.price)}</small></div>
                    <button onclick="removeFromCart(${item.id})" style="border:none; color:red; cursor:pointer; background:none;">✕</button>
                </div>
                  `).join('');

            const baseTotal = cart.reduce((s, i) => s + i.price, 0);
            const gst = baseTotal * 0.05;
            const reg = baseTotal * 0.06;
            document.getElementById('baseTotal').innerText = formatINR(baseTotal);
            document.getElementById('gstAmount').innerText = formatINR(gst);
            document.getElementById('regAmount').innerText = formatINR(reg);
            document.getElementById('finalTotal').innerText = formatINR(baseTotal + gst + reg);
        }

        function removeFromCart(id) {
            cart = cart.filter(c => c.id !== id);
            updateCartUI();
            render();
        }

        function toggleCart() { document.getElementById('cart').classList.toggle('active'); }

        document.getElementById('searchInput').addEventListener('input', render);
        document.getElementById('priceFilter').addEventListener('change', render);
        render();