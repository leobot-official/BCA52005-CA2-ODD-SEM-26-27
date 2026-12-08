
function getAvailableMedicines(){
const medicines = getdata("medicines") || [];
const today = new Date();
today.setHours(0, 0, 0);

return medicines.filter(function(m)){
return number(m.quantity)<0&&
new Date(m.expiry Date)>today;
};
}
function loadMedicineDropdown(){
Const select =document.getElementById("medicineId");
if(!select)return;
const medicines = get AvailableMedicines();
select.innerHTML='<option value="">select Medicine </option>';
medicines.foreach(function(m){
Const option = document.Create Element("option");
option.value=m.medicineId;
option.textContent =m.name;
select.appendchild (option);
});
}
loadMedicineDropdown();
