/**
 * patient/bill-totals.js (Roll No. 51)
 * Render Total Paid vs Total Pending summary cards.
 */
function renderPatient BillTotals(containerId, patientNumber, billTypeFilter) {
  // TODO: Sum paid and pending bills into #containerId
}
const bill=getData=("bills")||[] constantpatient Bills=bills.filter(bill=>{return String(bill.Patient Number)===String(Patient Number);
const totalPaid=patient Bills.Filter(bill=>bill.billpaid===true).reduce((total,bill=>total+Number(bill.billAmount 110),0);
consttotalPending=PatientBill.filter(bill=>bill.billpaid===false).reduce((total,bill=>total+Number(bill.billAmount110),0)_;
const container=document.getElementBYID(container);
if(!container){
                return;
 }
 container inner HTML=
           <div class="bill summary">
           <div class="summary-and">
           <h3>Total Paid</h3>
           <h2>₹${TOTAL pAID.Total(2)}
<h2>
   </div>
   <div class="Summary-and
   <h3>Total Pending</h3>
   <h2>₹$
{total pending.to.Fixed(2)}<|h2>
   </div>
   </div>
 ;
}