/* ------------------------- Sample data (expanded so categories show 6+ products) -------------------------*/
    const data = {
      categories: [
        {id: 'plastics', name: 'Plastic Products', image: 'https://images.unsplash.com/photo-1567087816782-1488831a3ba5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTg4fHxwbGFzdGljJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600?auto=format&fit=crop&w=800&q=60'},
        {id: 'electronics', name: 'Electronic Components', image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070?auto=format&fit=crop&w=800&q=60'},
        {id: 'textiles', name: 'Textiles & Cloth', image: 'https://images.unsplash.com/photo-1609943180800-f8c502efe226?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1073?auto=format&fit=crop&w=800&q=60'},
        {id: 'packaging', name: 'Packaging', image: 'https://images.unsplash.com/photo-1626253934161-08cfea22e968?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHBhY2thZ2luZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600?auto=format&fit=crop&w=800&q=60'},
        {id: 'ingredients', name: 'Food Ingredients', image: 'https://images.unsplash.com/photo-1606914469276-31bc4103c50c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170?auto=format&fit=crop&w=800&q=60'}
      ],

      suppliers: [
        {id: 'sup1', name: 'Lanka Plastics Co.', category: 'plastics', image: 'https://images.squarespace-cdn.com/content/v1/5ed6e10fb011a123217ba702/ab4ad916-6d1c-439b-8337-b47b82eb2db0/DSC04402.jpeg?auto=format&fit=crop&w=800&q=60', location: 'Colombo', contact: 'contact@lankaplastics.lk', products: [
          {name:'HDPE Sheets 2mm', sku:'LP-HDPE-2', price: 'LKR 320/m', desc:'General purpose sheet', image:'https://plus.unsplash.com/premium_photo-1725898650334-87c6cb81698d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SERQRSUyMFNoZWV0cyUyMDJtbXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600?auto=format&fit=crop&w=800&q=60'},
          {name:'Injection Buckets 10L', sku:'LP-BKT-10', price: 'LKR 120/pc', desc:'Food-grade buckets', image:'https://iqrorwxhqjlqlo5p-static.micyjz.com/cloud/lrBpiKqiljSRpkormmqkip/tupian7.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Plastic Crates', sku:'LP-CR20', price:'LKR 400/pc', desc:'Stackable crates', image:'https://5.imimg.com/data5/SELLER/Default/2021/6/CS/RH/TI/48133542/plastic-vegetable-crate-500x500.jpeg?auto=format&fit=crop&w=800&q=60'},
          {name:'Polycarbonate Sheets', sku:'LP-PC-3', price:'LKR 980/m', desc:'Clear PC sheets', image:'https://t3.ftcdn.net/jpg/14/76/98/56/360_F_1476985612_TVZMK8IpzLKS4HGG0Ejkzd4Rl0AjSzH4.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Plastic Pipes 1-inch', sku:'LP-PIP-1', price:'LKR 250/m', desc:'PVC piping', image:'https://images-cdn.ubuy.qa/633feb786bb4be427b368545-premium-landscape-pool-spa-pvc-pipe-sch.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Reusable Food Containers', sku:'LP-FC-500', price:'LKR 60/pc', desc:'Microwave-safe', image:'https://m.media-amazon.com/images/I/71uV7ppj12L._AC_UF894,1000_QL80_.jpg?auto=format&fit=crop&w=800&q=60'}
        ]},


        {id: 'sup2', name: 'Electro Source Pvt', category: 'electronics', image:'https://www.icrfq.net/wp-content/uploads/2021/09/Electronic-Components-supplier-1.png?auto=format&fit=crop&w=800&q=60', location:'Kandy', contact:'sales@electrosource.lk', products:[
          {name:'Resistor 1kΩ', sku:'ES-R1K-100', price:'LKR 600', desc:'Carbon film resistors', image:'https://cdn4.volusion.store/oxqqb-yqxhf/v/vspfiles/photos/1-fslash-2WATT-1K0-2.jpg?v-cache=1757527609?auto=format&fit=crop&w=800&q=60'},
          {name:'SMT Capacitors 10uF', sku:'ES-C10uF', price:'LKR 80/pc', desc:'Ceramic SMD capacitors', image:'https://www.direnc.net/10uf25v-4x5-smd-en-electrolytic-smd-capacitors-capxon-27865-39-B.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Arduino Nano', sku:'ES-ARD-N', price:'LKR 2500', desc:'Microcontroller board', image:'https://zenithelectronics.lk/wp-content/uploads/2024/09/Arduino-Nano-V3-Board-with-USB-Cable.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'LED Drivers 12V', sku:'ES-LED-12', price:'LKR 900', desc:'Constant current drivers', image:'https://images-cdn.ubuy.co.in/6620e62f8e1c4f21d7420599-led-power-supply-12v-led-driver-24w.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'USB Power Adapters', sku:'ES-USB-5V', price:'LKR 450', desc:'5V adapters', image:'https://gadgetceylon.lk/wp-content/uploads/2024/02/mcdodo-12w-dual-usb-port-charging-adapter-lightning-cable-gadgetceylon-1-300x300.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Breadboards 830pt', sku:'ES-BB-830', price:'LKR 300', desc:'Prototyping breadboard', image:'https://www.duino.lk/wp-content/uploads/2022/01/breadboard-830-tie-points-2-www.duino_.lk_.jpg?auto=format&fit=crop&w=800&q=60'}
        ]},


        {id: 'sup3', name: 'Serendib Textiles', category:'textiles', image:'https://i0.wp.com/textilelearner.net/wp-content/uploads/2023/11/source-fabric-suppliers.jpg?fit=600%2C398&ssl=1?auto=format&fit=crop&w=800&q=60', location:'Gampaha', contact:'info@serendibtext.lk', products:[
          {name:'Cotton Jersey 180gsm', sku:'ST-JER-180', price:'LKR 220/m', desc:'Soft knit for t-shirts', image:'https://s.alicdn.com/@sc04/kf/Hcdde0535315444798a1b32e038219f8b7/Customized-Color-280GSM-10S-C-Soft-100-cotton-Single-Jersey-Fabric-for-Pajama-T-shirt-Underwear-Baby-Wear.jpg_300x300.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Woven Shirting Fabric', sku:'ST-SHIRT', price:'LKR 350/m', desc:'Poly-cotton blend', image:'https://s.alicdn.com/@sc04/kf/Hd560d06c9e994c7d9ab608ff6eb9925b9/Stock-Lots-Sleepwear-Cvc-Soft-Polyester-Cotton-Check-Design-Textile-Brushed-Twill-Woven-Shirt-Fabric-for-School-Uniform-Cloth.jpg_300x300.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Linen 200gsm', sku:'ST-LIN-200', price:'LKR 480/m', desc:'Premium linen fabric', image:'https://image.made-in-china.com/202f0j00rJFVUBfGbvkg/200GSM-L9-9-Linen-Fabric-100-Pure-Linen-Hot-Sell-for-Dress.webp?auto=format&fit=crop&w=800&q=60'},
          {name:'Polyester 150gsm', sku:'ST-POL-150', price:'LKR 180/m', desc:'Lightweight polyester', image:'https://runtangtextile.com/wp-content/uploads/2023/12/150gsm-100Polyester-Pique-Knit-Fabric-185cm-ZD37014-2.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Denim 12oz', sku:'ST-DEN-12', price:'LKR 620/m', desc:'Classic denim', image:'https://www.fabricmerchants.com/wp-content/uploads/112-17812.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Interlock Knit', sku:'ST-INT-200', price:'LKR 260/m', desc:'Stretch interlock', image:'https://runtangtex.com/wp-content/uploads/2024/03/pasted-image-0.png?auto=format&fit=crop&w=800&q=60'}
        ]},


        {id: 'sup4', name: 'PackWell Pvt', category:'packaging', image:'https://westernpeakslogistics.com/storage/app/media/packaging.jpg?auto=format&fit=crop&w=800&q=60', location:'Colombo', contact:'hello@packwell.lk', products:[
          {name:'Corrugated Boxes (small)', sku:'PW-CBX-S', price:'LKR 45/pc', desc:'Bulk pricing available', image:'https://m.media-amazon.com/images/I/71JH1di0GvL.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Biodegradable Bags 5kg', sku:'PW-BIO-5', price:'LKR 200/roll', desc:'Compostable packaging', image:'https://m.media-amazon.com/images/I/81qgr7V9EPL._AC_SL1500_.jpg?auto=format&fit=crop&w=800&q=60'},
          {name:'Tape Rolls 2-inch', sku:'PW-TAPE-2', price:'LKR 150/roll', desc:'High adhesive', image:'https://www.stationeryplug.com/cdn/shop/products/CelloTape2inch.jpg?v=1660027502?auto=format&fit=crop&w=800&q=60'},
          {name:'Protective Bubble Wrap', sku:'PW-BWRAP', price:'LKR 350/roll', desc:'Cushioning material', image:'https://bulkmart.ca/cdn/shop/products/paperway-protective-bubble-wrap-12-x-120-each-183679.jpg?v=1611511839&width=800?auto=format&fit=crop&w=800&q=60'},
          {name:'Paper Labels (roll)', sku:'PW-LBL', price:'LKR 120/roll', desc:'Printable labels', image:'https://officestationery.lk/wp-content/uploads/2023/11/Barcode-Label-Sticker-Roll-50mmx50mm-2up.png?s=612x612&w=0&k=20&c=8-SA83zfy-Bfjt8WEZ1hTzvBCBr5dt3cs27I05HtyG0=?auto=format&fit=crop&w=800&q=60'},
          {name:'Cardboard Cartons', sku:'PW-CART-20', price:'LKR 95/pc', desc:'Strong cartons', image:'https://www.gatewaypackaging.com.au/wp-content/uploads/gwproducts/c/a/1570x1570/size-1570x1570-cardboard-cartons-570-x-379-x-296mm.png.jpg.webp?auto=format&fit=crop&w=800&q=60'}
        ]}
      ]
    };

    /* ------------------------- Basic client-side router + renderers -------------------------*/
    const app = document.getElementById('app');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    function fadeIn(el){
      el.classList.add('fade-in');
      // force reflow
      void el.offsetWidth;
      el.classList.add('visible');
    }

    function goToSupplier(id){
      // helper so we can add pre-navigation behavior later (loading, analytics etc.)
      location.hash = '#supplier/' + id;
    }

    function renderHome(){
      document.title = 'Connex — Home';
      app.innerHTML = `
        <section class="hero">
          <div>
            <h1>Connect with verified local suppliers.</h1>
            <p>Find plastics, electronics, textiles and more. Search a category or browse suppliers to request quotes and build supply chains locally.</p>
            <div style="display:flex;gap:10px;margin-top:12px">
              <a class="btn" href="login.html">Become a Supplier</a>
              <a href="#about" style="padding:8px 12px;border-radius:8px;border:1px solid #e6eef4;text-decoration:none">Learn More</a>
            </div>

            <div style="margin-top:24px">
              <h3 style="margin:0 0 8px">Top categories</h3>
              <div class="categories" id="homeCats">
                ${data.categories.map(c=>`<div class="cat-card" data-id="${c.id}"><img src="${c.image}&w=600&auto=format" alt="${c.name}"/><div><h4>${c.name}</h4><p>Browse ${c.name.toLowerCase()}</p></div></div>`).join('')}
              </div>
            </div>
          </div>

          <div style="background:linear-gradient(180deg,#f8fafc,white);border-radius:12px;padding:18px">
            <h3 style="margin-top:0">Quick search</h3>
            <div class="search">
              <input id="quickSearch" type="search" placeholder="Search products or suppliers (eg: HDPE, resistor, cotton)" />
              <button class="btn" onclick="doQuickSearch()">Search</button>
            </div>

            <div style="margin-top:18px">
              <h4 style="margin:0 0 8px">Why Connex?</h4>
              <ul style="margin:0 0 0 18px;color:var(--muted)">
                <li>Local suppliers you can inspect and call</li>
                <li>Small-batch friendly pricing</li>
                <li>Transparent contact details</li>
              </ul>
            </div>
          </div>
        </section>
      `;

      // wire up category cards on home to navigate to shop category
      document.querySelectorAll('#homeCats .cat-card').forEach(el=> el.addEventListener('click', ()=>{ location.hash = '#shop?cat=' + el.dataset.id }));

      // quick search enter
      const qs = document.getElementById('quickSearch'); if(qs) qs.addEventListener('keydown', (e)=>{ if(e.key==='Enter') doQuickSearch() });
      fadeIn(app.querySelector('.hero'));
    }

    function doQuickSearch(){
      const q = document.getElementById('quickSearch').value.trim().toLowerCase();
      if(!q) return alert('Type a product or supplier name');
      location.hash = '#shop?search=' + encodeURIComponent(q);
    }

    // ---------- Global header search wiring ----------
    function initGlobalSearch(){
      const input = document.getElementById('globalSearch');
      const btn   = document.getElementById('globalSearchBtn');

      // If header search isn't present, silently no-op (safe)
      if(!input || !btn) return;

      function goSearch(){
          const q = input.value.trim();
          // if empty, go to shop root; otherwise route to shop with search param
          if(!q) location.hash = '#shop';
          else location.hash = '#shop?search=' + encodeURIComponent(q);
          // optionally blur input so keyboard hides on mobile
          try { input.blur(); } catch(e) {}
      }

      btn.addEventListener('click', goSearch);
      input.addEventListener('keydown', (e) => { if(e.key === 'Enter') goSearch(); });
    }
    // ---------- end global header search wiring ----------


    function renderShop(params = {}){
      document.title = 'Connex — Shop';
      const {cat, search} = params;
      const selectedCat = data.categories.find(c=>c.id===cat);

      // filter suppliers
      let suppliers = data.suppliers.slice();
      if(cat) suppliers = suppliers.filter(s=>s.category===cat);
      if(search) suppliers = suppliers.filter(s=> s.name.toLowerCase().includes(search) || s.products.some(p=>p.name.toLowerCase().includes(search) || (p.desc||'').toLowerCase().includes(search)) );

      // build aggregated products for category (show at least 6)
      let categoryProducts = [];
      if(cat){
        categoryProducts = data.suppliers.filter(s=>s.category===cat).flatMap(s=> s.products.map(p=>({...p, supplier: s.name}))); 
      } else {
        // if no category selected, show products from all suppliers (first 12)
        categoryProducts = data.suppliers.flatMap(s=> s.products.map(p=>({...p, supplier: s.name}))).slice(0,12);
      }
      // ensure at least 6 shown — if less, duplicate with slight suffixes to simulate variations
      if(categoryProducts.length < 6){
        const base = categoryProducts.slice();
        while(categoryProducts.length < 6 && base.length){
          const item = {...base[(categoryProducts.length) % base.length]};
          item.name += ' (var.)';
          categoryProducts.push(item);
        }
      }

      app.innerHTML = `
        <div style="margin-top:16px">
          <div class="crumbs">Home / Shop ${selectedCat ? '/ ' + selectedCat.name : ''}</div>
          <header style="display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:15px;border-radius:10px;">
            <div>
              <h2 style="margin:0">${selectedCat ? 'Category — ' + selectedCat.name : 'All Suppliers'}</h2>
              <p style="margin:6px 0;color:var(--muted)">${search ? 'Results for "' + search + '"' : suppliers.length + ' supplier(s) found'}</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <input id="shopSearch" placeholder="Search in shop" onkeydown="if(event.key==='Enter') applyShopSearch()" style="padding:8px;border-radius:8px;border:1px solid #e6eef4" />
              <button class="btn" onclick="applyShopSearch()">Search</button>
            </div>
          </header>

          

          <section style="margin-top:20px">
            <h4 style="margin-bottom:12px">Supplier listings</h4>
            <div class="categories" style="margin-bottom:14px">
              ${data.categories.map(c=>`<a class="cat-card" href="#shop?cat=${c.id}"><img src="${c.image}&w=600"/><div><h4>${c.name}</h4><p>View suppliers</p></div></a>`).join('')}
            </div>

            <div class="shop-grid">
              ${suppliers.map(s=>`<div class="supplier-card"><img src="${s.image}&w=900" alt="${s.name}"/><h3>${s.name}</h3><p>${s.location} · ${s.contact}</p><div class="supplier-meta"><button class="btn" onclick="goToSupplier('${s.id}')">View Products</button><div style="margin-left:auto;color:var(--muted);font-size:13px">${s.products.length} products</div></div></div>`).join('')}
            </div>
          </section>
        </div>
      `;

      // reveal animations
      setTimeout(()=>{
        const el = document.getElementById('categoryProducts'); if(el) fadeIn(el);
        document.querySelectorAll('.supplier-card').forEach((c,i)=> setTimeout(()=>fadeIn(c), 80*i));
      },80);

      // if a category was selected, scroll to the categoryProducts section
      if(selectedCat){ setTimeout(()=>{ const cp = document.getElementById('categoryProducts'); if(cp) cp.scrollIntoView({behavior:'smooth', block:'start'}); }, 220); }

      if(search) document.getElementById('shopSearch').value = search;
    }

    function renderSupplier(supplierId){
      const s = data.suppliers.find(x=>x.id===supplierId);
      if(!s) { app.innerHTML = '<p>Supplier not found</p>'; return }
      document.title = 'Connex — ' + s.name;
      app.innerHTML = `
        <div style="margin-top:12px">
          <div class="crumbs"><a href="#home">Home</a> / <a href="#shop">Shop</a> / ${s.name}</div>
          <div style="display:grid;grid-template-columns:1fr;gap:18px;margin-top:10px;align-items:start">
            <div>
              <div style="display:flex;gap:12px;align-items:center"><img src="${s.image}&w=600" style="width:84px;height:84px;border-radius:8px;object-fit:cover"/><div><h2 style="margin:0">${s.name}</h2><div style="color:var(--muted);font-size:14px">${s.location} · ${s.contact}</div></div></div>

              <section style="margin-top:18px">
                <h3>Products</h3>
                <div class="products-list" style="margin-top:12px">
                  ${s.products.map(p=>
                      `<div class="product">
                      <img src="${p.image}&w=600" style="width:100%;height:140px;object-fit:cover;border-radius:8px" alt="${p.name}" />
                      <h4>${p.name}</h4>
                      <p>${p.desc || ''}</p>
                      <p style="margin-top:8px;font-weight:600">${p.price || ''}</p>
                      <p style="font-size:13px;color:var(--muted);margin-top:8px">Supplier: ${s.name}</p>
                      <div style="margin-top:8px"><button class="btn" onclick="contactSupplier('${s.id}')">Contact Supplier</button></div>
                      </div>`
                    ).join('')}
                </div>
              </section>

              <!-- Connect panel moved below products (full-width, subtle style) -->
              <div style="margin-top:18px;padding:14px;border-radius:10px;display:flex;align-items:center;gap:12px;background:linear-gradient(90deg,#f0faf8,#ffffff);border:1px solid rgba(6,95,86,0.06)">
                <div style="flex:1">
                  <h4 style="margin:0 0 6px">Connect with us</h4>
                  <p style="margin:0;color:var(--muted)">${s.contact} · ${s.location}</p>
                  <p style="margin:6px 0 0;color:var(--muted)">Call or email to request a quote. Mention product SKUs if available.</p>
                </div>
                <div>
                  <button class="btn" onclick="contactSupplier('${s.id}')">Request Quote</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      // animate products
      setTimeout(()=> document.querySelectorAll('.product').forEach((p,i)=> setTimeout(()=>fadeIn(p), 60*i)),80);
    }

    function renderAbout(){
      document.title = 'Connex — About';
      app.innerHTML = `
        <div style="padding:18px 0">
          <h2>About Connex</h2>
          <p style="color:var(--muted);max-width:760px">Connex is a local-first B2B supplier discovery prototype. It helps small and medium businesses find suppliers for raw materials, packaging, components and services — with transparency on contact details and basic product listings. This prototype is intended to be adapted into a full platform with supplier onboarding, quoting and reviews.</p>

          <h4 style="margin-top:18px">How to use</h4>
          <ol style="color:var(--muted)"><li>Browse categories on the home or shop page</li><li>Open supplier pages to view products & contact details</li><li>Contact suppliers directly to request quotes</li></ol>
        </div>
      `;
      fadeIn(app.querySelector('div'));
    }

    function renderContact(){
      document.title = 'Connex — Contact';
      app.innerHTML = `
        <div style="padding:18px 0">
          <h2>Contact & Supplier Onboarding</h2>
          <p style="color:var(--muted)">Want to add your company as a supplier or request a demo? Use the form below or email <strong>hello@connex.example</strong></p>
          <form onsubmit="event.preventDefault(); submitContact()" style="margin-top:14px;max-width:640px">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <input id="ct-name" placeholder="Your name / company" style="flex:1;padding:10px;border-radius:8px;border:1px solid #e6eef4" required />
              <input id="ct-email" placeholder="Email" style="flex:1;padding:10px;border-radius:8px;border:1px solid #e6eef4" required />
            </div>
            <textarea id="ct-msg" placeholder="Message: products, location, phone" style="width:100%;margin-top:10px;padding:10px;border-radius:8px;border:1px solid #e6eef4" required></textarea>
            <div style="margin-top:8px"><button class="btn">Send</button></div>
          </form>
        </div>
      `;
      fadeIn(app.querySelector('div'));
    }

    function submitContact(){
      const name = document.getElementById('ct-name').value; const email = document.getElementById('ct-email').value; const msg = document.getElementById('ct-msg').value;
      alert('Thanks! Your message has been recorded (prototype).\n\n' + name + '\n' + email + '\n' + msg);
      location.hash = '#home';
    }

    function contactSupplier(id){
      const s = data.suppliers.find(x=>x.id===id);
      if(!s) return;
      window.location = 'mailto:' + encodeURIComponent(s.contact) + '?subject=' + encodeURIComponent('Request for quotation from Connex');
    }

    function onFilterChange(val){ location.hash = '#shop' + (val ? '?cat=' + val : '') }
    function applyShopSearch(){ const q = document.getElementById('shopSearch').value.trim(); if(!q) return; location.hash = '#shop?search=' + encodeURIComponent(q) }
    function goToCategory(catId){ location.hash = '#shop?cat=' + catId }

    /* router */
    function parseHash(){
      const hash = location.hash.replace(/^#/, '') || 'home';
      if(hash.startsWith('supplier/')) return {view:'supplier', id: hash.split('/')[1]};
      const [route, query] = hash.split('?');
      const params = {};
      if(query){ new URLSearchParams(query).forEach((v,k)=>params[k]=v); }
      return {view: route || 'home', params};
    }

    function route(){
      const {view, id, params} = parseHash();
      if(view==='home') renderHome();
      else if(view==='shop') renderShop(params);
      else if(view==='about') renderAbout();
      else if(view==='contact') renderContact();
      else if(view==='supplier') renderSupplier(id);
      else renderHome();

      // basic nav highlight
      try{ document.querySelectorAll('.nav-links a').forEach(a=> a.style.fontWeight = (a.getAttribute('href')===('#'+view) || (view==='supplier' && a.getAttribute('href')==='#shop')) ? '600' : '400') }catch(e){}
    }

    window.addEventListener('hashchange', route);
    // initialize router + header search after page load
    
    window.addEventListener('load', ()=>{
      // if no hash provided, go to home; otherwise run the router to render current view
      if(!location.hash) location.hash = '#home';
      else route();

      // make sure header search is initialized (safe if header elements don't exist)
      initGlobalSearch();

      // optional: keep global search input value synced when navigating back/forward
      window.addEventListener('hashchange', ()=> {
        // sync header input if we navigated from a shop search link like #shop?search=...
        try {
          const input = document.getElementById('globalSearch');
          if(!input) return;
          const hash = location.hash.replace(/^#/, '');
          const [route, query] = hash.split('?');
          if(route === 'shop' && query){
            const params = new URLSearchParams(query);
            if(params.has('search')) input.value = params.get('search');
          } else {
            // clear the header search if we left shop view
            // (optional — comment out if you prefer to preserve the text)
            // input.value = '';
          }
        } catch(e){}
      });
    });


    /* scroll-to-top button logic */
    const btn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', ()=>{
      if(window.scrollY > 120) btn.style.display = 'block'; else btn.style.display = 'none';
    });
    btn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
