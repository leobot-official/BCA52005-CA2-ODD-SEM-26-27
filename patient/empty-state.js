/**
 * patient/empty-state.js (Roll No. 41)
 * Friendly empty state card when patient has zero visits.
 */
function renderPatientEmptyState(containerId, message) {
  // TODO: Render friendly empty state card
}
functionrederpatientemptystate(){
const container=document.queryselector(".patient-consutation-history");
if(!container)return;

const data =getdata();
if(!data.visits.length===0){
 containerinnerHtml();
     <div class="pat-empty-card"> 
<h3>no visite yet!</h3>
<p>yourconsutationhistoryisempty.</p>
<buttonid="btnLoadSampleData">
Load sample data
</button>
</div>
;
document.getElementById("btnLoadSampleData")
.addeventlisetener("click",()seedSampleData(true));
}
}
document.addeventLisener("DOMcontentloader",renderpatientEmptySate);
