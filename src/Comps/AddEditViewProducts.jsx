import Form from 'react-bootstrap/Form';
import InputGroup  from 'react-bootstrap/InputGroup';   
import Button from 'react-bootstrap/Button';
import axios from 'axios';

function AddProduct () {
    const addAProduct = () => {
        try {
            axios.post('https://fakestoreapi.com/products', {
                title: "",
                price: "",     
                image: ""
            })
            .then((response) => {
                console.log(response.data);
            });
        } catch (error) {
            console.error("Failed to add product");
        }               
        finally {
            alert("Product Added");
        }   
    };      
    
        return (
        <>
        <div>
            <h2 className='m-3'>Add New Product</h2>
            <br />
            <Form>
                <InputGroup className="m-3 p-6" hasValidation>
                <Form.Group className="mb-3" controlId="formProductTitle">
                    <Form.Label>Product Title</Form.Label>
                    <Form.Control type="text" placeholder="Enter product title" required/>
                </Form.Group>
                <br />
                <Form.Group className="mb-3" controlId="formProductPrice">
                    <Form.Label>Price</Form.Label>
                    <Form.Control type="number" placeholder="Enter product price" required/>
                </Form.Group>   
                <br />
                <Form.Group className="mb-3" controlId="formProductImage">
                    <Form.Label>Image URL</Form.Label>
                    <Form.Control type="file" placeholder="Enter image URL" required/>
                </Form.Group>
                <br />
                <Form.Group className="mb-3" controlId="formProductImage">
                    <Form.Label>Category</Form.Label>
                    <Form.Control type="text" placeholder="Enter product category" required/>
                </Form.Group>
                <br />
                <Button variant="primary" type="submit" className="m-3" onClick={() => addAProduct()}>
                    Add Product
                </Button>
                </InputGroup>
            </Form>
        </div>
        </>
    );
}

export default AddProduct;

