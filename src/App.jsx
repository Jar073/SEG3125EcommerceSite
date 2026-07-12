import React, { useState } from 'react';

//all the products in stock --> if you make it on sale add a salePrice
const products = [
  {id:1, name:'Banana', price: 0.37, category: ['Fruits and Vegetables','Snacks'], image:'/images/products/banana.png', isOnSale: false},
  {id:2, name:'Grapes', price: 7.99, category: ['Fruits and Vegetables'], image:'/images/products/grapes.png', isOnSale: true, salePrice: 5.49},
  {id:3, name:'Carton of Eggs', price: 3.99, category: ['Dairy and Eggs'], image:'/images/products/eggs.png', isOnSale: false},
  {id:4, name:'Bag of 2.3% Milk', price: 6.45, category: ['Dairy and Eggs','Beverages'], image:'/images/products/milk.png', isOnSale: false},
  {id:5, name:'Steak', price: 39.99, category: ['Meat and Poultry'], image:'/images/products/steak.png', isOnSale: false},
  {id:6, name:'Chicken Thighs', price: 5.99, category: ['Meat and Poultry'], image:'/images/products/chicken.png', isOnSale: false},
  {id:7, name:'Loaf of Bread', price: 5.99, category: ['Grain and Pantry'], image:'/images/products/bread.png', isOnSale: false},
  {id:8, name:'White Rice', price: 5.99, category: ['Grain and Pantry'], image:'/images/products/rice.png', isOnSale: false},
  {id:9, name:'Water Bottle', price: 5.99, category: ['Beverages'], image:'/images/products/water.png', isOnSale: false},
  {id:10, name:'Orange Juice', price: 7.99, category: ['Beverages'], image:'/images/products/juice.png', isOnSale: false},
  {id:11, name:'Box of Crackers', price: 6.99, category: ['Snacks','Grain and Pantry'], image:'/images/products/crackers.png', isOnSale: false},
  {id:12, name:'Chocolate Bar', price: 7.99, category: ['Snacks'], image:'/images/products/chocolate.png', isOnSale: false},
  {id:13, name:'Frozen Peas', price: 4.99, category: ['Frozen Meals'], image:'/images/products/peas.png', isOnSale: false, isOnSale: true, salePrice: 3.49},
  {id:14, name:'Popsicles', price: 7.49, category: ['Frozen Meals','Snacks'], image:'/images/products/popsciles.png', isOnSale: false},
  {id:15, name:'Plant based Chicken Burgers', price:11.99, category: ['Vegan and Vegetarian Options', 'Frozen Meals'], image:'/images/products/chickenburgers.png', isOnSale: true, salePrice: 11.49},
  {id:16, name:'Vegan Margarine', price: 5.49, category: ['Vegan and Vegetarian Options','Grain and Pantry'], image:'/images/products/margarine.png', isOnSale: false}
];

//Aisles
const categories = [
  {label: 'Shop All', value: 'All'},
  {label: 'Deals', value: 'Deals'},
  {label: 'Fruits and Vegetables', value: 'Fruits and Vegetables'},
  {label: 'Dairy and Eggs', value: 'Dairy and Eggs'},
  {label: 'Meat and Poultry', value: 'Meat and Poultry'},
  {label: 'Grain and Pantry', value: 'Grain and Pantry'},
  {label: 'Beverages', value: 'Beverages'},
  {label: 'Snacks', value: 'Snacks'},
  {label: 'Frozen Meals', value: 'Frozen Meals'},
  {label: 'Vegan and Vegetarian Options', value: 'Vegan and Vegetarian Options'}
];

