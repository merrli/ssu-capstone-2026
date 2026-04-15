import React from "react";
import Card from 'react-bootstrap/Card';

const LandingPage = () => {

    return (
        <div className = "bg-blue-500 text-white p-5">
            <Card style ={{ width: '18rem' }} className = "mx-2 my-2">
                <Card.Body>
                    <Card.Title>RoomMeet</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">Find your perfect roommate today!</Card.Subtitle>
                    <Card.Text>

                    </Card.Text>
                    <Card.Link  href="/register">Get Started</Card.Link>
                    <Card.Link href="/login">Login</Card.Link>
                </Card.Body>
            </Card>
        </div>
    );
}
export default LandingPage;