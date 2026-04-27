


import { useEffect } from "react";
import {  useLazySingleQuatationQuery,  useUpdateQuatationMutation } from "../api/productApi";
import AddInvoice from "../components/billingcomponents/AddInvoice"
import { useParams,useLocation } from "react-router-dom";
import { withoutGstBillingSchema } from "../utils/validationSchema";
function EditQuatationPage() {
  const { branch } = useParams();
  const {state} = useLocation()
  const [singleQuatation,{data:quatationData}] = useLazySingleQuatationQuery()
  const [editQuatation, { data, error, isError, isSuccess, isLoading }] =
    useUpdateQuatationMutation();

useEffect(()=>{
    singleQuatation({branch,id:state.id})
},[])


  return (
    <div>
      <AddInvoice 
      heading={'Edit Plain Invoice'}
      editBilling={editQuatation}
      data={data}
      error={error}
      isError={isError}
      isSuccess={isSuccess}
      isLoading={isLoading}
      billData={quatationData}
      billingSchema={withoutGstBillingSchema}
      path={`/quatation/${branch}`}
      />
    </div>
  )
}

export default EditQuatationPage


