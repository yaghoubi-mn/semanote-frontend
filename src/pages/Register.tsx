import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Form,
  Input as AntdInput,
  Button as AntdButton,
  Card,
  Steps,
  Alert,
  message,
} from "antd";
import { api } from "../services/mockApi";
import {
  BookOpen,
  CheckCircle,
  ArrowLeft,
  Mail,
  Key,
  User,
  Calendar,
  Shield,
  Sparkles,
  Check,
} from "lucide-react";

type Step = "EMAIL" | "OTP" | "DETAILS";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("EMAIL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  // Form Data
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [tempToken, setTempToken] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [birthdate, setBirthdate] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSendOtp = async (values: { email: string }) => {
    setLoading(true);
    setError("");
    try {
      setEmail(values.email);
      const res = await api.sendOtp({ email: values.email, mode: "register" });
      setTempToken(res.temp_token);
      setStep("OTP");
      // For demo purposes, we show the OTP
      setTimeout(() => {
        message.info("Demo: Your OTP is 123456");
      }, 500);
    } catch (err: any) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (values: { otp: string }) => {
    setLoading(true);
    setError("");
    try {
      setOtp(values.otp);
      await api.verifyOtp({
        email,
        otp: parseInt(values.otp, 10),
        temp_token: tempToken,
      });
      setStep("DETAILS");
    } catch (err: any) {
      setError(err.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (values: {
    fullName: string;
    birthdate: string;
    password: string;
  }) => {
    setLoading(true);
    setError("");
    try {
      await api.register({
        email,
        password: values.password,
        full_name: values.fullName,
        temp_token: tempToken,
        birthdate: values.birthdate,
      });
      message.success("Account created successfully! Please log in.");
      navigate("/login");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const [form] = Form.useForm();
  const [emailForm] = Form.useForm();
  const [otpForm] = Form.useForm();
  const [detailsForm] = Form.useForm();

  const steps = [
    { title: "Email", icon: Mail },
    { title: "Verify", icon: Key },
    { title: "Details", icon: User },
  ];

  const getCurrentStepIndex = () => {
    switch (step) {
      case "EMAIL":
        return 0;
      case "OTP":
        return 1;
      case "DETAILS":
        return 2;
      default:
        return 0;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, #ffffff 50%, rgba(59, 130, 246, 0.1) 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "48px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background elements */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: "-160px",
            right: "-160px",
            width: "320px",
            height: "320px",
            background:
              "linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))",
            borderRadius: "50%",
            filter: "blur(64px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-160px",
            left: "-160px",
            width: "320px",
            height: "320px",
            background:
              "linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(236, 72, 153, 0.2))",
            borderRadius: "50%",
            filter: "blur(64px)",
          }}
        />
      </div>

      <div
        style={{
          margin: "0 auto",
          maxWidth: "480px",
          width: "100%",
          position: "relative",
          zIndex: 10,
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.7s ease-in-out",
        }}
      >
        {/* Logo and branding */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(90deg, #7c3aed, #2563eb)",
                borderRadius: "12px",
                filter: "blur(16px)",
                opacity: 0.75,
              }}
            />
            <div
              style={{
                position: "relative",
                background: "white",
                padding: "16px",
                borderRadius: "12px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.5)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div
                  style={{
                    padding: "8px",
                    background: "linear-gradient(90deg, #7c3aed, #2563eb)",
                    borderRadius: "8px",
                  }}
                >
                  <BookOpen
                    style={{ width: "24px", height: "24px", color: "white" }}
                  />
                </div>
                <div>
                  <h1
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Semanote
                  </h1>
                  <p style={{ fontSize: "12px", color: "#64748b" }}>
                    Smart Note Taking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: "#0f172a",
              marginBottom: "8px",
            }}
          >
            Join Semanote
          </h2>
          <p style={{ color: "#475569" }}>
            Create your account in just a few steps
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "32px",
          margin: "32px auto 0",
          maxWidth: "480px",
          width: "100%",
          position: "relative",
          zIndex: 10,
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s ease-in-out 0.2s",
        }}
      >
        <div
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(8px)",
            borderRadius: "8px",
            padding: "24px",
          }}
        >
          <div style={{ padding: "24px" }}>
            <Steps
              current={getCurrentStepIndex()}
              items={steps}
              style={{ marginBottom: "32px" }}
            />

            {error && (
              <Alert
                message={error}
                type="error"
                showIcon
                style={{ marginBottom: "24px" }}
              />
            )}

            {step === "EMAIL" && (
              <Form form={emailForm} onFinish={handleSendOtp} layout="vertical">
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      background: "linear-gradient(90deg, #dbeafe, #e9d5ff)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <Mail
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#2563eb",
                      }}
                    />
                  </div>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "#0f172a",
                      marginBottom: "8px",
                    }}
                  >
                    Enter your email
                  </h3>
                  <p style={{ fontSize: "14px", color: "#64748b" }}>
                    We'll send you a verification code
                  </p>
                </div>

                <Form.Item
                  name="email"
                  label="Email address"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <AntdInput
                    prefix={<Mail />}
                    placeholder="you@example.com"
                    size="large"
                  />
                </Form.Item>

                <Form.Item>
                  <AntdButton
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    size="large"
                    style={{
                      background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                      border: "none",
                      height: "48px",
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                    icon={<Sparkles />}
                  >
                    Send Verification Code
                  </AntdButton>
                </Form.Item>
              </Form>
            )}

            {step === "OTP" && (
              <Form form={otpForm} onFinish={handleVerifyOtp} layout="vertical">
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      background: "linear-gradient(90deg, #e9d5ff, #cffafe)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <Shield
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#7c3aed",
                      }}
                    />
                  </div>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "#0f172a",
                      marginBottom: "8px",
                    }}
                  >
                    Verify your email
                  </h3>
                  <p style={{ fontSize: "14px", color: "#64748b" }}>
                    We sent a code to{" "}
                    <span style={{ fontWeight: 600, color: "#2563eb" }}>
                      {email}
                    </span>
                  </p>
                </div>

                <Form.Item
                  name="otp"
                  label="Enter Verification Code"
                  rules={[
                    {
                      required: true,
                      message: "Please enter the verification code",
                    },
                  ]}
                >
                  <AntdInput
                    prefix={<Key />}
                    placeholder="123456"
                    size="large"
                    style={{
                      textAlign: "center",
                      fontSize: "18px",
                      letterSpacing: "4px",
                    }}
                  />
                </Form.Item>

                <Form.Item>
                  <AntdButton
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    size="large"
                    style={{
                      background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                      border: "none",
                      height: "48px",
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                    icon={<CheckCircle />}
                  >
                    Verify Code
                  </AntdButton>
                </Form.Item>

                <div style={{ textAlign: "center" }}>
                  <AntdButton
                    type="link"
                    onClick={() => setStep("EMAIL")}
                    icon={<ArrowLeft />}
                  >
                    Change Email
                  </AntdButton>
                </div>
              </Form>
            )}

            {step === "DETAILS" && (
              <Form
                form={detailsForm}
                onFinish={handleRegister}
                layout="vertical"
              >
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      background: "linear-gradient(90deg, #dcfce7, #ecfdf5)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <CheckCircle
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#16a34a",
                      }}
                    />
                  </div>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "#0f172a",
                      marginBottom: "8px",
                    }}
                  >
                    Complete your profile
                  </h3>
                  <p style={{ fontSize: "14px", color: "#64748b" }}>
                    Just a few more details to get started
                  </p>
                </div>

                <Form.Item
                  name="fullName"
                  label="Full Name"
                  rules={[
                    { required: true, message: "Please enter your full name" },
                  ]}
                >
                  <AntdInput
                    prefix={<User />}
                    placeholder="John Doe"
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="birthdate"
                  label="Date of Birth"
                  rules={[
                    {
                      required: true,
                      message: "Please select your date of birth",
                    },
                  ]}
                >
                  <AntdInput prefix={<Calendar />} type="date" size="large" />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="Password"
                  rules={[
                    { required: true, message: "Please create a password" },
                  ]}
                >
                  <AntdInput.Password
                    prefix={<Key />}
                    placeholder="Create a secure password"
                    size="large"
                  />
                </Form.Item>

                <Form.Item>
                  <AntdButton
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    size="large"
                    style={{
                      background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                      border: "none",
                      height: "48px",
                      fontSize: "16px",
                      fontWeight: 600,
                      marginTop: "24px",
                    }}
                    icon={<Sparkles />}
                  >
                    Complete Registration
                  </AntdButton>
                </Form.Item>
              </Form>
            )}

            {/* Sign in link */}
            <div
              style={{
                marginTop: "24px",
                textAlign: "center",
                paddingTop: "24px",
                borderTop: "1px solid #e2e8f0",
              }}
            >
              <span style={{ color: "#475569" }}>
                Already have an account?{" "}
                <Link
                  to="/login"
                  style={{
                    fontWeight: 600,
                    color: "#2563eb",
                    textDecoration: "none",
                  }}
                >
                  Sign in
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
