import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import greythr from "../assets/greythr-logo.png";
import dashboard from "../assets/greythrdashboard.png";

function Login() {
  const [formData, setFormData] = useState({ loginId: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loginStatus, setLoginStatus] = useState({ type: "", message: "" });
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);
  const [rid] = useState(
    () => new URLSearchParams(window.location.search).get("rid") || "demo",
  );
  const API_URL = import.meta.env.VITE_API_URL;
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

    const removeWidget = () => {
      if (widgetIdRef.current !== null) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };

    const renderWidget = () => {
      if (
        !window.turnstile ||
        !turnstileRef.current ||
        widgetIdRef.current !== null
      ) {
        return;
      }

      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        size: "normal",
        // theme: "light",
        // appearance: "interaction-only",
        callback: (token) => {
          if (token) {
            // Remove the widget so its iframe doesn't stay in the DOM node React reuses for the login page
            removeWidget();
            setCaptchaVerified(true);
            setCaptchaError("");
          }
        },
        "expired-callback": () => {
          setCaptchaVerified(false);
          setCaptchaError("Verification expired. Please try again.");
        },
        "error-callback": () => {
          setCaptchaVerified(false);
          setCaptchaError("Verification failed. Please try again.");
        },
      });
    };

    let interval = null;
    if (window.turnstile) {
      renderWidget();
    } else {
      interval = setInterval(() => {
        if (window.turnstile) {
          clearInterval(interval);
          interval = null;
          renderWidget();
        }
      }, 200);
    }

    return () => {
      if (interval !== null) clearInterval(interval);
      removeWidget();
    };
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));

    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.loginId.trim()) {
      newErrors.loginId = "Login ID is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    setLoginStatus({ type: "", message: "" });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmittingLogin(true);

    try {
      const response = await fetch(`${API_URL}?rid=${rid}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.loginId,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setLoginStatus({
          type: "error",
          message: result.message || "Login failed. Please try again.",
        });
        return;
      }

      setLoginStatus({
        type: "success",
        message: result.message || "Login successful",
      });
      window.location.href = "https://www.greythr.com/";
    } catch {
      setLoginStatus({
        type: "error",
        message: "Unable to connect to the login service.",
      });
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  if (!captchaVerified) {
    return (
      <div key="captcha-gate" className="min-h-screen relative bg-[#f4f6f9]">
        <div className="absolute top-5 left-5 p-6">
          <div ref={turnstileRef} />

          {captchaError && (
            <p className="text-sm text-[#DE2E21] mt-3">{captchaError}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div key="login-page" className="w-full min-h-screen flex items-center">
      <div className="max-w-7xl w-full mx-auto justify-around px-8 flex gap-10">
        <div className="max-w-md flex-1 shadow-xl rounded-2xl p-10 ">
          <div className="flex flex-col items-center">
            <img src={greythr} alt="greythr" className="w-[200px] " />
            <h3 className="text-2xl font-bold text-[#394657] mt-10">
              Hello there! 👋
            </h3>
          </div>
          <div className="mt-12">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 max-w-md flex flex-col"
            >
              {errors.loginId || errors.password ? (
                <p className="text-sm font-normal text-center rounded-md bg-[#fff7eb] py-5">
                  Username and password is required.
                </p>
              ) : null}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="loginId"
                  className="text-gray-500 text-xs font-normal"
                >
                  Login Id
                </label>
                <input
                  id="loginId"
                  type="text"
                  value={formData.loginId}
                  onChange={handleChange}
                  placeholder="Employee No"
                  className="w-full text-sm font-normal rounded-md border-gray-300 py-1.5 px-3 border focus:ring-4 focus:ring-[#3b82f680] outline-none transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="password"
                  className="text-gray-500 text-xs font-normal"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full text-sm font-normal rounded-md border focus:ring-4 focus:ring-[#3b82f680] border-gray-300 py-1.5 px-3 pr-10 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5473e3] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    <Icon
                      icon={showPassword ? "mdi:eye-off" : "mdi:eye"}
                      className="text-lg"
                    />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-end text-sm">
                <button
                  type="button"
                  className="text-[#5475e3] font-normal cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              {loginStatus.message ? (
                <p
                  className={`text-sm font-medium text-center ${loginStatus.type === "error" ? "text-[#DE2E21]" : "text-green-600"}`}
                >
                  {loginStatus.message}
                </p>
              ) : null}
              <div className="flex items-center justify-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmittingLogin}
                  className="px-5 py-2 rounded-md bg-[#5473e3] text-white text-sm font-medium cursor-pointer transition disabled:opacity-70"
                >
                  {isSubmittingLogin ? "Please wait..." : "Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="hidden md:block">
          <img src={dashboard} alt="dashboard" className="h-[500px]" />
        </div>
      </div>
    </div>
  );
}

export default Login;
