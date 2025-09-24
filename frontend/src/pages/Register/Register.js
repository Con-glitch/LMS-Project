import { Button, Container, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import axios from "axios";
import AlertComp from "../../components/Alert/AlertComp";
import SpinnerComp from "../../components/Spinner/Spinner_comp";
import ToastComp from "../../components/Toast/Toast_Comp";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Register = () => {
  const [visiblePassword1, setVisiblePassword1] = useState(false);
  const [visiblePassword2, setVisiblePassword2] = useState(false);

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // const [regNo, setRegNo] = useState("");
  const [errorMsg, setErrorMsg] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const formSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (password !== confirmPassword) {
      return setErrorMsg("Passwords do not match");
    }
    if (userName === "" && email === "" && password === "" && confirmPassword === "") {
      alert("Please fill in all fields");
      setLoading(false);
      setToast(false)
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      setLoading(false);
      setToast(false)
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }
    const userInfo = {
      userName,
      email,
      password,
    };
    try {
      const res = await axios.post('http://localhost:5000/auth/register', userInfo)
      console.log(res.data); 
      setLoading(false);
      if (res.data.errors) {
        setError(res.data.errors);
      } else {
        setToast(true);
        setError(null);
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }
    } catch (error) {
      console.error("There was an error sending the request:", error);
      setLoading(false);
      // setErrorMsg("There was an error sending the request.");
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
          msg="Registration Success. Please Login"
        />
        <Row>
          <Col md={6} className="mx-auto mt-4">
            <Paper className="p-4 shadow rounded">
              <Typography
                className="text-center text-primary mb-3"
                variant="h5"
              >
                Register Here
              </Typography>
              {loading && <SpinnerComp />}
              {error && error.user && (
                <AlertComp variant="danger" msg={error.user} />
              )}
              <Form onSubmit={formSubmitHandler}>
                <Form.Group controlId="formBasicUserName" className="my-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    onChange={(e) => {
                      setUserName(e.target.value);
                    }}
                    type="text"
                    placeholder="Enter Your Username"
                  />
                  <span style={{ color: "red" }}>
                    {error && 'Username already exists'}
                  </span>
                </Form.Group>

                <Form.Group controlId="formBasicEmail" className="my-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    type="email"
                    placeholder="Enter email"
                  />
                  <span style={{ color: "red" }}>{error && error.email}</span>
                </Form.Group>

                <Form.Group controlId="formBasicPassword" className="my-3">
                  <Form.Label>Password</Form.Label>
                  <div className="d-flex">
                    <Form.Control
                      onChange={(e) => {
                        setPassword(e.target.value);
                      }}
                      type={!visiblePassword1 ? "password" : "text"}
                      placeholder="Password"
                    />
                    <button
                      className="btn btn-sm btn-primary ms-2"
                      onClick={() => {
                        setVisiblePassword1(!visiblePassword1);
                      }}
                    >
                      {visiblePassword1 ? "Hide" : "Show"}
                    </button>
                  </div>
                  <span style={{ color: "red" }}>
                    {error && error.password}
                  </span>
                </Form.Group>

                <Form.Group
                  controlId="formBasicConfirmPassword"
                  className="my-3"
                >
                  <Form.Label>Confirm Password</Form.Label>
                  <div className="d-flex">
                    <Form.Control
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                      }}
                      type={!visiblePassword2 ? "password" : "text"}
                      placeholder="Confirm Password"
                    />
                    <button
                      className="btn btn-sm btn-primary ms-2"
                      onClick={() => {
                        setVisiblePassword2(!visiblePassword2);
                      }}
                    >
                      {visiblePassword2 ? "Hide" : "Show"}
                    </button>
                  </div>
                  <span style={{ color: "red" }}>{errorMsg}</span>
                </Form.Group>

                {/* <Form.Group controlId="formBasicRegNo" className="my-3" >
                  <Form.Label>Registration Number</Form.Label>
                  <Form.Control
                    onChange={(e) => setRegNo(e.target.value)}
                    type="text"
                    placeholder="Reg Number"
                    required = {[false]}
                  />
                  <span style={{ color: "red" }}>
                    {error && error.regNo}
                  </span>
                </Form.Group> */}

                <Typography style={{ color: "GrayText" }} variant="subtitle2">
                  Already Have an account? <Link to="/login">Login Here</Link>
                </Typography>

                <Button
                  className="mt-2"
                  color="primary"
                  variant="contained"
                  type="submit"
                >
                  Submit
                </Button>
              </Form>
            </Paper>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
