/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { loginSchema } from "../../utils/validationSchema";
import { useLoginMutation } from "../../api/authApi";
import Spinner from "react-bootstrap/Spinner";
import { useNavigate } from "react-router-dom";
import loginBanner from "/images/login_banner_4.jpg";

function LoginForm({ setModalShow }) {
  const navigate = useNavigate();

  // Initial State
  const initialValues = {
    email: "",
    password: "",
  };

  // Formick is use for handle inputs fields and validation
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: loginSchema,
      onSubmit: async (values) => {
        try {
          await login(values);
        } catch (err) {
          // console.log(error);
        }
      },
    });

  // Calling Registration api
  const [login, { data, error, isError, isSuccess, isLoading }] =
    useLoginMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message);
      navigate("branch-nav", { replace: true });
    } else if (isError) {
      toast.error(error?.data?.message);
    }
  }, [isSuccess, isError, data?.message, error?.data?.message]);

  return (
    <div className=" d-flex justify-content-between align-items-center vh-100 ">
      <div className="w-50">
        <img className="img-fluid " src={loginBanner} alt="Login Image" />
      </div>
      <div className="form-container d-flex justify-content-center align-items-center w-50 vh-100">
        <form className="w-75" onSubmit={handleSubmit}>
          <h1>Welcome,</h1>
          <p>Please login to contine</p>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="form-control"
              id="email"
              placeholder="Enter email"
            />
            <div className="field-error">
              {errors.email && touched.email ? errors.email : null}
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="form-control"
              id="password"
              placeholder="Enter password"
            />
            <div className="field-error">
              {errors.password && touched.password ? errors.password : null}
            </div>
          </div>
          {/* <div className="text-center mb-4">
            <div onClick={() => setModalShow(true)}>
              <Link>Forgot Password</Link>
            </div>
            <div className="">OR</div>
            <div>
              {` Don't have an account?`} <Link to="sign-up">Sign up</Link>
            </div>
          </div> */}
          <button type="submit" className="btn btn-bg w-100 mt-4">
            {isLoading ? <Spinner size="sm" /> : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
