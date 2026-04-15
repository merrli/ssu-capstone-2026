import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import getUserInfo from "../../../utilities/decodeJwt";

const PRIMARY_COLOR = "#223664ff";
const SECONDARY_COLOR = "#ffffff";
const url = `${process.env.REACT_APP_BASE_URL}/api/users/login`;

const LoginPage = () => {
    const [user, setUser] = useState(null);
    const [data, setData] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const labelStyle = {
        color: SECONDARY_COLOR,
        fontWeight: "bold",
    };

    const backgroundStyle = { background: PRIMARY_COLOR };

    const buttonStyle = {
        background: SECONDARY_COLOR,
        borderStyle: "none",
        color: PRIMARY_COLOR,
    };

    useEffect(() => {
        const currentUser = getUserInfo();
        setUser(currentUser);

        if (currentUser) {
            navigate("/home", { replace: true });
        }
    }, [navigate]);

    const handleChange = ({ currentTarget: input }) => {
        setData({ ...data, [input.name]: input.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const { data: res } = await axios.post(url, data);
            const { token } = res;

            // ✅ Store token
            localStorage.setItem("token", token);

            // ✅ Redirect after login
            navigate("/home", { replace: true });

        } catch (error) {
            if (
                error.response &&
                error.response.status >= 400 &&
                error.response.status <= 500
            ) {
                setError(error.response.data.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <section className="login-section">
            <div className="login-container" style={backgroundStyle}>
                <div className="login-form-container" style={backgroundStyle}>
                    <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                        
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formUsername">
                                <Form.Label style={labelStyle}>Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter username"
                                    name="username"
                                    onChange={handleChange}
                                    value={data.username}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formPassword">
                                <Form.Label style={labelStyle}>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Enter password"
                                    name="password"
                                    onChange={handleChange}
                                    value={data.password}
                                    required
                                />
                            </Form.Group>

                            {error && (
                                <p style={{ color: "red", marginTop: "10px" }}>
                                    {error}
                                </p>
                            )}

                            <Button
                                type="submit"
                                style={buttonStyle}
                                className="mt-2"
                            >
                                Log In
                            </Button>
                        </Form>

                        <p className="mt-3" style={{ color: SECONDARY_COLOR }}>
                            Don't have an account?{" "}
                            <Link to="/signup" style={{ color: "#ddd" }}>
                                Sign up
                            </Link>
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default LoginPage;
