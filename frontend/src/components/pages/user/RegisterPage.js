import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const url = `${process.env.REACT_APP_BASE_URL}/api/users/register`;

const RegisterPage = () => {
    const [data, setData] = useState({username: "", email: "", password: ""});
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = ({ currentTarget: input }) => {
        setData({...data, [input.name]: input.value });
    };

    useEffect(() => {


    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const {data: res} = await axios.post(url, data);
            const {token} = res;
            localStorage.setItem("token", token);

            navigate("/");
        }catch (error){
            if (
                error.response &&
                error.response.status >=400 &&
                error.response.status <=500){
                    setError(error.response.data.message);
                }
        }

    };
    return (
        <>
            <section>
                <div>
                    <div>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group controlID= "formUsername">
                                <Form.Label>Username</Form.Label>
                                <Form.Control
                                    type = "username"
                                    name = "username"
                                    placeholder = "Enter Username"
                                    onChange = {handleChange}
                                />
                            </Form.Group>
                            <Form.Group controlID= "formEmail">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control
                                    type = "email"
                                    name = "email"
                                    placeholder = "Enter Email"
                                    onChange = {handleChange}
                                />
                            </Form.Group>
                            <Form.Group controlID= "formPassword">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type = "password"
                                    name = "password"
                                    placeholder = "Enter Password"
                                    onChange = {handleChange}
                                />
                            </Form.Group>
                            {error && <div>{error}</div>}
                            <Button variant="primary" type="submit">
                                Register
                            </Button>
                        </Form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default RegisterPage;