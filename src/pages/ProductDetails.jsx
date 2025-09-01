import { Link, useParams } from "react-router-dom";
import { fetchProducts } from "../api/api";
import { Container, Row, Col, Image, Card, Button } from "react-bootstrap";
import { useEffect, useState } from "react";

const ProductDetails = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetchProducts().then(res => setData(res.data));
    })
    const { id } = useParams();
    const product = data.find((p) => p.id === Number(id));

    if (!product) {
        return <p>Yüklənir...</p>;
    }

    return (
        <Container>
            <Row className="justify-content-center">
                <h1 className="text-center mt-4 mb-5">Product Details</h1>
                <Col md={5} className="text-center">
                    <Image src={product.image} alt={product.title} fluid rounded />
                </Col>

                <Col md={7}>
                    <Card className="p-4 shadow-sm border-0">
                        <Card.Body>
                            <Card.Title className="mb-3" style={{ fontSize: "1.8rem", fontWeight: "bold" }}>
                                {product.title}
                            </Card.Title>
                            <Card.Text className="text-muted mb-3">
                                {product.description}
                            </Card.Text>
                            <h4 className="text-success mb-3">{product.price} AZN</h4>
                            <p><strong>Kateqoriya:</strong> {product.category}</p>
                            <p>
                                <strong>Reytinq:</strong> ⭐ {product.rating.rate} ({product.rating.count} səs)
                            </p>
                            <div className="d-flex gap-3 mt-4">
                                <Button className="btn btn-primary" variant="primary">Səbətə əlavə et</Button>
                                <Link className="btn btn-outline-primary" to={"/"}>Geri qayıt</Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;
