//!Basket Array with details
let bookBasket = JSON.parse(sessionStorage.getItem("basket")) || [
    {
        title: "Percy Jackson and The Lightning Thief",
        price: 12.99,
        image: "images/percyJacksonLT.png",
        quantity: 0
    },

    {
        title: "Harry Potter and The Prisoner of Azkaban",
        price: 8.99,
        image: "images/harryPotterPoA.jpg",
        quantity: 0
    },

        {
        title: "Noughts & Crosses",
        price: 10.50,
        image: "images/noughtsAndCrosses.jpg",
        quantity: 0
    },

    {
        title: "Holes",
        price: 15.00,
        image: "images/holes.jpg",
        quantity: 0
    }
];

//!Global Functions
    //Updating basketPreview, can be updated between different pages
    //and is then added to the session storage
function updateBasketPreview(){
    //Variables/constants for dynamic total display
    const previewTotal = document.getElementById("basketPreviewTotal");
    const basketPreviewContents = document.getElementById("basketContents");
    let totalprice = 0.00;
    //clearing current contents of basketPreviewContents
    basketPreviewContents.innerHTML= "";

    //Displays each book that has been added to basket along with quantity
    bookBasket.forEach(book =>{
        if(book.quantity > 0){ //checks book has been added (>0)
            //add prices to total
            totalprice += (book.price * book.quantity);
            //add books in basket to html
            basketPreviewContents.innerHTML += ` 
            <li class="basketPreviewItem">
                <img src="${book.image}" class="basketPreviewImages" alt="Image of ${book.title}">
            
                <div class="basketPreviewItemDetails">
                    <h3>${book.title}</h3>
                    <p class="basketPreviewPrices">£${book.price.toFixed(2)}</p>
                    <input type="number" class="basketPreviewQuantity" value="${book.quantity}" data-title="${book.title}">
                </div>


            </li>
            `;
        }
    })

    //Update the total price displayed
    previewTotal.textContent = `Total: £${totalprice.toFixed(2)}`;
    sessionStorage.setItem("total", JSON.stringify(totalprice.toFixed(2)));

    //Update sessionStorage with the new basket
    sessionStorage.setItem("basket", JSON.stringify(bookBasket));

    //Listeners for change in quantity from basket
    const quantityInputs = document.querySelectorAll(".basketPreviewQuantity");
        //Update quantity on event that quantity has been modified
    quantityInputs.forEach(input => {
        input.addEventListener("change", () => {
            const titleChanged = input.dataset.title;
            const newQuantity = parseInt(input.value);

            bookBasket.forEach(book => {
                if(book.title === titleChanged){
                    book.quantity = newQuantity;
                }
            });
            
            updateBasketPreview();
        });
    });



}

