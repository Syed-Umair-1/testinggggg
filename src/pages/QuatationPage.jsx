

import InvoiceList from "../components/billingcomponents/InvoiceList"
import { useLocation, useParams } from "react-router-dom";
import InvoiceModal from "../modals/InvoiceModal";
import {  useDeleteQuatationMutation,  useGetQuatationQuery,  useSingleQuatationQuery} from "../api/productApi";
import { useState } from "react";
import DeleteAlertModal from "../modals/DeleteAlertModal";


function QuatationPage() {
  const { branch } = useParams();
  const { state } = useLocation();
 
  const [show,setShow] = useState(false)
  const [deleteModal,setDeleteModal] = useState(false)
  const [id,setId] = useState('')

  const {data,isLoading} = useGetQuatationQuery(branch)
  const {data:quatationData} = useSingleQuatationQuery( { branch, id } || { branch, id: state.id })
 
  const [
    deleteQuatation,
    {
      data: deleteData,
      error: deleteError,
      isError: isDeleteError,
      isSuccess: isDeleteSuccess,
      isLoading: isDeleteLoading,
    },
  ] = useDeleteQuatationMutation();

  return (
    <div>
      <InvoiceList 
      heading = 'Quatation'
      path={`/add-quatation/${branch}`}
      data={data}
      isLoading={isLoading}
      setShow={setShow}
      singleBilling={quatationData}
      setId={setId}
      setDeleteModal={setDeleteModal}
      editpath={`/edit-quatation/${branch}`}

      />
      <InvoiceModal
       heading='QUATATION'
      show={show}
      onHide={()=>setShow(false)}
      data={quatationData}
      id={id}
      path={`/edit-quatation/${branch}`}
      />

      {/* Delete Bill */}
      <DeleteAlertModal
       show={deleteModal}
       setShow={setDeleteModal}
       onHide={() => setDeleteModal(false)}
       deleteBuildProduct={ deleteQuatation}
       data={deleteData}
       error={deleteError}
       isError={isDeleteError}
       isSuccess={isDeleteSuccess}
       isLoading={isDeleteLoading}
       productId={id}
      />
    </div>
  )
}

export default QuatationPage