export default function App() {
  //useState used to essentially manage the react
  const [currentView, setCurrentView] = useState('shop');
  //manages grocery dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  //support dropdown
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  //form management
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  //all acts as the main page
  const [selectedCategory, setSelectedCategory] = useState('All');
  //empty search and cart on launch
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);

  //used for the payment form --> start blank with default date, time and payment type since its harder to check
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    email: '', 
    date: 'Monday', 
    time: '8:00',   
    payment: 'card'
  });

  //used in the confirmation screen to show user input time and date
  const [confirmedOrderDetails, setConfirmedOrderDetails] = useState({ date: '', time: '' });

  //assisted generation --> basically it simplied my product adding search
  //create the holder var
  const addToCart = (product) => {
    //grabs if the item has both a sale price and a normal price grab and set both using the ? --> ternary operator. Otherwise it defaults to the regular price
    const activePrice = product.isOnSale && product.salePrice ? product.salePrice : product.price;
    //get the current unadded to cart
    setCart((prevCart) => {
      //check to see if the item exists, if it does set the current item.id as the product id 
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        //this was mainly the generated part, basically loop through the cart, if the item exists increase the exact item's cart quantity by one
        return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
        //this comment his is just for future reference to myself: prevCart.map((item)) starts item search, => item.id === product.id ? checks the current id against the product id in the cart
      }
      //also assisted generation, it's just an efficient way of doing if you're actually adding an item, append said item, otherwise the above code directly increases prevCart's specific product count
      return [...prevCart, { ...product, activePrice, quantity: 1 }];
    });
  };

  //generated code
  const updateQuantity = (id, amount) => {
    //get the prevCart from above, loop through the cart
    setCart((prevCart) => prevCart.map((item) => {
      if (item.id === id) {
        //if the idex item has the same item id as the one search for; update the quantity by the amount (used because it will handle -1)
        const nextQty = item.quantity + amount;
        //if the updated quantity is >0 then return the new item, otherwise add an empty item (null)
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      //return each non modified item
      return item;
      //this is interesting, you can filler null items out by filtering a boolean some reason
    }).filter(Boolean));
  };

  //.reduce assistance --> .reduce loops through the cart checking each item and adding the total (starting from 0) then returns said total
  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const totalCartPrice = cart.reduce((total, item) => total + (item.activePrice * item.quantity), 0);
  const totalCartPriceTaxed = totalCartPrice * 1.13; 

  //assisted generation
  //finds the products of a certain filter --> creates a new filtered array
  const filteredProducts = products.filter(product => {
    //if a user has searched for the item, convert the query and then include all items that's name has the query in it
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    //generated code --> priority search for if a user searches something it checks all items and not just the category
    if (searchQuery.trim() !== '') return matchesSearch;
    //if you're looking at the deals section it just returns all items with the isOnSale boolean
    if (selectedCategory === 'Deals') return product.isOnSale;
    //modified generation --> simplied my code but basically if the category is All, then return all items
    return selectedCategory === 'All' ? true : product.category.includes(selectedCategory);
  });

  //handles the checkout submission --> pageChange is basically a listener event that can be called
  const handleCheckout = (pageChange) => {
    //prevent the page from reloading
    pageChange.preventDefault();
    //save the selected time, date and payment
    setConfirmedOrderDetails({ date: formData.date, time: formData.time });
    //close the checkout page and open the feedback page
    setIsCheckoutOpen(false);
    setIsFeedbackOpen(true);
    //clear cart --> i wanted to make it feel like the order was like submitted in a way
    setCart([]);
  };

  //handles the feedback submission
  const handleFeedbackSubmit = (pageChange) => {
    pageChange.preventDefault();
    //close the feedback pop up page thingy
    setIsFeedbackOpen(false);
    //reset the form to the default state for next use
    setFormData({ name: '', phone: '', email: '', date: ' ', time: '8:00', payment: 'card' });
  };





  //this is the HTML part; react doesnt like doing multiple pages so i've tried to format everything nicely
  return (
    //wrap everything to keep uniform
    <div className="app-wrapper">

      {/*Header Bar*/}
      <header className="top-header">

        {/*Clicking logo will bring you back to 'main' page (all categories no search)*/}
        <div className="logo-box" onClick={() => {setSelectedCategory('All'); setSearchQuery(''); setCurrentView('shop');}}>
          <img src="/images/elements/logo.png" alt="Gros Souris Logo" className="logo-image" />

          <div className="store-info">
            <span className="store-name">Gros Souris</span>
            <span className="store-sub">Grocery Store</span>
          </div>
        </div>

        {/*Search Bar*/}
        <div className="search-bar">
          <input
            //input type
            type="text"
            //what it displays when empty
            placeholder="Search for items"
            //searchQuery captures what is searched
            value={searchQuery} 
            //on search call the pageChange event and search that item --> assisted generation
            onChange={(pageChange) => { setSearchQuery(pageChange.target.value); setCurrentView('shop');}} 
            className="search-input" 
          />
          <img src="/images/elements/magnifyingglass.png" alt="Search Image" className="search-glass"/>
        </div>

        {/*Checkout*/}
        <button className="cart-button" onClick={() => setCurrentView('checkout')}>
          <div className="cart-image-holder">
            <img src="/images/elements/shoppingcart.png" alt="Shopping Cart Image" className="shopping-cart-image"/>
          </div>
          {/*Display the number of items in the cart*/}
          <span className="cart-num-display">{totalCartCount}</span>
        </button>
      </header>


      {/*nav bar*/}
      <nav className="navbar">
        <div className="aisle-tab">
          {/*assisted generation --> if clicked open/close dropdown and close support*/}
          <div className="dropdown-button" onClick={() => {setIsDropdownOpen(!isDropdownOpen); setIsSupportOpen(false);}}>
            Groceries <span className="dropdown-arrow">▼</span>
          </div>
          {/*generated --> set the category to the deals*/}
          <div className="deals-tab" onClick={() => {setSelectedCategory('Deals'); setSearchQuery(''); setCurrentView('shop'); setIsDropdownOpen(false); setIsSupportOpen(false);}}>
            Current Deals
          </div>
        </div>
        
        <div className="customer-support-tab">
          {/*basically same as above but for support*/}
          <div className="support-dropdown" onClick={() => {setIsSupportOpen(!isSupportOpen); setIsDropdownOpen(false);}}>
            Customer Support <span className="dropdown-arrow">▼</span>
          </div>
          {/*support menu handling was generated*/}
          {isSupportOpen && (
            <div className="support-menu">
              <div className="support-item-header">Contact Information</div>
              {/*6423 is MICE on a numpad... im so proud of this secret im leaving a comment just to highlight it to the few that may read it*/}
              <div className="support-item-text">Call: 1-800-123-6423</div>
              <div className="support-item-text">Email: realemail@bigcheddar.com</div>
            </div>
          )}
        </div>

        {/*still part of the dropdown that was generated --> basically get the categories and display them*/}  
        {isDropdownOpen && (
          <ul className="dropdown-menu">
            {categories.map((cat) => (
              <li 
                key={cat.value} 
                className="dropdown-item" 
                onClick={() => {setSelectedCategory(cat.value); setSearchQuery(''); setCurrentView('shop'); setIsDropdownOpen(false);}}>
                {cat.label}
              </li>
            ))}
          </ul>
        )}
      </nav>


      {/*main shopping 'page' --> assisted generation*/}
      {/*if the view is shop, do the following, or skip to the next segment*/}
      {currentView === 'shop' ? (
        <main className="main-catalog">
          <h2 className="aisle-title">
            {/*generated --> checks all items for the search query "`" is used to dynamically display the text*/}
            {searchQuery.trim() !== '' ? `Search Results for "${searchQuery}"` : (selectedCategory === 'All' ? 'All Inventory Items' : `${selectedCategory}`)}
          </h2>

          {/*product cards/grid*/}
          <div className="product-grid">
            {/*looks through the filtered products to create cards for them*/}
            {filteredProducts.map(product => {
              {/*check if the item appears in the cart*/}
              const cartItem = cart.find(item => item.id === product.id);
              return (
                /*render card from product keys*/
                <div key={product.id} className="product-card">
                  <div className="image-container">
                    <img src={product.image} alt={product.name} className="product-image"/>
                  </div>
                  <div className="card-details">
                    <h4 className="product-name">{product.name}</h4>

                    {/*sale handler --> generated; checks if product is on sale, if it is display the sale price and old price as respective classes else just display the generic price*/}
                    <div className="price-container">
                      {product.isOnSale && product.salePrice ? (
                        <>
                           {/*toFixed(2) rounds/sets numbers so a value of 2 set it to 2 decimals 5.4 --> 5.40*/}
                          <p className="product-price sale">${product.salePrice.toFixed(2)}</p>
                          <p className="original-price-crossed">${product.price.toFixed(2)}</p>
                        </>
                      ) : (
                        <p className="product-price">${product.price.toFixed(2)}</p>
                      )}
                    </div>

                    {/*+/NUM/- display on cards --> assisted generation*/}
                    {/*checks if the current item is in the cart, if it is we know theres at least one so we display the amount controls, otherwise display the plus*/}
                    {cartItem ? (
                      <div className="amount-controls card-position">
                        <button onClick={() => updateQuantity(product.id, -1)} className="amount-control-button">-</button>
                        <span className="control-amount">{cartItem.quantity}</span>
                        <button onClick={() => updateQuantity(product.id, 1)} className="amount-control-button">+</button>
                      </div>
                    ) : (
                      <button className="plus-button" onClick={() => addToCart(product)}>+</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>


      ) : (
        /*checkout page --> generated*/
        <main className="checkout-page-container">
          {/*reuse the aisle-title*/}
          <h2 className="aisle-title font-times">Shopping Cart</h2>
          
          {/*generated --> was struggling with the visual, but basically this part find the correct item, displays the image, name, price etc*/}
          <div className="checkout-content-layout">
            <div className="checkout-items-list hidden-borders">
              {cart.map((item) => (
                <div key={item.id} className="checkout-item-row framed-capsule-card">
                  <img src={item.image} alt={item.name} className="checkout-item-thumb background-grey"/>
                  <div className="checkout-item-details">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="item-unit-price">${item.activePrice.toFixed(2)} Each</p>
                  </div>
                  
                  {/*reused from the cards*/}
                  <div className="amount-controls">
                    <button onClick={() => updateQuantity(item.id, -1)} className="amount-control-button">-</button>
                    <span className="control-amount">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="amount-control-button">+</button>
                  </div>
                  
                  {/*get the total price per item*/}
                  <p className="item-subtotal-price font-bold large-text">${(item.activePrice * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>


            {/*check out summary --> assisted generation for the visual aspect*/}
            <div className="order-summary-invoice-card custom-wireframe">
              <h3>Check out Information</h3>
              <div className="summary-data-line space-aligned">
                <span className="font-bold">Total Items:</span>
                <span className="font-bold right-align">{totalCartCount}</span>
              </div>
              <div className="summary-data-line space-aligned">
                <span className="font-bold">Total Cost:</span>
                <span className="font-bold right-align">${totalCartPrice.toFixed(2)}</span>
              </div>
              <div className="summary-data-line space-aligned">
                <span className="font-bold">After Tax:</span>
                <span className="font-bold right-align">${totalCartPriceTaxed.toFixed(2)}</span>
              </div>
              <button 
                //start the checkout form process
                className="process-checkout-action-btn pill-blue-btn" 
                onClick={() => setIsCheckoutOpen(true)}
              >Checkout Now
              </button>
            </div>
          </div>
        </main>
      )}


      {/*check out form, assisted generation*/}
      {isCheckoutOpen && (
        <div className="form-background">
          <div className="form-box">
            {/*close checkout on x*/}
            <button className="close-button" onClick={() => setIsCheckoutOpen(false)}>x</button>
            <h3>Schedule Pickup</h3>
            {/*generated part --> I could not for the life of me figure out how to set/save the form data but below works*/}
            <form onSubmit={handleCheckout} className="checkout-form-element">
              <label>Name:
                <input type="text" required value={formData.name} onChange={(pageChange) => setFormData({...formData, name: pageChange.target.value})} />
              </label>
              <label>Phone Number:
                <input type="tel" required value={formData.phone} onChange={(pageChange) => setFormData({...formData, phone: pageChange.target.value})} />
              </label>
              <label>Email Address:
                <input type="email" required value={formData.email} onChange={(pageChange) => setFormData({...formData, email: pageChange.target.value})} />
              </label>
              
              {/*day drop down; could've done monday through friday but i feel like most grocery stores are open all days a week*/}
              <label>Pickup Day:
                {/*Not generated but taken from above which was.. so assisted generation (?)*/}
                <select value={formData.date} onChange={(pageChange) => setFormData({...formData, date:pageChange.target.value})}>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
                </select>
              </label>

              {/*time selected drop down --> i probably should've used that calendar thingy, but hey this way i can give the workers a mandated lunch break --> open 8-9 ~30 minute pickup intervals*/}
              <label>Pickup Time:
                {/*Not generated but taken from above which was.. so assisted generation (?)*/}
                <select value={formData.time} onChange={(pageChange) => setFormData({...formData, time:pageChange.target.value})}>
                  <option value="8:00">8:00</option>
                  <option value="8:30">8:30</option>
                  <option value="9:00">9:00</option>
                  <option value="9:30">9:30</option>
                  <option value="10:00">10:00</option>
                  <option value="10:30">10:30</option>
                  <option value="11:00">11:00</option>
                  <option value="11:30">11:30</option>
                  <option value="13:00">13:00</option>
                  <option value="13:30">13:30</option>
                  <option value="14:00">14:00</option>
                  <option value="14:30">14:30</option>
                  <option value="15:00">15:00</option>
                  <option value="15:30">15:30</option>
                  <option value="16:00">16:00</option>
                  <option value="16:30">16:30</option>
                  <option value="17:00">17:00</option>
                  <option value="17:30">17:30</option>
                  <option value="18:00">18:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                </select>
              </label>

              <label>Payment Type:
                {/*Not generated but taken from above which was.. so assisted generation (?)*/}
                <select value={formData.payment} onChange={(pageChange) => setFormData({...formData, payment: pageChange.target.value})}>
                  <option value="card">Credit/Debit</option>
                  <option value="cash">Pay at Counter</option>
                </select>
              </label>
              <button type="submit" className="confirm-order-button">Confirm Order</button>
            </form>
          </div>
        </div>
      )}

      {/*feedback/reponse form*/}
      {isFeedbackOpen && (
        <div className="form-background">
          <div className="feedback-form-box">
            <button className="close-button" onClick={() => { setIsFeedbackOpen(false); setCurrentView('shop'); }}>x</button>
            
            <h2 className="feedback-heading">Order Received!</h2>
            <p className="feedback-text">
              Your order will be ready for pickup at {confirmedOrderDetails.time} on {confirmedOrderDetails.date}.
            </p>
            <p className="feedback-subtext">Thank you for shopping with Gros Souris!</p>
            
            {/*actual feedback section*/}
            <div className="feedback-section">
              {/*assisted generation to make the box and text box look nice + work*/}
              <form onSubmit={handleFeedbackSubmit} className="feedback-form-element">
                <label className="font-bold">Additional Feedback:
                  <textarea 
                    rows="3" 
                    placeholder="Help us improve..."
                    className="simple-textarea"
                  />
                </label>
                {/*specific complete button since it's inside of something --> generated*/}
                <button type="submit" className="submit-feedback-button complete-btn">Submit Feedback</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
