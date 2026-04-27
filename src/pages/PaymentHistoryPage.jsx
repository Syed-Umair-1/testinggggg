import {
   
    useGetBillingQuery,
  
   
  } from "../api/productApi";
  import { useParams } from "react-router-dom";
 
import PaymentHistory from "../components/paymenthistory/PaymentHistory";
  
  function PaymentHistoryPage() {
    const { branch } = useParams();
   
  
    const { data, isLoading } = useGetBillingQuery(branch);
  
  
    return (
      <div>
        <PaymentHistory
          title="Payment History"
          data={data}
          isLoading={isLoading}
         
    
        />
  
     
      </div>
    );
  }
  
  export default PaymentHistoryPage;
  