import AddPatientForm from "../../_components/AddPatientForm";

export default async function UpdateProductForm({params}) {
    const {id} = await params;
  return (
    <AddPatientForm appointmentId={id}/>
  );
}
