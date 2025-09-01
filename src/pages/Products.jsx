import { Container, Button, Card, Col, Row } from 'react-bootstrap';
import { fetchProducts } from '../api/api';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Products = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchProducts().then(res => setData(res.data));
    }, [])
    
    return (
        <Container>
            <div className='d-flex justify-content-between align-items-center my-4'>
                <h1 className='text-center'>Products</h1>
                <Link className='btn btn-primary' to={'/products/new'}>Add Product</Link>
            </div>
            <Row>
                {
                    data.map(product =>
                        <Col key={product.id} lg={4} md={6} sm={12} className='my-3'>
                            <Card className='d-flex align-items-center' style={{ height: '100%' }}>
                                <Card.Img variant="top" className='img-fluid' style={{ height: '300px', width: '300px' }} src={product.image} />
                                <Card.Body>
                                    <Card.Title>{product.title}</Card.Title>
                                    <Card.Text>
                                        {product.description.substring(0, 80)}...
                                    </Card.Text>
                                    <Card.Text>
                                        ${product.price}
                                    </Card.Text>
                                    <Link className='btn btn-primary' to={`/products/${product.id}`}>Show details</Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    )
                }
            </Row>
        </Container>
    )
}

export default Products