window.onload = () => {

    if (window.location.pathname.includes('index.html')){
        //!Variables & Constants
        const menuButton = document.getElementById("menuIcon");
            //Navigation Bar
        const navBar = document.getElementById("navBar");
        let navBarShowing = false;
            //Adding books to basket
        const addToBasketBtn = document.querySelectorAll(".addToBasket");
            //Basket button
        const basketBtn = document.getElementById("basketIcon");
            //Basket preview
        const basketPreview= document.getElementById("basketPreview");
        let basketShowing = false;
            //Checkout button
        const checkoutBtn = document.getElementById("proceedToCheckout");

        //!Default Setup
            //Making navigation bar and basket preview not displayed to begin, 
            // unless the buttons are clicked
                //using style.display also removes space it would of took up that makes the page
                //look unprofessional when hidden
        if(navBarShowing){
            navBar.style.display = "flex";
        } else{
            navBar.style.display = "none";
        }
        if (basketShowing){
            basketPreview.style.display = "flex";
        } else{
            basketPreview.style.display = "none";
        }
            //Load the session storage items into basket preview
            updateBasketPreview();

        //!Event Listeners
        //Opening Menu (The navigation bar)
        menuButton.addEventListener('click', () => {
            navBarShowing = !navBarShowing;

            if(basketShowing){
                basketShowing = false;
                basketPreview.style.display = "none";
            }

            if(navBarShowing){
                navBar.style.display = "flex";
            } else{
                navBar.style.display = "none";
            }

        });

        //Adding books to the basket
            //loops through each of the "Add to Basket" buttons 
            // to check for the 'click' event
        addToBasketBtn.forEach(button =>{
            button.addEventListener('click', () => {
                //get the parent (bookDescription) of button and store the h2 (title) within the parent 
                const bookTitle = button.parentElement.querySelector("h2").textContent; 

                //Adding books to the basket array along with quantity
                for(let i=0; i<bookBasket.length; i++){
                    if (bookTitle === bookBasket[i].title){
                        bookBasket[i].quantity += 1;
                    }
                }
                //Update the basket
                updateBasketPreview();
            })
        });

        //Display the basket preview
        basketBtn.addEventListener('click', displayBasketPreview);
        
        //Redirect to the payment page
        checkoutBtn.addEventListener('click', () => {
            window.location.href = "pay.html";
        })


        //!Functions
            //Basket preview before going to home page
        function displayBasketPreview(){
            //hide the navigation bar, the preview will take its place
            if(navBarShowing){
                navBarShowing = false;
                navBar.style.display = "none";
            }
            //display the basket preview
            basketShowing = !basketShowing;

            if (basketShowing){
                basketPreview.style.display = "flex";
            } else{
                basketPreview.style.display = "none";                
            }
        }



    }

    if (window.location.pathname.includes('pay.html')){
        //!Variables & Constants
            //Menu button
         const menuButton = document.getElementById("menuIcon");
            //Home button
        const homeBtn = document.getElementById("homeButton")
            //Navigation Bar
        const navBar = document.getElementById("navBar");
        let navBarShowing = false; 
            //Card Details
        const cardNumber = document.getElementById("cardNumber");
        const expiryMonth = document.getElementById("expiryMonth");
        const expiryYear = document.getElementById("expiryYear");
        const cvv = document.getElementById("cvv");
        const submitPaymentBtn = document.getElementById("continuePayment");

        //!Default Setup
            //Making navigation bar and basket preview not displayed to begin, 
            // unless the buttons are clicked
                //using style.display also removes space it would of took up that makes the page
                //look unprofessional when hidden
        if(navBarShowing){
            navBar.style.display = "flex";
        } else{
            navBar.style.display = "none";
        }

        //update basket so it is loaded onto page
        updateBasketPreview();

        //!Event Listeners
        //Opening Menu (The navigation bar)
        menuButton.addEventListener('click', () => {
            navBarShowing = !navBarShowing;

            if(navBarShowing){
                navBar.style.display = "flex";
            } else{
                navBar.style.display = "none";
            }

        });

        //Redirecting to home page on button click
        homeBtn.addEventListener('click', () => {
            window.location.href = "index.html";
        });

        //Submitting payment causes checks to occur
        submitPaymentBtn.addEventListener('click', (e) => {
            e.preventDefault();

            //Send a POST Request if details pass checks
            if (checkCardDetails() === -1){
                return;
            } else{
                sendPOSTRequest();
            }
        });


        //!Functions
        //Checking if card is valid
        function checkCardDetails(){
            //Regular Expression Format Constant & Variables
            const digits_regEx = /^\d+$/;
            let numberValue = cardNumber.value.replace(/\s/g, "");

            //Check that only numbers have been inputted
            if (!numberValue.match(digits_regEx)){
                alert("Invalid characters in 'Card Number' field!");
                return (-1);
            }
            //Check if it is a valid card type
                //If invalid notify user
            if (checkCardType(cardNumber.value) === "Invalid Card Type"){
                alert("Invalid Card Type");
                return (-1);
            } 
            else{
                //Save card type to session storage
                sessionStorage.setItem("cardType", (checkCardType(cardNumber.value)));
                //Save card number to session storage
                sessionStorage.setItem("cardNumber", (cardNumber.value.replace(/\s/g, "")));
                //Check if card has expired
                if (checkCardExpiry() === -1){
                    alert("Your card has expired!");
                    return (-1);
                } //Check if expiry dates have been entered
                else if(checkCardExpiry() === -2){
                    alert("Expiry Date has not been entered!");
                    return (-1);                   
                }    
                else{ //Check the cvv has been correctly inputted
                    if (checkCardCvv() === -1){
                        alert("Invalid CVV input!");
                        return (-1);
                    }
                    else{
                        return (1);
                    }
                }
            }
        }
        //Card Type Check
        function checkCardType(number){
            //Regular Expression Format Constants
            const mastercard_regEx = /^5[1-5][0-9]{14}$/;
            const visa_regEx = /^4[0-9]{12}(?:[0-9]{3})?$/;
            const amex_regEx = /^3[47][0-9]{13}$/;
            const discover_regEx = /^6(?:011|5[0-9]{2})[0-9]{12}$/;

            //Remove Spaces from input
            number = number.replace(/\s/g, "");

            //Card Type Regular Expression checks
            if (number.match(mastercard_regEx)){
                return ("mastercard");
            }
            else if(number.match(visa_regEx)){
                return ("visa");
            }
            else if(number.match(amex_regEx)){
                return ("amex");
            }
            else if(number.match(discover_regEx)){
                return("discover");
            }
            else{
                return("Invalid Card Type");
            }
        }
        //Expiry Check
        function checkCardExpiry(){
            //Date Constants
            const t = new Date();
            const t_month = t.getMonth()+1;
            const t_year = t.getFullYear();
 
            //Check expiry date has been entered
            if(expiryMonth.value === "" || expiryYear.value === ""){
                return(-2);
            }            

            //Expiry Check
            if (parseInt(expiryYear.value) < t_year || parseInt(expiryYear.value) == t_year && parseInt(expiryMonth.value) < t_month){
                return(-1);
            }
        }
        //Cvv Check
        function checkCardCvv(){
            //cvv Regular Expression constant
            const cvv_regEx = /^[0-9]{3,4}$/;

            //check if cvv is correctly expressed
            if (!cvv.value.match(cvv_regEx)){
                return(-1);
            }
        }
        //Post Request to Server
        function sendPOSTRequest(){
            //Constants for API url & data to be sent
            const savedCardNumber = sessionStorage.getItem("cardNumber");
            const apiUrl ="https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard";
            const expYear = parseInt(expiryYear.value);
            const expMonth = parseInt(expiryMonth.value);
            const cvvValue = cvv.value;

            //data to be sent to api
            const apiData = {
                "master_card": savedCardNumber,
                "exp_year": expYear,
                "exp_month": expMonth,
                "cvv_code": cvvValue
            };

            //Fetch the api url and conditions for request
            fetch(apiUrl, {
                method: "post",
                headers:{
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(apiData)
            }) //Response check from server
            .then((response) => {
                if (response.status === 200){
                    return response.json();
                }else if(response.status === 400){
                    throw "Bad data was sent to the server, the API only accepts mastercard!";
                }else{
                    throw "Something went wrong";
                }
            }) //Parsing response and providing message to user
            .then((resJson) => {
                alert(resJson["message"]);
                window.location.href = "success.html"
            })
            .catch((error) => {
                alert(error);
            })

        }

    }

    if (window.location.pathname.includes('success.html')){
        //!Variables & Constants
        const menuButton = document.getElementById("menuIcon");
            //Navigation Bar
        const navBar = document.getElementById("navBar");
        let navBarShowing = false;
            //Home button
        const homeBtn = document.getElementById("homeButton")

        //!Default Setup
            //Making navigation bar and basket preview not displayed to begin, 
            // unless the buttons are clicked
                //using style.display also removes space it would of took up that makes the page
                //look unprofessional when hidden
        if(navBarShowing){
            navBar.style.display = "flex";
        } else{
            navBar.style.display = "none";
        }
            //Load the session storage items into basket preview
            displayReceipt();

        //!Event Listeners
        //Opening Menu (The navigation bar)
        menuButton.addEventListener('click', () => {
            navBarShowing = !navBarShowing;

            if(navBarShowing){
                navBar.style.display = "flex";
            } else{
                navBar.style.display = "none";
            }

        });

        //Redirecting to home page on button click
        homeBtn.addEventListener('click', () => {
            window.location.href = "index.html";
        });


        //!Functions
        function displayReceipt(){
            //!Variables/constants for receipt display
            const previewTotal = document.getElementById("basketPreviewTotal");
            const receiptContents = document.getElementById("receiptContents");
            // Card Information Confirmation Variables
            const cardConfirmation = document.getElementById("cardConfirmation");
            const savedCardNumber = sessionStorage.getItem("cardNumber");
            const lastFourDigits = savedCardNumber.slice(-4);

            let totalprice = 0.00;

            //clearing current contents of receiptContents
            receiptContents.innerHTML= "";

            //Displays each book that has been added to basket along with quantity
            bookBasket.forEach(book =>{
                if(book.quantity > 0){ //checks book has been added (>0)
                    //add prices to total
                    totalprice += (book.price * book.quantity);
                    receiptContents.innerHTML += ` 
                    <li class="basketPreviewItem">
                        <img src="${book.image}" class="basketPreviewImages" alt="Image of ${book.title}">
                    
                        <div class="basketPreviewItemDetails">
                            <h3>${book.title}</h3>
                            <p class="basketPreviewPrices">£${book.price.toFixed(2)}</p>
                            <p class="receiptQuantity">Quantity: ${book.quantity}</p>
                        </div>


                    </li>
                    `;
                }
            })

            //Add the card number with only last 4 digits basketShowing
            cardConfirmation.textContent = `Your card ends in **** **** **** ${lastFourDigits}`;

            //Update the total price displayed
            previewTotal.textContent = `Total: £${totalprice.toFixed(2)}`;
            sessionStorage.setItem("total", JSON.stringify(totalprice.toFixed(2)));
        }    

    }

}