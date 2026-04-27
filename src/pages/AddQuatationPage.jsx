import {  useAddQuatationMutation } from "../api/productApi";
// import AddInvoice from "../components/billingcomponents/AddInvoice"
import { useParams } from "react-router-dom";
import AddInvoice from "../components/billingcomponents/AddInvoice";
import { withoutGstBillingSchema } from "../utils/validationSchema";
function AddQuatationPage() {
  const { branch } = useParams();

  const [addQuatation, { data, error, isError, isSuccess, isLoading }] =
    useAddQuatationMutation();
  return (
    <div>
      <AddInvoice 
      heading={'Add Quatation'}
      addBilling={addQuatation}
      data={data}
      error={error}
      isError={isError}
      isSuccess={isSuccess}
      isLoading={isLoading}
      billingSchema={withoutGstBillingSchema}
      path={`/quatation/${branch}`}
      />
    </div>
  )
}

export default AddQuatationPage
