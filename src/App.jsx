import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import VerifyEmail from "./components/authcomponents/VerifyEmail";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ProtectedRoutes from "./components/authcomponents/ProtectedRoutes";
import DashboardPage from "./pages/DashboardPage";
import BuildProductsPage from "./pages/BuildProductsPage";
import SoldProductsPage from "./pages/SoldProductsPage";
import RawMaterialsPage from "./pages/RawMaterialsPage";
import BillingPage from "./pages/BillingPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import BranchNavPage from "./pages/BranchNavPage";
import AddBuildProductsPage from "./pages/AddBuildProductsPage";
import AddSoldProductsPage from "./pages/AddSoldProductsPage";
import AddRawMaterialsPage from "./pages/AddRawMaterialsPage";
import AddInvoicePage from "./pages/AddInvoicePage";
import EditInvoicePage from "./pages/EditInvoicePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ErrorPage from "./pages/ErrorPage";
import PlainInvoicePage from "./pages/PlainInvoicePage";
import AddPlainInvoicePage from "./pages/AddPlainInvoicePage";
import EditPlainInvoicePage from "./pages/EditPlainInvoicePage";
import BuyerDetailsPage from "./pages/BuyerDetailsPage";
import AddBuyerPage from "./pages/AddBuyerPage";
import QuatationPage from "./pages/QuatationPage";
import AddQuatationPage from "./pages/AddQuatationPage";
import EditQuatationPage from "./pages/EditQuatationPage";
import PaymentHistoryPage from "./pages/PaymentHistoryPage";

function App() {
  return (
    <div>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<LoginPage />} />
          <Route path="sign-up" element={<RegistrationPage />} />
          <Route path="verify-email" element={<VerifyEmail />} />
          <Route path="reset-password/:id/:token" element={<ResetPasswordPage />} />
          <Route path="*" element={<ErrorPage />} />
        
          {/* Protected Route */}
          <Route
            path="branch-nav"
            element={
              <ProtectedRoutes>
                <BranchNavPage />
              </ProtectedRoutes>
            }
          />
          <Route
            path="dashboard/:branch"
            element={
              <ProtectedRoutes>
                <DashboardPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="build-products/:branch"
            element={
              <ProtectedRoutes>
                <BuildProductsPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="sold-products/:branch"
            element={
              <ProtectedRoutes>
                <SoldProductsPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="raw-materials/:branch"
            element={
              <ProtectedRoutes>
                <RawMaterialsPage/>
              </ProtectedRoutes>
            }
          />
           <Route
            path="plain-invoice/:branch"
            element={
              <ProtectedRoutes>
                <PlainInvoicePage />
              </ProtectedRoutes>
            }
          />
           <Route 
            path="gst-invoice/:branch"
            element={
              <ProtectedRoutes>
                <BillingPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="add-build-products/:branch"
            element={
              <ProtectedRoutes>
                <AddBuildProductsPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="add-sold-products/:branch"
            element={
              <ProtectedRoutes>
                <AddSoldProductsPage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="add-raw-materials/:branch"
            element={
              <ProtectedRoutes>
                <AddRawMaterialsPage />
              </ProtectedRoutes>
            }
          />
            <Route
            path="add-plain-invoice/:branch"
            element={
              <ProtectedRoutes>
                <AddPlainInvoicePage />
              </ProtectedRoutes>
            }
          />
             <Route
            path="add-gst-invoice/:branch"
            element={
              <ProtectedRoutes>
                <AddInvoicePage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="edit-plain-invoice/:branch"
            element={
              <ProtectedRoutes>
                <EditPlainInvoicePage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="edit-invoice/:branch"
            element={
              <ProtectedRoutes>
                <EditInvoicePage />
              </ProtectedRoutes>
            }
          />
           <Route
            path="buyer-details/:branch"
            element={
              <ProtectedRoutes>
                <BuyerDetailsPage/>
              </ProtectedRoutes>
            }
          />
          <Route
            path="add-buyer/:branch"
            element={
              <ProtectedRoutes>
                <AddBuyerPage/>
              </ProtectedRoutes>
            }
          />
            <Route
            path="quatation/:branch"
            element={
              <ProtectedRoutes>
                <QuatationPage/>
              </ProtectedRoutes>
            }
          />
           <Route
            path="add-quatation/:branch"
            element={
              <ProtectedRoutes>
                <AddQuatationPage/>
              </ProtectedRoutes>
            }
          />
             <Route
            path="edit-quatation/:branch"
            element={
              <ProtectedRoutes>
                <EditQuatationPage/>
              </ProtectedRoutes>
            }
          />
           <Route
            path="payment-history/:branch"
            element={
              <ProtectedRoutes>
                <PaymentHistoryPage/>
              </ProtectedRoutes>
            }
          />
          <Route
            path="change-password/:branch"
            element={
              <ProtectedRoutes>
                <ChangePasswordPage />
              </ProtectedRoutes>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
