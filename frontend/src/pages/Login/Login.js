import React, { useState, useEffect } from "react";
import { Button, Container, Paper, Typography } from "@mui/material"; // Updated to MUI v5
import { Col, Form, Row } from "react-bootstrap";
import AlertComp from "../../components/Alert/AlertComp";
import SpinnerComp from "../../components/Spinner/Spinner_comp";
import ToastComp from "../../components/Toast/Toast_Comp";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// import Styles from "./login.module.css";
import Axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const formSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    const userInfo = { email, password };
    try {
      const res = await Axios.post("http://localhost:5000/auth/login", userInfo);
      setLoading(false);
      if (res.data.errors) {
        setError(res.data.errors);
      } else {
        setToast(true);
        setError(null);
        setTimeout(() => {
          dispatch({ type: "SET__USER", payload: res.data.userInfo });
          localStorage.setItem("auth_token", res.data.accessToken);
          localStorage.setItem("user", JSON.stringify(res.data.userInfo));
        }, 3000);
      }
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.data) {
        setError(error.response.data.message);  
      } else {
        setError("An error occurred. Please try again later.");
      }
    }
  };

  useEffect(() => {
    if (user) {
      if (user.role === "Student") {
        navigate("/");
      } else if (user.role === "Admin") {
        navigate("/admin-dashboard");
      } else if (user.role === "Teacher") {
        navigate("/teacher-dashboard");
      }
    }
  }, [user, navigate]);

  return (
    <div style={{ fontFamily: "Poppins" }}>
      <Container>
        <ToastComp
          setToast={setToast}
          renderToast={toast}
          msg="Login Successful"
        />
        <Row>
          <Col md={6} className="mx-auto mt-4">
            <Paper className="p-4 shadow rounded">
              <Typography
                className="text-center text-primary mb-3"
                variant="h5"
              >
                Login Here
              </Typography>
              {loading && <SpinnerComp />}
              {error && error.userExist && (
                <AlertComp variant="danger" msg={error.userExist} />
              )}
              <Form onSubmit={formSubmitHandler}>
                <Form.Group controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Enter email"
                  />
                  <span style={{ color: "red" }}>{error && error.email}</span>
                </Form.Group>
                <Form.Group controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password"
                  />
                  <span style={{ color: "red" }}>
                    {error && error.password}
                  </span>
                </Form.Group>
                <Typography style={{ color: "GrayText" }} variant="subtitle2">
                  Don't have an account?{" "}
                  <Link to="/register">Register Here</Link>
                </Typography>
                <Button
                  className="mt-2"
                  color="primary"
                  variant="contained"
                  type="submit"
                >
                  Login
                </Button>
              </Form>
            </Paper>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
