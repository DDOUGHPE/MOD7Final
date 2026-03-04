import { use, useState } from "react";
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useEffect } from 'react';
import InputGroup from 'react-bootstrap/InputGroup';
import Products from "./Products";
import { useParams } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import Image from 'react-bootstrap/Image';



const EditProducts = () => {
    const { id } = useParams(); // Define id in the component's scope
    const [formData, setFormData] = useState({}); // Initialize formData state

    useEffect(() => {
        if (id) {
            const fetchProduct = async () => { 
                try {
                    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                    setFormData(response.data);
                }
                catch (error) {
                    console.error("Failed to load product data:", error);
                }
            };
            fetchProduct();
        }
    }, [id]);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const saveChanges = async () => {
        try {
            await axios.put(`https://fakestoreapi.com/products/${formData.id}`, formData)
            .then((response) => {
                console.log(response.data);
            });
        } catch (error) {
            console.error("Failed to save product changes");
        }
        finally {
            alert("Product Updated");
        }
    };

    return (    
        <>
        <h1>Edit Product ID: {id} </h1>
        <h2 className='m-3'>Edit Product</h2>
        <br />
        <Form>
            <InputGroup  hasValidation>
            <Row className="m-3 p-6">
                <Col xs="auto">
                <Form.Group className="" controlId="formProductTitle">
                    <Form.Label>Product Title</Form.Label>
                    <Form.Control type="textarea" value={formData.title} onChange={handleChange} name="title" required/>
                </Form.Group>
                </Col>
                <Col xs={7}>
                <Form.Group className="" controlId="formProductPrice">
                    <Form.Label>Price</Form.Label>
                    <Form.Control type="number" value={formData.price} onChange={handleChange} name="price" required/>
                </Form.Group>
                </Col>
            </Row>
            <Row className="m-3 p-6">
                <Col xs="auto">
                    <Form.Group className="" controlId="formProductImage">
                        <Form.Label>Image URL</Form.Label>
                        <Form.Control type="input" value={formData.image} onChange={handleChange} name="image" required/>
                    </Form.Group>
                    </Col>
            </Row>
                    <Row className="m-3 p-6 ">
                <Col>
                    <Image src={formData.image} alt="Product Image" thumbnail className="mt-3" />
                </Col>
            </Row>
            <Row className="m-3 p-6">
                <Col xs={7}>
                    <Button variant="primary" type="submit" className="d-block w-200" onClick={saveChanges}>Save Changes</Button>
                </Col>
                </Row>

            </InputGroup>
        </Form>
        </>
    );
};

export default EditProducts;
