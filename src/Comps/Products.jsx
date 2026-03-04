import  axios, { Axios } from "axios";
import { use, useEffect, useState } from "react"
import { Container, Row, Col, Card, Button, Accordion, Stack } from "react-bootstrap";   
import Image from 'react-bootstrap/Image';
import { href } from "react-router-dom";
import Form from 'react-bootstrap/Form';




const Products = () => {
        const [products, setProducts] = useState([]);
        const [visibleCount, setVisiblecount] = useState(20);
        const [error, setError] = useState("");

    useEffect(() => { 
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
            } catch (error) {
                setError("Failed to load data");
            }
        };
        fetchProducts();
    }, []);

    const deleteProduct = async (id) => {
            try {
                await axios.delete(`https://fakestoreapi.com/products/${id}`);
                setProducts(products.filter((product) => product.id !== id));
            } catch (error) {
                setError("Failed to delete product");
            }
            finally {
                alert("Product Deleted");
            }
        };

    const editProduct = async (id) => {
        try {
            window.location.href = `/EditProducts/${id}`;
        } catch (error) {
            setError("Failed to navigate to edit page");
        }   
    return (
        <>
        <Form>
            <Form.Group className="mb-3" controlId="formProductTitle">
                <Form.Label>Title</Form.Label>
                <Form.Control type="text" value={formData.title} onClick={handleChange} name="title" required/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formProductPrice">
                <Form.Label>Price</Form.Label>
                <Form.Control type="number" value={formData.price} onClick={handleChange} name="price" required/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="formProductImage">
                <Form.Label>Image URL</Form.Label>
                <Form.Control type="text" value={formData.image} onClick={handleChange} name="image" required/>
            </Form.Group>
        </Form>
        </>
    )
    };


    const visibleProducts = products.slice(0, 20);

    return (
        <>
        <div>
            <h1>REACT SHOP</h1>
            {error && <p>{error}</p>}
            <div className="products-container">
            {visibleProducts.map((product) => (
                <Container>
                    <Row className="justify-content-md-center">
                        <Col md={4} key={product.id}>
                <Card key={product.id} className="product-card">
                    <Image src={product.image} alt={product.title} fluid/>
                    <Card.Body>
                        <Card.Title>{product.title}</Card.Title>
                        <Card.Text className="">${product.price}</Card.Text>
                        <Accordion>
                        <Accordion.Header>Product Description</Accordion.Header>
                        <Accordion.Body>    
                        <Card.Text>{product.description}</Card.Text>
                        </Accordion.Body>
                        </Accordion>
                        <Stack direction="vertical" gap={2} className="mt-3">
                        <Button className="m-2" variant="success" href="#">Buy Now</Button>
                        <Button className="m-4" variant="danger" onClick={() => deleteProduct(product.id)}>DELETE PRODUCT</Button>
                        <Button className="m-4" variant="warning" onClick={() => editProduct(product.id)}>EDIT PRODUCT</Button>
                        </Stack>
                    </Card.Body>
                </Card>
                </Col>
                </Row>
                </Container>
            ))}
            </div>
        </div>
        </>
    );
}       
      
export default Products;
