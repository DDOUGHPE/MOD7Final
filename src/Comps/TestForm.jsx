import React, { useState } from 'react'; // Don't forget to import React and useState

function MyForm() {
  const [editingProductId, setEditingProductId] = useState(null); // State for which product is being edited
  const [productName, setProductName] = useState(""); // State for product name

  const handleEditClick = (productId) => {
    // This is an event handler, it's inside the component.
    // It can use the state setters defined in the component.
    setEditingProductId(productId);
    // Optionally fetch product details to pre-fill productName
    // setProductName(fetchedProductName);
  };

  const saveProductChanges = () => {
    // Logic to save changes using productName and editingProductId
    console.log(`Saving changes for product ${editingProductId}: ${productName}`);
    setEditingProductId(null); // Exit editing mode
    setProductName(""); // Clear product name state
  };

  return (
    <div>
      {/* ... render product list ... */}
      <button onClick={() => handleEditClick("some-product-id")}>Edit Product A</button>

      {editingProductId && (
        <div>
          <h3>Editing Product {editingProductId}</h3>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Product Name"
          />
          <button onClick={saveProductChanges}>Save</button>
          <button onClick={() => setEditingProductId(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default MyForm;
