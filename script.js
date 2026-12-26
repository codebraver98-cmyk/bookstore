//let book={
    //fetchBook:function(bookName){
//        fetch('https://greenlitbooks.com/api/v1/books' + bookName)
//    .then((response)=>{
//        if(!response.ok){
//            alert("No book found");
//        throw new Error("No book found")
//        .catch((e)=>{
//            console.error(e);
//        });
//        
//        }
//        return(response.json());
//    })
//    .then((data)=>{
//        this.displayBook(data);
//    });
//},
//displayBook: function(data){
//    const {title}=data;
//    const {author}=data;
//    const {description}=data;
//    const {image_url}=data;
//    document.querySelector("#book-title").innerHTML=title;
//    document.querySelector("#book-author").innerHTML=author;
//    document.querySelector("#book-description").innerHTML=description;
//    document.querySelector("#book-image").src=image_url;
//},
//search: function(){
    //this.fetchBook(document.querySelector("#search-input").value);
//}}
//document.querySelector("#search-btn").addEventListener("click", function(){
//    book.search();
//});
//book.fetchBook("Tie It Out");

//let quote={
//    fetchQuote:function(quotetext){
//        fetch('https://zenquotes.io/api/quotes')
//    .then((response)=>{
//        return(response.json());
//    })
//    .then((data)=>{
//        this.displayQuote(data);
//    });
//
//    },
//    displayQuote: function(data){
//        const {quote}=data;
//        const {author}=data;
//        document.querySelector("#quote-text").innerHTML=quote;
//        document.querySelector("#quote-author").innerHTML=author;
//    },
//    refreshQuote: function(){
//        this.fetchQuote(document.querySelector("#quote-text").innerHTML);
//    }
//}
//document.querySelector("#new-quote-btn").addEventListener("click", function(){
//    quote.refreshQuote();
//});
//quote.fetchQuote("You can't let your failures define you. You have to let your failures teach you.");


//items=JSON.parse(localStorage.getItem('items'))||[] 

//const addbtn= document.getElementById('topsale-btn')
//addbtn.addEventListener('click',(e)=>{
//    const item={
//        name: document.querySelector("#book-title").innerHTML,
//        image: document.querySelector("#book-image").src
//    }
//    items.push(item);
//    localStorage.setItem('items',JSON.stringify(items))
//    alert('Item added to cart!')
//    displayCart()
//})

//function displayCart(){
//    const cartlist=document.querySelector('#cart-list')
//    cartlist.innerHTML='';
//    
//    items.forEach((item)=>{
//        const bigitem=document.createElement('div');
//        const itemname=document.createElement('p');
//        const itemimage=document.createElement('img');
//        const removebtn=document.createElement('button');
//        
//        removebtn.classList.add('remove')
//        bigitem.classList.add('bigitem')
//        itemimage.classList.add('itemimage')
//        itemname.classList.add('itemname')
//        removebtn.innerHTML='Remove';
//        itemname.innerHTML=item.name;
//        itemimage.src=item.image;
//
//        cartlist.appendChild(bigitem)
//        bigitem.appendChild(itemname)
//        bigitem.appendChild(itemimage)
//        bigitem.appendChild(removebtn)
        

//        removebtn.addEventListener('click',(e)=>{
//            items=items.filter((i) => i != item)
//            localStorage.setItem('items', JSON.stringify(items))
//            displayCart()
//        })
//    })
//}
//const button=document.getElementById("darkmode-btn");
//const body=document.querySelector("body");
//button.addEventListener("click",(e)=>{
//    body.classList.toggle('dark')
//})


let book = {
    fetchBook: function(bookName) {
        fetch('https://greenlitbooks.com/api/v1/books/' + encodeURIComponent(bookName))
            .then((response) => {
                if (!response.ok) {
                    throw new Error("No book found");
                }
                return response.json();
                })
                .then((data) => {
                    this.displayBook(data);
                })
            .catch((error) => {
                console.error(error);
                alert('No book found');
            });
    },

    displayBook: function(data) {
        const { title, author, description, image_url } = data;

        document.querySelector('#book-title').innerHTML = title;
        document.querySelector('#book-author').innerHTML = author;
        document.querySelector('#book-description').innerHTML = description;
        document.querySelector('#book-image').src = image_url;
    },

    search: function() {
        this.fetchBook(document.querySelector('#search-input').value);
    }
};

document.querySelector('#search-btn').addEventListener('click', function() {
    book.search();
});

book.fetchBook('Tie It Out');



// CART SECTION

let items = JSON.parse(localStorage.getItem('items')) || [];

const addbtn = document.getElementById('topsale-btn');

addbtn.addEventListener('click', (e) => {

    const item = {
        name: document.querySelector('#book-title').innerHTML,
        image: document.querySelector('#book-image').src
    };

    items.push(item);

    localStorage.setItem('items', JSON.stringify(items));

    alert('Item added to cart!');

    displayCart();
});

function displayCart() {

    const cartlist = document.querySelector('#cart-list');

    cartlist.innerHTML ='';

    items.forEach((item) => {

        const bigitem = document.createElement('div');
        const itemname = document.createElement('p');
        const itemimage = document.createElement('img');
        const removebtn = document.createElement('button');

        removebtn.classList.add('remove');
        bigitem.classList.add('bigitem');
        itemimage.classList.add('itemimage');
        itemname.classList.add('itemname');

        removebtn.innerHTML = 'Remove';

        itemname.innerHTML = item.name;
        itemimage.src = item.image;

        cartlist.appendChild(bigitem);

        bigitem.appendChild(itemname);
        bigitem.appendChild(itemimage);
        bigitem.appendChild(removebtn);

        removebtn.addEventListener("click", (e) => {

            items = items.filter((i) => i != item);

            localStorage.setItem('items', JSON.stringify(items));

            displayCart();
        });
    });
}

// Display previously saved items when the page loads
displayCart();