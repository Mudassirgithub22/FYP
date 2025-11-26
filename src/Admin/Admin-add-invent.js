import React from 'react';
//  import './Admin.css';
//  import '../component/signup.css'
 


 const YourComponent = () => {
 
   const addProduct = async (event) => {
     event.preventDefault();
 
     const P_id = document.getElementById('pid').value;
     const P_name = document.getElementById('pname').value;
     const P_detail = document.getElementById('pdetail').value;
     const P_price = document.getElementById('pprice').value;
     const P_quantity = document.getElementById('pquantity').value;
     const P_cat = document.getElementById('pcat').value;
     const P_discount = document.getElementById('pdiscount').value;
     const P_images = document.getElementById('pimage').value;
 
     try {
       // POST request using fetch()
       const response = await fetch('http://localhost:5000/api/addProduct', {
         method: 'POST',
         body: JSON.stringify({
           P_id: P_id,
           P_name: P_name,
           P_detail: P_detail,
           P_price: P_price,
           P_quantity: P_quantity,
           P_cat: P_cat,
           P_discount: P_discount,
           P_images: P_images
         }),
         headers: {
           'Content-type': 'application/json; charset=UTF-8'
         }
       });
 
       // Reset form values
       document.getElementById('pid').value = '';
       document.getElementById('pname').value = '';
       document.getElementById('pdetail').value = '';
       document.getElementById('pprice').value = '';
       document.getElementById('pquantity').value = '';
       document.getElementById('pcat').value = '';
       document.getElementById('pdiscount').value = '';
       document.getElementById('pimage').value = '';
 
       // Handle the response or perform any further actions
     } catch (error) {
       console.error('Error adding product:', error);
     }
   };
 
   return (
     <main>
       <section>
         <div className="sign_up">
           <h2>Add New Product</h2>
           <div className="sign_up_inner">
             <form encType="multipart/form-data" id="addproduct" onSubmit={addProduct}>
               <div className="input_name">
                 <select className="name type_name" value="" name="count" id="pid" required>
                   <option selected hidden value="">Product Type</option>
                   <option value="featured">Featured</option>
                   <option value="simple">Simple</option>
                 </select>
               </div>
               <div className="input_name">
                 <input type="text" placeholder="Product Name" name="pname" id="pname" required className="email_name" />
               </div>
               <div className="input_name">
                 <textarea className="product_detail email_name" name="pname" id="pdetail" placeholder="Product Detail" required></textarea>
               </div>
               <div className="input_name">
                 <input type="number" placeholder="Price" min="1" name="pprice" id="pprice" required className="name" />
                 <span>
                   <input type="number" placeholder="Quantity" min="1" max="1000" name="pquantity" id="pquantity" required className="name" onKeyPress={(e) => { if (e.target.value.length === 3) return false; }} />
                 </span>
               </div>
               <div className="input_name">
                 <input type="number" placeholder="Discount" min="1" max="99" name="pprice" id="pdiscount" required className="name" onKeyPress={(e) => { if (e.target.value.length === 2) return false; }} />
              </div>
              <>
  <div classname="input_name">
    <select classname="country" value="" name="count" id="pcat" required="">
      <option selected="" hidden="" value="">
        Select Category
      </option>
      <option value="BioFertilizer">Bio Fertilizer</option>
      <option val="BasicFertilizer">Basic Fertilizer</option>
      <option value="ImpportedFertilizer">Impported Fertilizer</option>
      <option value="RiceSeeds">rice seed</option>
      <option value="VegetableSeeds">Vegetable Seeds</option>
      <option value="FooderSeeds">corn seed</option>
      <option value="CoottnSeeds">cotton seed</option>
      <option value="Machine">Machine</option>
    </select>
    <div classname="arrow" />
  </div>
  <div classname="input_name">
    <input
      type="file"
      
      name="pimage"
      id="pimage"
      required=""
    />
  </div>
  <div classname="input_name">
    <button  classname="sign_button">
      submit
    </button>
  </div>
</>

              </form>
              </div>
              </div>
              </section>
              </main>
   )};
    export default YourComponent
 