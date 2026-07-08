let apilink="https://fakestoreapi.com/products/";
fetch(apilink)
.then((response)=>{

    return response.json();
})
.then((data)=>{
//task1:
    console.log(data);

        let count=document.getElementById("count");
        count.innerHTML="Total Products : "+data.length;
    //task 2:
        let products = document.getElementById("products");

        data.forEach((c) => {
            let card1 = document.createElement("div");
            card1.classList.add("card");
            card1.innerHTML=`<p>${c.title}</p>`;

            products.append(card1);
            
        });

    // task3:    
    let products1=document.getElementById("products1");
        data.forEach((c)=>{
            if(c.price<100){
                let card2=document.createElement("div");
                card2.classList.add("card1");
                card2.innerHTML=`<h1>${c.title.slice(0,50)}...</h1> <img src="${c.image}"style="height:200px;width:100px;object-fit:contain;"/><p>${c.description.slice(0,100)}...</p> <button>$ : ${c.price}</button>`;

                products1.append(card2);

        }

        })

    // task4:
    let products2=document.getElementById("products2");
        data.forEach((c)=>{
            if(c.price>100){
                let card2=document.createElement("div");
                card2.classList.add("card1");
                card2.innerHTML=`<h1>${c.title.slice(0,50)}...</h1> <img src="${c.image}"style="height:200px;width:100px;object-fit:contain;"/><p>${c.description.slice(0,100)}...</p> <button>$ : ${c.price}</button>`;

                products2.append(card2);
            }
        })


    // task 5:
    let category = document.getElementById("category");
    data.forEach((c)=>{
        let card3=document.createElement("div");
        card3.classList.add("card");
        card3.innerHTML=`<p><b>Title : </b>${c.title}</p> <p><b>Category : </b>${c.category}</p>`;

        category.append(card3);
    })


    // task 6:
        let rating = document.getElementById("rating");
        data.forEach((c)=>{
            let card4=document.createElement("div");
            card4.classList.add("card");
            card4.innerHTML=`<p><b>Title : </b>${c.title}</p> <p><b>Ratings : </b>⭐${c.rating.rate}</p>`;

            rating.append(card4);
        })

    // task 7:

    let search = document.getElementById("search");
    let products5 = document.getElementById("products3");

    search.addEventListener("keyup", ()=>{
        products5.innerHTML = "";
        let value = search.value.toLowerCase();
        data.forEach((c)=>{
            if(c.title.toLowerCase().includes(value)){
                let card5 = document.createElement("div");
                card5.classList.add("card5");
                card5.innerHTML = `<h3>${c.title}</h3>`;

                products5.append(card5);
            }

        });

    });


    //task8:

    let products6 = document.getElementById("products4");

    data.forEach((c)=>{
        if(c.category == "electronics"){
            let card6 = document.createElement("div");
            card6.classList.add("card6");
            card6.innerHTML = `
                <h3>${c.title.slice(0,40)}...</h3>
                <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
                <p>Category : ${c.category}</p>
                <button>$ ${c.price}</button>`;

            products6.append(card6);
        }

    });

    // task 9:

    let product7=document.getElementById("products5");

    data.forEach((c)=>{
        if(c.category == "men's clothing"){
            let card7=document.createElement("div");
            card7.classList.add("card6");
            card7.innerHTML=`
                <h3>${c.title.slice(0,40)}...</h3>
                <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
                <p>Category : ${c.category}</p>
                <button>$ ${c.price}</button>`;
            
            product7.append(card7);    

        }
    })

    // task 10:

    let product8=document.getElementById("products6");

    data.forEach((c)=>{
        if(c.category == "women's clothing"){
            let card8=document.createElement("div");
            card8.classList.add("card6");
            card8.innerHTML=`
                <h3>${c.title.slice(0,40)}...</h3>
                <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
                <p>Category : ${c.category}</p>
                <button>$ ${c.price}</button>`;
            
            product8.append(card8);    

        }
    })

    // task 11:

    let product9=document.getElementById("products7");

    data.forEach((c)=>{
        if(c.category == "jewelery"){
            let card9=document.createElement("div");
            card9.classList.add("card6");
            card9.innerHTML=`
                <h3>${c.title.slice(0,40)}...</h3>
                <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
                <p>Category : ${c.category}</p>
                <button>$ ${c.price}</button>`;
            
            product9.append(card9);    

        }
    })

    // task 12:

    let products10 = document.getElementById("products8");

    data.slice(0,5).forEach((c)=>{
        let card10 = document.createElement("div");
        card10.classList.add("card6");
        card10.innerHTML = `
            <h3>${c.title.slice(0,40)}...</h3>
            <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
            <p>$ ${c.price}</p>
        `;

        products10.append(card10);

    });


    // Task 13

    let products11 = document.getElementById("products9");

    data.slice(-5).forEach((c)=>{
        let card11 = document.createElement("div");
        card11.classList.add("card6");
        card11.innerHTML = `
            <h3>${c.title.slice(0,40)}...</h3>
            <img src="${c.image}" style="height:150px;width:100px;object-fit:contain;">
            <p>$ ${c.price}</p>
        `;

        products11.append(card11);

    });

    // task 14:

    let products12=document.getElementById("products10");
    data.forEach((c,index)=>{
        let card12=document.createElement("div");
        card12.classList.add("card");
        card12.innerHTML=`
            <h3>Product :${index+1}</h3>
            <p>${c.title}</p>
        `;

        products12.append(card12);

    });

    // task 15:

    let products13=document.getElementById("products11");

    data.forEach((c)=>{
        let card13=document.createElement("div");
        card13.classList.add("card11");
        let desc=c.description;
        if(desc.length>100){
            desc=desc.slice(0,100)+" Read More...";
        }
        card13.innerHTML=`
            <h3>${c.title}</h3>
            <p>${desc}</p>
        `;

        products13.append(card13);

    });


    // Task 16

    let highest=data[0];
    data.forEach((c)=>{
        if(c.rating.rate>highest.rating.rate){
            highest=c;
        }

    });

    let products14=document.getElementById("products14");
    let card14=document.createElement("div");
    card14.classList.add("card6");

    card14.innerHTML=`
    <h2>${highest.title}</h2>
    <img src="${highest.image}" height="150">
    <p>⭐ ${highest.rating.rate}</p>
    <p>$ ${highest.price}</p>
    `;
    products14.append(card14);


    // task 17:

    let cheapest=data[0];

    data.forEach((c)=>{
        if(c.price<cheapest.price){
            cheapest=c;
        }

    });

    let product15=document.getElementById("products15");

    let card15=document.createElement("div");
    card15.classList.add("card6");

    card15.innerHTML=`
    <h2>${cheapest.title}</h2>
    <img src="${cheapest.image}" height="150">
    <p>$ ${cheapest.price}</p>
    `;
    product15.append(card15);


    // task 18:

    let costliest=data[0];

    data.forEach((c)=>{
        if(c.price>costliest.price){
            costliest=c;
        }

    });


    let products16=document.getElementById("products16");
    let card16=document.createElement("div");
    card16.classList.add("card6");

    card16.innerHTML=`
    <h2>${costliest.title}</h2>
    <img src="${costliest.image}" height="150">
    <p>$ ${costliest.price}</p>
    `;

    products16.append(card16);


    // task 20:


    let search20 = document.getElementById("search20");
    let category20 = document.getElementById("category20");
    let products20 = document.getElementById("products20");
    let count20 = document.getElementById("count20");

    // Function to display products
    function showProducts(productList){
        products20.innerHTML = "";
        count20.innerHTML = "Total Products : " + productList.length;

        productList.forEach((c)=>{
            let card = document.createElement("div");
            card.classList.add("card20");
            card.innerHTML = `
                <h3>${c.title.slice(0,40)}...</h3>
                <img src="${c.image}">
                <p><b>Category :</b> ${c.category}</p>
                <p><b>Price :</b> $ ${c.price}</p>
                <p><b>Rating :</b> ⭐ ${c.rating.rate}</p>
                <button>Buy Now</button>
            `;

            products20.append(card);

        });

    }

    // Display all products first
    showProducts(data);

    // Search
    search20.addEventListener("keyup", filterProducts);

    // Category
    category20.addEventListener("change", filterProducts);

    // Filter function
    function filterProducts(){
        let text = search20.value.toLowerCase();
        let category = category20.value;
        let result = data.filter((c)=>{
            let titleMatch = c.title.toLowerCase().includes(text);
            let categoryMatch =
                category == "all" || c.category == category;

            return titleMatch && categoryMatch;

        });

        showProducts(result);

    }



    // challenge


    let search21 = document.getElementById("search21");
    let category21 = document.getElementById("category21");
    let price21 = document.getElementById("price21");

    let products21 = document.getElementById("products21");
    let count21 = document.getElementById("count21");

    // Show products function
    function displayProducts21(){
        products21.innerHTML = "";
        let total = 0;
        data.forEach((c)=>{
            let searchValue = search21.value.toLowerCase();
            let categoryValue = category21.value;
            let priceValue = price21.value;

            let show = true;

            // Search
            if(searchValue != ""){
                if(c.title.toLowerCase().includes(searchValue)){
                    show = true;
                }
                else{
                    show = false;
                }
            }

            // Category
            if(show == true){
                if(categoryValue != "all"){
                    if(c.category == categoryValue){
                        show = true;
                    }
                    else{
                        show = false;
                    }
                }
            }

            // Price
            if(show == true){
                if(priceValue != ""){
                    if(c.price <= Number(priceValue)){
                        show = true;
                    }
                    else{
                        show = false;
                    }
                }
            }

            if(show == true){
                total++;
                let card = document.createElement("div");
                card.classList.add("card21");
                card.innerHTML = `
                    <h3>${c.title.slice(0,40)}...</h3>
                    <img src="${c.image}">
                    <p>${c.category}</p>
                    <p>$ ${c.price}</p>
                `;

                products21.append(card);

            }

        });

        count21.innerHTML = "Total Products : " + total;
        if(total == 0){
            products21.innerHTML = `
                <h2>No Products Found</h2>
            `;

        }

    }

    // First display
    displayProducts21();

    // Events
    search21.addEventListener("keyup", displayProducts21);

    category21.addEventListener("change", displayProducts21);

    price21.addEventListener("keyup", displayProducts21);


})

// task 19:
.catch(()=>{

    document.body.innerHTML=`

    <h1>❌ Unable to Load Products</h1>

    <h2>Please try again later.</h2>

    `;

});
