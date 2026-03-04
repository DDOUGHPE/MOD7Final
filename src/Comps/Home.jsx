import { Container, Carousel, Row, Col } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';    
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import Images from 'react-bootstrap/Image';



function HomePage() {
  const [products, setProducts] = useState([]);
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
  return (
    <>
    <h1 className="bg-secondary text-white">HOME</h1>
    <p className='text-secondary'>Welcome to the Alexander's Whack API Clothes store! This is your one-stop shop for all your fashion needs. Welcome to the Alexander's Whack API Clothes store! This is your one-stop shop for all your fashion needs.
      Browse our extensive collection of clothing items, from trendy tops and bottoms to stylish accessories. Whether you're looking for casual wear, formal attire, or something in between, we have it all. 
      Our user-friendly interface allows you to easily navigate through our product categories and find the perfect outfit for any occasion. 
      With secure payment options and fast shipping, shopping with us is convenient and hassle-free. Start exploring our store today and elevate your wardrobe with the latest fashion trends!
    </p>
    <br />
  
    <Carousel>
      <Carousel.Item>
        <Images
          className="d-block w-80 mx-auto p-3"
          src={products[0]?.image || "https://via.placeholder.com/800x400" }
          alt="REALLY AWFUL CLOTHING"
        />  
        <Carousel.Caption>
          <h3 className='text-dark bg-light'>BIG BULKY BACKPACKS</h3>
          <p className='text-dark bg-light'>CHECK OUT OUT BIG OL BLUE BACKPACKS, READY TO HELP YOU BALANCE YOUR LOAD!</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <Images
          className="d-block w-80 mx-auto p-3"
          src={products[1]?.image || "https://via.placeholder.com/800x400" }          
          alt="Stylish Bottoms"
        />
        <Carousel.Caption>
          <h3 className='text-dark bg-light'>COOL SHIRTS</h3>
          <p className='text-dark bg-light'>OUR SHIRTS ARE COOL AND COMFORTABLE! WE PROMISE, DON'T LISTEN TO YOUR FRIENDS AND FAMILY! THEY DONT KNOW STYLE, WE DO! </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <Images
          className="d-block w-80 mx-auto p-3"
          src={products[5]?.image || "https://via.placeholder.com/800x400" }          
          alt="Fashion Accessories"
        />
        <Carousel.Caption>
          <h3 className='text-dark bg-light'>Fashion Accessories</h3>
          <p className='text-dark bg-light'>Complete your outfit with our stylish fashion accessories.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    <br />
    <Button variant="secondary"  className="mx-auto d-block" href="/products">
      View Products
    </Button>
    </>
  );
}

export default HomePage;